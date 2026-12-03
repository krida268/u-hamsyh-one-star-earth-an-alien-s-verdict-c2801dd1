// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes a two-sentence one-star review of Earth from a disappointed
// alien tourist to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The locals pointed telescopes at my ship, screamed, and then sold me a ticket to watch. One star: Earth's welcome committee comes armed.";

// Gate guard: the sealed scorer accepts 1-250 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 250) {
  throw new Error(`entry length ${chars} outside gate 1-250`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
