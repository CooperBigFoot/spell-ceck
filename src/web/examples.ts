export interface SamplePrompt {
  id: string;
  label: string;
  text: string;
}

export const SAMPLE_PROMPTS: readonly SamplePrompt[] = [
  {
    id: "linkedin-launch",
    label: "LinkedIn launch post",
    text: `I'm thrilled to announce that we are embarking on a pivotal new chapter — today we're launching our open-source developer toolkit.

However, building a truly seamless, production-ready experience isn't easy, and it's crucial to delve into the intricate details that matter most to engineering teams. Ultimately, this meticulous effort is a testament to what happens when you leverage real-time feedback; it underscores our commitment to fostering a vibrant community.`,
  },
  {
    id: "blog-intro",
    label: "AI blog introduction",
    text: `In the ever-evolving realm of distributed systems, understanding latency is paramount. However, most guides don't showcase how tail latencies behave under realistic production workloads — they stop at synthetic benchmarks.

In this comprehensive post, we will delve into the nuanced trade-offs behind client-side caching, and we'll utilize concrete traces to bolster our mental model. Actually, once you see the flamegraphs, the bottleneck becomes obvious.`,
  },
  {
    id: "slack-update",
    label: "Slack status update",
    text: `Quick update on the migration: we've streamlined the end-to-end deployment pipeline, and it's now running cleanly in staging.

Fortunately, we didn't hit any major regressions; the new worker pool handles peak traffic without dropping jobs. In fact, if everything stays green through tomorrow morning, we're ready to roll it out to 100% of users.`,
  },
  {
    id: "markdown-readme",
    label: "Markdown README (with code)",
    text: `## Quickstart

However, before you delve into configuration, make sure you have Node 18 and/or a modern browser installed — we don't require any API keys or backend services.

\`\`\`bash
npx skills add CooperBigFoot/spell-ceck
node ./skills/spell-ceck/scripts/spell-ceck.mjs --level wednesday-2pm < draft.md
\`\`\`

Read [our meticulous methodology notes](https://cooperbigfoot.github.io/spell-ceck/#methodology) or inspect \`src/core/engine.ts\` for input/output guarantees. Questions? Ping @cooper in #spell-ceck.`,
  },
];
