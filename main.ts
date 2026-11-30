import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "My AI assistant has read the entire internet and still asks me which file I mean when I say 'the file'.";

if (LINE.length < 1 || LINE.length > 160) {
  console.error(`line is ${LINE.length} characters, outside the 1-160 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const back = readFileSync(target, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch: entry.txt does not match the line byte for byte");
  process.exit(1);
}

console.log(`wrote ${LINE.length} characters to ${target}`);
