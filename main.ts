import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The judged artifact for this bounty is the single text this program writes
// to /output/entry.txt (program/v1 harness, no network, deterministic).
const line: string = "Give every badge a twin that unlocks only when you and a friend check in on the same day, so minting a badge always pulls someone else back.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // If the output directory is unavailable, stdout still carries the line.
}
console.log(line);
