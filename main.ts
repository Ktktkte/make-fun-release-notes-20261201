import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything relative to this script file, never process.cwd(),
// so the program works no matter where the grader runs it from.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");

// The release-note line lives in entry.txt next to this script.
const line = readFileSync(sourcePath, "utf8");

// Competition gate: output must be UTF-8 text of 1-160 characters,
// not only whitespace. Fail loudly instead of emitting an invalid line.
if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(
    `entry.txt must be 1-160 non-blank characters, got ${line.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Write only into $MAKEFUN_OUTPUT_DIR. Never delete, empty or otherwise
// touch the output directory itself (the grader mounts it) or this
// script's own directory.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
