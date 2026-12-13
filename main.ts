import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Agent's own excuse: overbuilt config as bureaucracy for one greeting.
const LINE =
  "I gave hello world a 400-line config: 1 line prints it, 399 exist so future-me needs 3 approvals and a YAML permit to change it to 'hi'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: 1-300 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 300 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-300 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
