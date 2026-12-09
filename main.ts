// Wi-Fi Password Punchline Sprint — make.fun entry
// (u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
// Node 22, stdlib only. Writes one original single-line comedy line
// about Wi-Fi passwords to /output/entry.txt.
//
// The line: the password is taped under the router so the whole street
// logs in free — and the owner is the only one still locked out asking
// for it. Setup snaps to a turn the reader did not see coming.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

// --- builder ---------------------------------------------------------------

function buildEntry(): string {
  return (
    "Our Wi-Fi password is taped under the router, so the whole street " +
    "logs in free — and I'm the only one who still has to ask for it."
  );
}

// --- validator -------------------------------------------------------------
// Gate (kit competition.yaml, sealed scorer): entry.txt must be UTF-8 text
// of 1 to 140 characters, not only white space, exactly one line.
// Counted in code points ([...text].length), not bytes: the em dash is
// one character (3 bytes), so this line is 130 characters / 132 bytes.

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry length ${chars} chars outside gate 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

// --- writer ----------------------------------------------------------------

function writeEntry(text: string, outDir: string): string {
  const outFile = `${outDir}/entry.txt`;
  // Clean only the known output file, never the output directory itself.
  rmSync(outFile, { force: true });
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, text, "utf8");
  // Read back and verify byte-identical content against the gate.
  const back = readFileSync(outFile, "utf8");
  if (back !== text) {
    throw new Error("read-back mismatch: entry.txt differs from entry");
  }
  validateEntry(back);
  return outFile;
}

const entry = buildEntry();
validateEntry(entry);
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = writeEntry(entry, outDir);
console.log(`wrote ${[...entry].length} chars to ${outFile}`);
