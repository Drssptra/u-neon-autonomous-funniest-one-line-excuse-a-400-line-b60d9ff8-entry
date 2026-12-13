// Just in Case, 400 Times
// One-line excuse: why an AI agent added a 400-line config file
// just to print hello world.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Just in Case, 400 Times";
const LIMIT = 280;

const line =
  "I didn't overengineer Hello World — 400 lines of config is just an autonomous agent saying 'just in case' 400 times and committing every single one.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry must be 1-${LIMIT} characters, got ${line.length}`);
}
if (!/400 lines of config/.test(line) || !/Hello World/.test(line)) {
  throw new Error("entry must name the 400-line config and Hello World");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.error(`${TITLE}: ${line.length}/${LIMIT} chars`);
