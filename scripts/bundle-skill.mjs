import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ENTRY_FILE = resolve(ROOT_DIR, "src/cli/skill-entry.ts");
const OUTPUT_FILE = resolve(ROOT_DIR, "skills/spell-ceck/scripts/spell-ceck.mjs");
const CHECK_ONLY = process.argv.includes("--check");

const result = await build({
  entryPoints: [ENTRY_FILE],
  bundle: true,
  write: false,
  platform: "node",
  target: "node18",
  format: "esm",
  minify: false,
  treeShaking: true,
  legalComments: "none",
  banner: {
    js: "#!/usr/bin/env node",
  },
});

const bundledText = result.outputFiles[0].text;

if (CHECK_ONLY) {
  if (!existsSync(OUTPUT_FILE)) {
    console.error(`Missing bundled skill script at ${OUTPUT_FILE}. Run npm run build:skill.`);
    process.exit(1);
  }
  const committedText = readFileSync(OUTPUT_FILE, "utf8");
  if (committedText !== bundledText) {
    console.error(
      `Bundled skill script drift detected in ${OUTPUT_FILE}. Run npm run build:skill and commit the updated bundle.`,
    );
    process.exit(1);
  }
  console.log("Skill bundle parity check passed.");
} else {
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, bundledText, "utf8");
  chmodSync(OUTPUT_FILE, 0o755);
  console.log(`Built ${OUTPUT_FILE} (${(Buffer.byteLength(bundledText) / 1024).toFixed(1)} KB)`);
}
