import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I can't sleep yet, Mommy. My dreams are still putting pajamas on. One more story?";

const GATE_MAX = 120;
const SAFE_MAX = 115; // stay comfortably inside the gate, newline included

function validate(text: string): void {
  if (text.trim() !== text || text.length === 0) {
    throw new Error("entry must be non-empty with no leading/trailing whitespace");
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (/https?:\/\/|www\./i.test(text)) throw new Error("entry must not contain a link");
  const total = text.length + 1; // trailing newline counts toward the gate
  if (total > GATE_MAX) {
    throw new Error(`entry.txt must be 1-${GATE_MAX} characters including newline, got ${total}`);
  }
  if (total > SAFE_MAX) {
    throw new Error(`entry.txt is ${total} characters; keep it at or under the ${SAFE_MAX} safety target`);
  }
}

function main(): void {
  validate(line);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== line + "\n") throw new Error("read-back does not match written entry");
  validate(written.slice(0, -1));

  console.log(written.trimEnd());
  console.log(`entry.txt: ${written.length} characters including newline -> ${outPath}`);
}

main();
