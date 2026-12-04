// One Line Only: The Late-for-Work Excuse — entry program.
//
// Writes a single original excuse line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic: the line is a fixed
// string, no network, no model call, no randomness. Node 22, stdlib only.
//
// Gate (from the kit): entry.txt must be UTF-8 text of 1-120 characters,
// not only white space. This program enforces that itself and fails
// loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 (revised): tightened the payoff — "in mediation with my own
// mirror" lands the absurd escalation in fewer words than
// "negotiating with a mirror", and keeps the concrete 7 a.m. detail.
const LINE =
  "I was ready at seven, but my reflection staged a walkout, so I spent the morning in mediation with my own mirror.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Gate: 1-120 characters, one line, not only white space.
  if (LINE.length < 1 || LINE.length > 120) {
    throw new Error(`line is ${LINE.length} chars, gate allows 1-120`);
  }
  if (/\n/.test(LINE) || LINE.trim().length === 0) {
    throw new Error("line must be a single non-blank line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
