// The Cat's One-Line Resignation Letter
// One line, at most 25 words: a house cat formally resigns from living
// with its human. Nine years of 5 a.m. shifts, the house handed back
// with a sting (it was the cat's all along), and a final chin scratch
// awaited on the porch — resigned, but not really leaving.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const letter =
  "Management: after nine years of 5 a.m. shifts, I resign; keep the house—it was mine anyway. I'll await my final chin scratch on the porch.";

// The gate: one line, at most 25 words and 200 characters.
const words = letter.trim().split(/\s+/).length;
if (words > 25 || letter.length > 200 || letter.includes("\n")) {
  throw new Error(`letter breaks the gate: ${words} words, ${letter.length} chars`);
}

const outPath =
  process.env.OUTPUT_PATH ??
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, letter + "\n", "utf8");
console.log(letter);
