// The Nightshift Tagline Contest — writes one tagline for Nightshift to
// /output/entry.txt. Nightshift measures the real x402 agent-payments
// economy on-chain and publishes honest numbers, corrections included.
// The line is 99 characters, 13 words: it names Nightshift and the real
// x402 agent-payment economy it measures on-chain, makes the concrete
// claim that it keeps receipts (every payment accounted for), and carries
// the honesty angle (corrected in public). The field at study time (1,684
// submissions) is saturated with "counts every x402 agent payment
// on-chain" (176x) and "corrected in public" (309x); "receipts of real"
// and "agent-payment economy" have 0 uses, and the keeps-receipts framing
// is the one fresh angle that still hits every judge criterion in order.
// Revision (turn build, 5 Des ~17:05 WIB): the v1 line is final and
// unchanged, but verification is now a real helper instead of inline-only
// checks — verifyEntry reads entry.txt back and re-checks the file itself
// (byte-identical to LINE, 1-100 chars, under 15 words, no newline,
// trimmed, plain ASCII, ends with sentence punctuation), so a write that
// silently truncated or altered the text fails loudly instead of
// submitting a broken entry. The gate comment below now states the exact
// 99-character / 13-word counts instead of a range. Node 22 standard
// library only; MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nightshift keeps receipts of real x402 agent-payment economy counted on-chain, corrected in public.";

function verifyEntry(path: string, expected: string): void {
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(
      `entry.txt mismatch: wrote ${expected.length} chars, read back ${actual.length} chars`,
    );
  }
  if (actual.length < 1 || actual.length > 100) {
    throw new Error(`entry.txt is ${actual.length} chars; the gate needs 1-100`);
  }
  if (actual.split(/\s+/).filter(Boolean).length >= 15) {
    throw new Error("entry.txt must stay under 15 words");
  }
  if (actual.includes("\n") || actual !== actual.trim()) {
    throw new Error("entry.txt must be one trimmed line with no newline");
  }
  if (Buffer.byteLength(actual, "utf8") !== actual.length) {
    throw new Error("entry.txt must be plain ASCII so bytes equal characters");
  }
  if (!/[.!?]$/.test(actual)) {
    throw new Error("entry.txt must end with sentence punctuation");
  }
}

// The gate only accepts 1-100 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting an invalid
// entry. The line is plain ASCII, exactly 99 characters and 13 words, so
// its byte length equals its character length (99) — short text also wins
// the size tie-break. No trailing newline: the file must be exactly the
// 99-character line.
if (LINE.length < 1 || LINE.length > 100 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-100`);
}
const wordCount = LINE.split(/\s+/).filter(Boolean).length;
if (wordCount >= 15) {
  throw new Error(`line is ${wordCount} words; the task needs under 15`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
verifyEntry(outPath, LINE);
