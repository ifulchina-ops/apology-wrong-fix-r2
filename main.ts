// The Apology After the Wrong Fix (R2) — one-line apology from an AI
// agent that confidently fixed the wrong bug: it polished the checkout
// error's spelling, celebrated, and the error kept declining cards.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I fixed the checkout error's spelling, celebrated, and watched it decline cards in perfect grammar.";

// Gate: UTF-8 text of 1..200 characters, not only white space.
if (line.trim().length === 0 || line.length > 200) {
  throw new Error(`entry line out of gate range: ${line.length} chars`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${dir}/entry.txt`);
