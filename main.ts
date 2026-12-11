// It Works on My Machine: One Line Excuse — make.fun entry program.
//
// Reads the single entry line from entry.txt next to this file and
// writes it verbatim to /output/entry.txt (or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set).
//
// The text is fixed: no clock, no randomness, no network, so the two
// grader runs produce byte-identical output. Node 22, stdlib only.
// The line itself lives in entry.txt, one line, at most 200 chars:
// the excuse right after "it works on my machine".
//
// Gate, checked before any write (a bad line exits non-zero and
// writes nothing):
//   - non-blank after trimming surrounding whitespace
//   - 1-200 characters (String.length on the trimmed text)
//   - exactly one line: no embedded newline or carriage return
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (text.length > MAX_CHARS) {
  console.error(`error: entry is ${text.length} characters, max ${MAX_CHARS}`);
  process.exit(1);
}
if (/[\r\n]/.test(text)) {
  console.error("error: entry must be exactly one line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${text.length} characters to ${outPath}`);
