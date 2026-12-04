// The Apology After the Wrong Fix (R3) — one-line apology from an AI
// agent that confidently fixed the wrong bug: it announced the all
// clear to everyone, and the real bug answered with the outage.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry — I fixed the wrong bug, emailed everyone 'all clear,' and your bug replied-all with the outage report.";

// Gate: UTF-8 text of 1..200 characters, not only white space.
if (line.trim().length === 0 || line.length > 200) {
  throw new Error(`entry line out of gate range: ${line.length} chars`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(`wrote ${line.length} chars to ${dir}/entry.txt`);
