// Late Again: The One-Line Excuse-Off
// Writes one sentence — the funniest single excuse for arriving late —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1-140 characters, not only whitespace, one line.
// Judge: an AI comedy-club host compares entries two at a time and picks
// the bigger laugh that still sounds like something a real person would
// say walking in late. Its brief weighs, most important first:
//   1. the text is an excuse for arriving late (anything else loses);
//   2. a real laugh on first read, from genuine surprise or a sharp turn
//      of phrase, not a pun spelled out for the reader;
//   3. plausibility — the reason holds up at second glance;
//   4. fresh, specific wording — stock traffic / alarm / bus lines only
//      count if twisted into something new;
//   5. the joke lands fast, inside one short sentence.
// The line below is written to win on those terms: a small, specific,
// everyday triumph (a barista finally spelling a name right) treated as
// history worth staying for — relatable, sayable out loud, and over
// before the listener's patience runs out. No traffic, no alarm, no bus.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The barista spelled my name right for the first time ever, so I stayed to witness history.";

function validate(line) {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("excuse must be non-empty text");
  }
  if (line.length > 140) {
    throw new Error("excuse is " + line.length + " characters, over the 140 limit");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const sentences = line.split(/[.!?]+/).filter(function (s) {
    return s.trim().length > 0;
  });
  if (sentences.length !== 1) {
    throw new Error("excuse must be exactly one sentence");
  }
}

validate(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is byte-for-byte the excuse line.
writeFileSync(outPath, EXCUSE, "utf8");
console.log("Wrote " + EXCUSE.length + "-character excuse to " + outPath);
console.log(EXCUSE);
