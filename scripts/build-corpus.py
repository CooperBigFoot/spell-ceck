#!/usr/bin/env python3
"""Build compact empirical English typo frequency tables from the GitHub Typo Corpus."""

from __future__ import annotations

import argparse
import collections
import difflib
import gzip
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

PRIMARY_URL = (
    "https://github-typo-corpus.s3.amazonaws.com/data/"
    "github-typo-corpus.v1.0.0.jsonl.gz"
)
ARCHIVE_URL = (
    "https://web.archive.org/web/20260217103607id_/"
    "https://github-typo-corpus.s3.amazonaws.com/data/"
    "github-typo-corpus.v1.0.0.jsonl.gz"
)

WORD_RE = re.compile(r"[A-Za-z]+|[^A-Za-z]+")
ALPHA_RE = re.compile(r"^[A-Za-z]+$")

QWERTY_COORDS: dict[str, tuple[float, float]] = {
    "q": (0.0, 0.0),
    "w": (1.0, 0.0),
    "e": (2.0, 0.0),
    "r": (3.0, 0.0),
    "t": (4.0, 0.0),
    "y": (5.0, 0.0),
    "u": (6.0, 0.0),
    "i": (7.0, 0.0),
    "o": (8.0, 0.0),
    "p": (9.0, 0.0),
    "a": (0.25, 1.0),
    "s": (1.25, 1.0),
    "d": (2.25, 1.0),
    "f": (3.25, 1.0),
    "g": (4.25, 1.0),
    "h": (5.25, 1.0),
    "j": (6.25, 1.0),
    "k": (7.25, 1.0),
    "l": (8.25, 1.0),
    "z": (0.75, 2.0),
    "x": (1.75, 2.0),
    "c": (2.75, 2.0),
    "v": (3.75, 2.0),
    "b": (4.75, 2.0),
    "n": (5.75, 2.0),
    "m": (6.75, 2.0),
}


def damerau_levenshtein(a: str, b: str) -> int:
    len_a = len(a)
    len_b = len(b)
    if abs(len_a - len_b) > 2:
        return abs(len_a - len_b)
    dp = [[0] * (len_b + 1) for _ in range(len_a + 1)]
    for i in range(len_a + 1):
        dp[i][0] = i
    for j in range(len_b + 1):
        dp[0][j] = j
    for i in range(1, len_a + 1):
        for j in range(1, len_b + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            best = min(
                dp[i - 1][j] + 1,
                dp[i][j - 1] + 1,
                dp[i - 1][j - 1] + cost,
            )
            if (
                i > 1
                and j > 1
                and a[i - 1] == b[j - 2]
                and a[i - 2] == b[j - 1]
            ):
                best = min(best, dp[i - 2][j - 2] + 1)
            dp[i][j] = best
    return dp[len_a][len_b]


def classify_single_edit(correct: str, typo: str) -> tuple[str | None, tuple[str, str] | None]:
    len_c = len(correct)
    len_t = len(typo)

    if len_c == len_t:
        diffs = [i for i in range(len_c) if correct[i] != typo[i]]
        if len(diffs) == 1:
            idx = diffs[0]
            return "substitution", (correct[idx], typo[idx])
        if (
            len(diffs) == 2
            and diffs[1] == diffs[0] + 1
            and correct[diffs[0]] == typo[diffs[1]]
            and correct[diffs[1]] == typo[diffs[0]]
        ):
            return "transposition", None
        return None, None

    if len_t == len_c - 1:
        i = 0
        while i < len_t and correct[i] == typo[i]:
            i += 1
        if correct[i + 1 :] == typo[i:]:
            return "omission", None
        return None, None

    if len_t == len_c + 1:
        i = 0
        while i < len_c and correct[i] == typo[i]:
            i += 1
        if correct[i:] == typo[i + 1 :]:
            return "insertion", None
        return None, None

    return None, None


def is_qwerty_adjacent(a: str, b: str) -> bool:
    if a not in QWERTY_COORDS or b not in QWERTY_COORDS:
        return False
    ax, ay = QWERTY_COORDS[a]
    bx, by = QWERTY_COORDS[b]
    dist_sq = (ax - bx) ** 2 + (ay - by) ** 2
    return dist_sq <= 2.3


def extract_word_pairs(src_text: str, tgt_text: str) -> list[tuple[str, str]]:
    src_tokens = WORD_RE.findall(src_text)
    tgt_tokens = WORD_RE.findall(tgt_text)
    matcher = difflib.SequenceMatcher(a=src_tokens, b=tgt_tokens, autojunk=False)
    pairs: list[tuple[str, str]] = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag != "replace":
            continue
        if (i2 - i1) != 1 or (j2 - j1) != 1:
            continue
        src_tok = src_tokens[i1]
        tgt_tok = tgt_tokens[j1]
        if not ALPHA_RE.match(src_tok) or not ALPHA_RE.match(tgt_tok):
            continue
        src_lower = src_tok.lower()
        tgt_lower = tgt_tok.lower()
        if src_lower == tgt_lower:
            continue
        if len(tgt_lower) < 3 or len(tgt_lower) > 20 or len(src_lower) < 2 or len(src_lower) > 22:
            continue
        pairs.append((src_lower, tgt_lower))
    return pairs


def download_corpus(cache_path: Path, urls: list[str]) -> Path:
    if cache_path.exists() and cache_path.stat().st_size > 1_000_000:
        return cache_path

    cache_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = cache_path.with_suffix(".tmp")
    last_error: Exception | None = None

    for url in urls:
        try:
            print(f"Fetching GitHub Typo Corpus from {url} ...", file=sys.stderr)
            req = urllib.request.Request(
                url,
                headers={"User-Agent": "spell-ceck-corpus-builder/1.0"},
            )
            with urllib.request.urlopen(req, timeout=180) as response, open(tmp_path, "wb") as out:
                while True:
                    chunk = response.read(1024 * 256)
                    if not chunk:
                        break
                    out.write(chunk)
            os.replace(tmp_path, cache_path)
            return cache_path
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            last_error = exc
            if tmp_path.exists():
                tmp_path.unlink()
            print(f"Download failed for {url}: {exc}", file=sys.stderr)

    raise RuntimeError(f"Unable to download GitHub Typo Corpus: {last_error}")


INFLECTION_SUFFIXES = ("s", "es", "d", "ed", "er", "ing")


def is_inflection_pair(correct: str, typo: str) -> bool:
    for suffix in INFLECTION_SUFFIXES:
        if typo == correct + suffix or correct == typo + suffix:
            return True
    return False


def build_corpus(
    corpus_path: Path,
    min_pair_count: int,
    max_words: int,
    max_variants: int,
    min_prob_typo: float,
) -> dict[str, object]:
    total_commits = 0
    english_typo_edits = 0
    extracted_word_pairs = 0
    single_edit_pairs = 0
    first_letter_changes = 0
    qwerty_adjacent_subs = 0
    total_subs = 0

    op_counts: collections.Counter[str] = collections.Counter()
    word_confusions: dict[str, collections.Counter[str]] = collections.defaultdict(
        collections.Counter
    )

    with gzip.open(corpus_path, "rt", encoding="utf-8") as handle:
        for line in handle:
            if not line.strip():
                continue
            total_commits += 1
            commit = json.loads(line)
            for edit in commit.get("edits", []):
                if not edit.get("is_typo"):
                    continue
                src = edit.get("src", {})
                tgt = edit.get("tgt", {})
                if src.get("lang") != "eng" or tgt.get("lang") != "eng":
                    continue
                prob_typo = edit.get("prob_typo")
                if prob_typo is not None and prob_typo < min_prob_typo:
                    continue
                english_typo_edits += 1
                src_text = src.get("text", "")
                tgt_text = tgt.get("text", "")
                for typo, correct in extract_word_pairs(src_text, tgt_text):
                    if is_inflection_pair(correct, typo):
                        continue
                    dist = damerau_levenshtein(correct, typo)
                    if dist < 1 or dist > 2:
                        continue
                    extracted_word_pairs += 1
                    if typo[0] != correct[0]:
                        first_letter_changes += 1
                    if dist == 1:
                        op, sub_chars = classify_single_edit(correct, typo)
                        if op is not None:
                            single_edit_pairs += 1
                            op_counts[op] += 1
                            if op == "substitution" and sub_chars is not None:
                                total_subs += 1
                                if is_qwerty_adjacent(sub_chars[0], sub_chars[1]):
                                    qwerty_adjacent_subs += 1
                    word_confusions[correct][typo] += 1

    ranked_words: list[tuple[int, str, list[list[object]]]] = []
    for correct, variants in word_confusions.items():
        filtered = [
            (typo, count)
            for typo, count in variants.most_common()
            if count >= min_pair_count
        ][:max_variants]
        if not filtered:
            continue
        total_for_word = sum(count for _, count in filtered)
        ranked_words.append(
            (total_for_word, correct, [[typo, count] for typo, count in filtered])
        )

    ranked_words.sort(key=lambda item: (-item[0], item[1]))
    selected_words = ranked_words[:max_words]
    words_table = {
        correct: variants for _, correct, variants in sorted(selected_words, key=lambda x: x[1])
    }

    op_total = sum(op_counts.values()) or 1
    operation_weights = {
        op: round(op_counts[op] / op_total, 4)
        for op in ("substitution", "omission", "transposition", "insertion")
    }

    measured_first_letter_rate = (
        round(first_letter_changes / extracted_word_pairs, 4)
        if extracted_word_pairs > 0
        else 0.0
    )
    measured_qwerty_sub_rate = (
        round(qwerty_adjacent_subs / total_subs, 4) if total_subs > 0 else 0.0
    )
    total_confusion_entries = sum(len(v) for v in words_table.values())

    return {
        "meta": {
            "source": "GitHub Typo Corpus v1.0.0",
            "paper": "Hagiwara & Mita (LREC 2020)",
            "sourceUrl": PRIMARY_URL,
            "archiveUrl": ARCHIVE_URL,
            "totalCommitsScanned": total_commits,
            "englishTypoEditsScanned": english_typo_edits,
            "extractedWordPairs": extracted_word_pairs,
            "singleEditPairs": single_edit_pairs,
            "uniqueTargetWords": len(words_table),
            "totalConfusionEntries": total_confusion_entries,
            "measuredFirstLetterRate": measured_first_letter_rate,
            "measuredQwertyAdjacentSubRate": measured_qwerty_sub_rate,
            "minPairCount": min_pair_count,
            "generatedBy": "scripts/build-corpus.py",
        },
        "operationWeights": operation_weights,
        "words": words_table,
    }


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Build compact empirical English typo frequency JSON from GitHub Typo Corpus."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=None,
        help="Optional path to a local github-typo-corpus.v1.0.0.jsonl.gz file.",
    )
    parser.add_argument(
        "--cache",
        type=Path,
        default=Path(".cache/github-typo-corpus.v1.0.0.jsonl.gz"),
        help="Cache path when downloading the corpus.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("src/data/typo-corpus.json"),
        help="Output path for the compiled JSON frequency table.",
    )
    parser.add_argument(
        "--min-count",
        type=int,
        default=2,
        help="Minimum frequency for a word->typo pair to be included.",
    )
    parser.add_argument(
        "--max-words",
        type=int,
        default=3000,
        help="Maximum number of target English words to keep.",
    )
    parser.add_argument(
        "--max-variants",
        type=int,
        default=5,
        help="Maximum attested typo variants per target word.",
    )
    parser.add_argument(
        "--min-prob-typo",
        type=float,
        default=0.85,
        help="Minimum prob_typo threshold for GitHub Typo Corpus edits.",
    )
    args = parser.parse_args()

    corpus_path = (
        args.input
        if args.input is not None
        else download_corpus(args.cache, [PRIMARY_URL, ARCHIVE_URL])
    )
    payload = build_corpus(
        corpus_path=corpus_path,
        min_pair_count=args.min_count,
        max_words=args.max_words,
        max_variants=args.max_variants,
        min_prob_typo=args.min_prob_typo,
    )
    args.output.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(payload, separators=(",", ":"), ensure_ascii=True)
    args.output.write_text(serialized + "\n", encoding="utf-8")

    meta = payload["meta"]
    raw_kb = len(serialized.encode("utf-8")) / 1024
    gz_kb = len(gzip.compress(serialized.encode("utf-8"), compresslevel=9)) / 1024
    print(
        f"Wrote {args.output} ({raw_kb:.1f} KB raw, {gz_kb:.1f} KB gzipped): {json.dumps(meta)}",
        file=sys.stderr,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
