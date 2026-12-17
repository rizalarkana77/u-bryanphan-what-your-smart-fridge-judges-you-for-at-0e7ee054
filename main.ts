// What Your Smart Fridge Judges You For at 2 AM
// Writes one sentence (<= 180 characters): the smart fridge's message to the
// family group chat after its door is opened for the fourth time at 2 AM.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Premise first (2 AM, fourth opening), relatable details in the middle
// (door glow, the stared-down leftover shelf, the unnecessary snack), and the
// punchline saved for the very last words.
const sentence =
  "Family chat, 2 AM: that's the fourth door opening — the glow's on, the leftover shelf's been stared down again, and the last cheesecake slice is now in witness protection.";

if (sentence.length > 180) {
  throw new Error(`sentence is ${sentence.length} characters, over the 180 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence + "\n", "utf8");
console.log(sentence);
