// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes one dating-app bio line to /output/entry.txt.
// Node 22, stdlib only, no network. Deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

const BIO =
  "I roam 800 sq ft nightly, I eat dust for a living, and I will bump into your heart at 2 a.m. — literally, every night, same corner.";

function main(): void {
  const text = BIO.trim();
  if (text.length === 0) {
    throw new Error("bio is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `bio is ${text.length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("bio must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  // Read back and confirm the file holds exactly the validated bio.
  const written = readFileSync(outPath, "utf8");
  if (written !== text + "\n") {
    throw new Error("written entry.txt does not match the validated bio");
  }
}

main();
