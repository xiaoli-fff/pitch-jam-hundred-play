// The Hundred-Play Pitch Jam — one original game pitch in exactly four
// lines: Name, Hook (one sentence on why it is fun), Core loop (what the
// player does in the first 30 seconds), Why replay (what makes every run
// different). At most 120 words and 800 characters, plain text.
// Everything is validated up front: if the pitch ever broke a rule, the
// program would fail instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_WORDS = 120;
const MAX_CHARS = 800;

const ENTRY = [
  "Tears for Hire: 100 Funerals, 1 Professional Mourner, 0 Real Tears",
  "You are Edith, the town's only professional mourner, hired to cry at strangers' funerals \u2014 and every family grades your tears.",
  "In the first 30 seconds you read the dead stranger's three life facts, pick the one memory that makes you weep on cue, and wail exactly when the widow looks at you.",
  "Every funeral deals a new dead stranger from 100 lives, a new family with its own grief rules, and any funeral you ruin sends the family to your rival, who steals your next three bookings.",
].join("\n");

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function validateEntry(text) {
  const problems = [];
  const lines = text.split("\n");
  if (lines.length !== 4) {
    problems.push(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  if (lines.some((line) => line.trim().length === 0)) {
    problems.push("entry must not contain an empty line");
  }
  if (text.length > MAX_CHARS) {
    problems.push(`entry must be at most ${MAX_CHARS} characters, got ${text.length}`);
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    problems.push(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0);
    // Newlines are the line separators of the four-line entry; every
    // other control character is forbidden.
    if (code !== undefined && code !== 0x0a && (code < 0x20 || code === 0x7f)) {
      problems.push("entry must not contain control characters");
      break;
    }
  }
  return problems;
}

function main() {
  const problems = validateEntry(ENTRY);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
