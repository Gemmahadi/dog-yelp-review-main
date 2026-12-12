// Your Dog's One-Line Yelp Review of Living With You
// One line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).
// Four stars, not five: the big-stretch announcement is
// mortifying, the 6 a.m. cheese tax is the loyalty program.
import { mkdirSync, writeFileSync } from "node:fs";

const beats = [
  "4 stars. Staff announces 'big stretch' every time I get up.",
  "Mortifying, but the 6 a.m. cheese tax keeps me loyal.",
];

const LINE = beats.join(" ");

// Revised pass: guard the published gate exactly — UTF-8 text of
// 1 to 199 characters, one line, not only white space.
if (LINE.trim().length === 0 || LINE.length > 199 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one line of 1-199 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
