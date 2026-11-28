// The Printer Finally Answers — make.fun entry.
// Writes exactly one original line, in the office printer's own voice,
// to /output/entry.txt. The line is a single read: a flat error-code open,
// a lifetime page count, and one comeback aimed at whoever thumps it.
// Deterministic, offline, standard library only. Never deletes or recreates
// the output directory: the grader mounts /output, so we only write the file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "ERROR: I have printed 48,213 pages without complaint. You load one sheet crooked, thump me, and call ME temperamental?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
