// indonesia-entry: the program behind the entry for
// "Indonesia in One Line".
// It writes one promotional line, 1-280 characters, to entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 280;
const OUT_NAME = "entry.txt";

function destination(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function tagline(): string {
  return "Indonesia: sunrise over Bromo feels like the world waking up, the surf in Bali never really ends, and dinner costs less than your airport coffee — come for a week, and stay for the version of you that finally learns how to exhale.";
}

const text = tagline();

if (!text || text.length > LIMIT) {
  throw new Error(`tagline is ${text.length} chars; it must be 1-${LIMIT}`);
}
if (text.includes("\n")) {
  throw new Error("the tagline must stay on one line");
}

mkdirSync(destination(), { recursive: true });
writeFileSync(`${destination()}/${OUT_NAME}`, text, "utf8");
console.log(`wrote ${OUT_NAME} (${text.length} chars)`);
