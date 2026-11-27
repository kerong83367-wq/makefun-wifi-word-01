// The one word for my Wi-Fi, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. The output is byte-identical on every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = 'moody';

// The competition gate for this entry: a single word, at most 20 characters.
const LIMIT = 20;

function checkEntry(line: string, limit: number): void {
  if (line.length > limit || line.trim().split(/\s+/).length !== 1) {
    console.error('entry must be a single word under the limit');
    process.exit(1);
  }
}

checkEntry(LINE, LIMIT);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// Deliberately no trailing newline: entry.txt holds only the one word itself, nothing extra.
