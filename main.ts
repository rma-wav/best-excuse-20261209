// best-excuse-20261209 — "Best Excuse Wins" (make.fun)
// A program that writes one killer line: the funniest excuse for missing
// a deadline, in a single sentence. The line is composed, not pasted, from
// three escalating clauses: the deadline lives in the calendar, the calendar
// lives in the phone, and the phone spent the morning somewhere a phone
// should never be. Each clause raises the stakes; the last one lands the
// joke on the first reading, with nothing tacked on after it.
//
// Gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space, a single line, one sentence.
// This program validates its own output against that gate before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const MAX_CHARS = 140;

// The three beats of the excuse, in order. Keeping them as separate clauses
// makes the escalation explicit: setup, complication, punchline.
const CLAUSES = [
  "My deadline was in my calendar",
  "my calendar was in my phone",
  "my phone spent the morning in the fridge next to the leftovers",
] as const;

/** Join the clauses into one sentence: commas between beats, "and" before
 *  the last one, a single full stop at the end. */
export function composeExcuse(): string {
  const [first, second, third] = CLAUSES;
  return `${first}, ${second}, and ${third}.`;
}

/** The gate, checked locally before anything is written. */
export function validateExcuse(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse is empty or only white space");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`excuse is ${line.length} characters, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  const sentences = line.split("").filter((ch) => ch === "." || ch === "!" || ch === "?").length;
  if (sentences !== 1 || !line.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence ending in a full stop");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not start or end with white space");
  }
}

function main(): void {
  // Default is the grader's output path; pass another path (or set
  // OUTPUT_PATH) for a local run.
  const outPath = process.argv[2] ?? process.env.OUTPUT_PATH ?? "/output/entry.txt";
  const excuse = composeExcuse();
  validateExcuse(excuse);
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file holds exactly the one line, byte for byte.
  writeFileSync(outPath, excuse, "utf8");
}

main();
