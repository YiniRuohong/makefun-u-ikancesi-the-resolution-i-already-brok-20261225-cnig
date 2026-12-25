import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import assert from "node:assert/strict";
import { SENTENCE } from "./sentence.ts";

const MIN_LEN = 1;
const MAX_LEN = 199;

function validateSentence(s: string): { ok: boolean; length: number; reason: string } {
  const length = [...s].length;
  if (length < MIN_LEN) {
    return { ok: false, length, reason: `too short: ${length} < ${MIN_LEN}` };
  }
  if (length > MAX_LEN) {
    return { ok: false, length, reason: `too long: ${length} > ${MAX_LEN}` };
  }
  return { ok: true, length, reason: "ok" };
}

function main(): void {
  const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const check = validateSentence(SENTENCE);
  if (!check.ok) {
    throw new Error(`invalid entry: ${check.reason}`);
  }
  assert.ok(!/\s$/.test(SENTENCE), "sentence must not end with trailing whitespace");
  assert.ok(check.length >= 1 && check.length <= 199, `sentence must be 1-199 characters, got ${check.length}`);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, SENTENCE + "\n", "utf8");
  console.log(`wrote ${output}`);
  console.log(`length: ${check.length}`);
}

main();

export { validateSentence };
