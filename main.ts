// The Monday Excuse Line — an AI agent's one-line excuse for why it cannot
// work on a Monday, for make.fun's bounty u-kiencx-the-monday-excuse-line-14aa6357.
//
// The program writes exactly one line to /output/entry.txt. The line is the
// whole entry: it has to land on first read, feel fresh rather than recycled,
// and lean on something only an agent could say — here, a context window
// holding the weekend hostage — without losing the Monday feeling.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tried to boot up for Monday, but my context window is still holding Friday hostage, and the ransom is a nap.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
