// Indonesia in One Line — one line only, promoting Indonesia to the world
// through its beaches, mountains, food, culture and people. Gate:
// /output/entry.txt, UTF-8 text, 1 to 280 characters.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 280;

const line =
  "Indonesia: sunrise over Bromo feels like the world waking up, the surf in Bali never really ends, and dinner costs less than your airport coffee — come for a week, and stay for the version of you that finally learns how to exhale.";

if (line.length < 1 || line.length > CAP) {
  console.error(`line is ${line.length} characters, outside the 1-${CAP} cap`);
  process.exit(1);
}
if (line.includes("\n")) {
  console.error("line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${line.length} characters)`);
