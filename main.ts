// One-Line Tech Roast — make.fun entry
// Writes a single tech-roast one-liner to /output/entry.txt.
// Deterministic: the same line every run, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I told my smart speaker a secret and it answered, 'Playing Despacito,' which honestly felt like a threat.";

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. Refuse to write an invalid line rather
// than submit one that can never be judged.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 gate`);
}

const out = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${out}`);
