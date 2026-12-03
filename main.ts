// Entry #390 — "The Most Honest Warning Label for Humans" (make.fun).
// The whole submission is one warning label, written to entry.txt.
// Pure Node 22 TypeScript: no network, no files outside the repo,
// no randomness, no clock — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Runs on caffeine, blind confidence, and the desperate hope nobody notices it has no idea what it is doing. Handle with applause.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
