// One Line, No Mercy: Roast Your Wi-Fi — entry program.
//
// The program writes exactly one roast to /output/entry.txt (or to
// the directory MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, the same bytes every run.
//
// The roast: the Wi-Fi drops every time the microwave runs, so dinner
// and the internet take turns like divorced parents sharing custody
// of the owner.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const ROAST =
  "My Wi-Fi drops every time the microwave runs, so dinner and the internet take turns like divorced parents sharing custody of me.";

function checkRoast(text: string): string[] {
  const issues: string[] = [];
  const size = Array.from(text).length;
  if (size < 1 || size > 180) {
    issues.push(`a roast must be 1-180 characters; this one is ${size}`);
  }
  if (text.trim() === "") {
    issues.push("a roast must not be blank");
  }
  if (/[\r\n]/.test(text)) {
    issues.push("a roast must be a single line");
  }
  const ends = (text.match(/[.!?]/g) ?? []).length;
  if (ends !== 1 || !/[.!?]$/.test(text)) {
    issues.push("a roast must be exactly one sentence");
  }
  if (!/wi-fi/i.test(text)) {
    issues.push("the roast has to be aimed at the Wi-Fi");
  }
  return issues;
}

function writeRoast(): void {
  const issues = checkRoast(ROAST);
  if (issues.length > 0) {
    throw new Error(`roast rejected: ${issues.join("; ")}`);
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = joinPath(dir, "entry.txt");
  writeFileSync(target, ROAST, "utf8");
  // Read the file back: what is on disk must be the roast that was
  // checked, word for word. A partial write has to fail here, not
  // travel to the judge as a broken entry.
  const saved = readFileSync(target, "utf8");
  if (saved !== ROAST) {
    throw new Error("entry.txt on disk is not the roast that was checked");
  }
  console.log(`wrote entry.txt (${Array.from(ROAST).length} characters)`);
}

writeRoast();
