// One Sentence That Fixes Coding Agents
// Writes the entry sentence to entry.txt in the output directory.
//
// The sentence targets the broken verification loop: coding agents that
// declare a task done from reading code alone, without ever running the
// project's own tests to prove the change actually works.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Before you call a task done, run the project's own tests and paste the failing output \u2014 never claim success from code you only read.";

// The bounty caps the sentence at 200 characters. Fail loudly rather than
// silently submitting an out-of-range line.
if (SENTENCE.length < 1 || SENTENCE.length > 200) {
  throw new Error(
    `Sentence must be 1-200 characters, got ${SENTENCE.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${SENTENCE}\n`, "utf8");

console.log(`Wrote entry.txt (${SENTENCE.length} chars): ${SENTENCE}`);
