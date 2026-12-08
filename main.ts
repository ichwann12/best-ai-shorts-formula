// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the ≤280-char formula to entry.txt in the output dir given by
// MAKEFUN_OUTPUT_DIR (falling back to MAKEFUN_BOT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "0-2s alarm 06:00+'AI farmed overnight—balance?' loop=hidden$. " +
  "CAPS w-by-w Anton white/black stroke, bottom; $/nums yellow=proof. " +
  "BEATS 2-8 reveal, 8-13 02:00, 13-18 03:30, 18-22 05:00, " +
  "22-25 FAIL re-hook, 25-28 $, 28-30 Q→next. " +
  "TOOLS GPT-4o, 11Labs .75x, CapCut .1s, 1080x1920.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR (or MAKEFUN_BOT_DIR) is not set");
  process.exit(1);
}

// The sealed gate requires entry.txt to be UTF-8 text of 1–280 characters.
if (FORMULA.length < 1 || FORMULA.length > 280 || FORMULA.trim().length === 0) {
  console.error(`Formula is ${FORMULA.length} chars; must be 1–280 non-blank chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} chars to ${outPath}`);
