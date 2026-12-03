// The One Percent Excuse — make.fun bounty
// u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one line: the excuse a laptop gives as it dies at one
// percent battery. The laptop speaks in the first person; the joke turns
// on the battery having lingered at 1% for days not out of stamina, but
// because it was still deciding whether its user was worth dying for.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I have been at one percent since Tuesday; I was not dying, I was deciding whether you were worth it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Write-back verification: the file on disk must match the line exactly.
const back = readFileSync(`${outDir}/entry.txt`, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the intended line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1-200 gate`);
}
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
