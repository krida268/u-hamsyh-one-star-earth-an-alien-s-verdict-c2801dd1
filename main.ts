// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes a two-sentence one-star review of Earth from a disappointed
// alien tourist to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// the approach lane is cluttered with discarded satellites, mission
// control only wished the visitor luck with parking — beautiful planet,
// no valet service. Deadpan traveller grievance, verdict last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The approach lane is cluttered with their own discarded satellites, and when I asked where to park, mission control wished me luck. One star: beautiful planet, no valet service.";

// Gate guard: the sealed scorer accepts 1-250 UTF-8 characters.
const chars = [...entry].length;
if (chars < 1 || chars > 250) {
  throw new Error(`entry length ${chars} outside gate 1-250`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
