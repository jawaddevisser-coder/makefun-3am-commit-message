import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: a commit message an AI agent writes after breaking prod at 3 AM.
const LINE =
  "3am: fixed prod by breaking it differently. The tests pass now. The users do not. Rolling back my rollback.";
const MAX_CHARS = 200;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the message must read like a 3 AM commit after breaking prod.
const THEME_WORDS = ["3am", "prod", "tests", "rollback"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line does not read like a 3 AM commit");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
