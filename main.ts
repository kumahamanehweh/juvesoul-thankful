import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// makefun anchor b910cdeb35c66f838a47932d20b893845c5a728e round 34314294
const text =
  "The kettle has boiled, and nobody is in a hurry. You read every word to the end — the one reader who does — while the rest of the world skims. So this one is short on purpose: a warm thing, finished in a single breath, asking nothing of you. Put the cup down when you are done. The steam will still be rising.";

const points = [...text].length;
if (points < 1 || points > 1000 || text.trim().length === 0) {
  throw new Error(`entry must be 1-1000 code points, got ${points}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
