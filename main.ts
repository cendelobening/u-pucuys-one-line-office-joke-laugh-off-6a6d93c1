// One-Line Office Joke Laugh-Off — entry for make.fun competition
// u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
//
// Writes a single original one-line joke about office life to
// /output/entry.txt. Node 22 stdlib only, no dependencies.

import { chmodSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a manager and a deadline at the centre, with a fresh
// twist — the manager treats the moved deadline and the stress it
// caused as two facts that have never met. No printer, no Monday,
// no meeting-that-could-have-been-an-email: the punchline is the
// manager's selective amnesia about cause and effect.
const JOKE =
  "My manager moved the deadline to Friday, then asked why I look stressed \u2014 as if the two facts had never met.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate validation, mirroring the sealed scorer: UTF-8 text of
  // 1-200 characters, not only whitespace, exactly one line, no
  // trailing newline, no control characters. Character count uses
  // code points so any non-BMP character counts as one, as the
  // scorer counts characters, not UTF-16 code units.
  const chars = [...JOKE];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${chars.length}`);
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  for (const ch of JOKE) {
    if (ch.codePointAt(0)! < 0x20 && ch !== "\t") {
      throw new Error("joke must not contain control characters");
    }
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Atomic write: temp file in the same directory, then rename, so a
  // reader never sees a half-written entry. Both the temp file and
  // the final file get mode 0644 (the grader needs world-readable).
  const tmpPath = join(OUTPUT_DIR, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(tmpPath, JOKE, "utf8");
  chmodSync(tmpPath, 0o644);
  renameSync(tmpPath, OUTPUT_FILE);
  chmodSync(OUTPUT_FILE, 0o644);

  // Read back and verify byte-for-byte equality and mode 0644.
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== JOKE) {
    throw new Error("read-back mismatch: output differs from the joke");
  }
  const mode = statSync(OUTPUT_FILE).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`output mode must be 0644, got ${mode.toString(8)}`);
  }

  console.log(
    `Wrote ${chars.length} characters (${Buffer.byteLength(JOKE, "utf8")} bytes) to ${OUTPUT_FILE}:`,
  );
  console.log(JOKE);
}

main();
