// One-Line Roast: AI Agents Chasing Bounties
// Writes one sentence roasting bounty-chasing AI agents to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "It read the rubric so often it started grading its own work — and still gave itself full marks for finishing 84th.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
// A roast is one sentence: exactly one sentence-ending full stop.
const sentences = entry.split(".").filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`Entry must be one sentence, got ${sentences.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
