// The Router's Alibi — entry for make.fun.
// Writes the router's one-line alibi to /output/entry.txt. The sealed scorer
// requires UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't drop you — I was just giving the microwave its turn. It only asked for 30 seconds, and you know how it gets.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line outside the 1-140 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
