// Your wi-fi network, described in exactly one word.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const word = "Buffering";

function checkWord(candidate: string): void {
  if (!/^[A-Za-z]+$/.test(candidate)) {
    throw new Error("one word means letters only, no spaces or symbols");
  }
  if (candidate.length > 20) throw new Error("one word, not a paragraph");
}

checkWord(word);

const target = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(target, { recursive: true });
writeFileSync(resolve(target, "entry.txt"), word, "utf8");

// Final note: the bars are full, the patience is empty.
