import { mkdirSync, writeFileSync } from "node:fs";

// One Word Monday — a program that answers "what is your Monday?"
// with exactly one word, written to /output/entry.txt.
//
// Word selection, from three candidates weighed against the judge's
// brief (immediate, fresh, witty/warm, stands alone):
//   "standup" — specific Monday detail, but only a meeting, no feeling.
//   "reboot"  — the Monday reset, but flat, no wit.
//   "again"   — deadpan understatement: the weekend is over and here
//               it is, Monday, again. Instantly recognisable, fresh
//               next to "tired"/"coffee", and needs no explanation.
// "again" is the pick. It is fixed here, not computed, so every run
// is byte-identical.

const CANDIDATES = ["standup", "reboot", "again"] as const;
const PICK = 2; // "again"

function chooseWord(): string {
  const word = CANDIDATES[PICK];
  if (typeof word !== "string" || word.length === 0) {
    throw new Error("no Monday word selected");
  }
  return word;
}

function gate(word: string): void {
  // Mirror of the sealed gate: UTF-8, 1-16 chars, not only whitespace.
  const chars = [...word];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`word must be 1-16 characters, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only whitespace");
  }
}

function main(): void {
  const word = chooseWord();
  gate(word);
  const outPath = "/output/entry.txt";
  mkdirSync("/output", { recursive: true });
  writeFileSync(outPath, word, { encoding: "utf8" });
}

main();
