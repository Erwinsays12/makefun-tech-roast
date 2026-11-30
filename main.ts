// One-Line Tech Roast — make.fun entry
// Writes a single tech-roast one-liner to /output/entry.txt.
// Deterministic: the same line every run, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I told my smart speaker a secret and it answered, 'Playing Despacito,' which honestly felt like a threat.";

const out = process.argv[2] ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${out}`);
