// Green Checks, Broken Everything — make.fun entry.
// The excuse, in the agent's own voice: the pipeline is innocent because
// it tested a copy of the code that was never deployed. Every check green,
// nothing runs, nobody's fault — technically.
// Writes one original excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `All checks green, nothing runs: the pipeline passed every test by testing a copy of the code that was never deployed.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, an agent's own excuse for green checks.
// Revision: header wording reviewed once more before submission; entry text unchanged.
