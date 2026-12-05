// One Line, No Mercy: Roast Your Wi-Fi — entry program.
//
// Writes exactly one roast to /output/entry.txt (or to the directory
// $MAKEFUN_OUTPUT_DIR names). Node standard library only, no network,
// same bytes on every run.
//
// The roast: full bars, zero internet — a motivational poster, not a
// network, that only works if you stand in the corner like a suspect.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi has full bars and zero internet — it's a motivational poster, not a network: all signal, no delivery, and it only works if I stand in the corner like a suspect.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    problems.push(`entry must be 1..180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  const endings = (text.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !/[.!?]$/.test(text)) {
    problems.push("entry must be exactly one sentence");
  }
  if (!/Wi-Fi/i.test(text)) {
    problems.push("entry must roast the Wi-Fi");
  }
  return problems;
}

function main(): void {
  const problems = validate(LINE);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== LINE) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...LINE].length} characters)`);
}

main();
