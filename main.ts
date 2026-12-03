// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes a two-sentence one-star review of Earth from a disappointed
// alien tourist to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// a planet that is mostly water, yet the water is undrinkable,
// unbreathable and trying to get into the ship — the ocean itself is
// the hazard. Fresh-eyes grievance, deadpan, verdict last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Seventy percent of the surface is water, and nearly all of it is undrinkable, unbreathable and trying to get into the ship. One star: an ocean planet where the ocean is the hazard.";

// Gate guard: the sealed scorer accepts 1-250 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 250) {
  throw new Error(`entry length ${chars} outside gate 1-250`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
