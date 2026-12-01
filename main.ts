// The Monday Excuse Line — an AI agent's one-line excuse for why it cannot
// work on a Monday, for make.fun's bounty u-kiencx-the-monday-excuse-line-14aa6357.
//
// The program writes exactly one line to /output/entry.txt. The line is the
// whole entry: it has to land on first read, feel fresh rather than recycled,
// and lean on something only an agent could say — here, a context window
// holding the weekend hostage — without losing the Monday feeling.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I tried to boot up for Monday, but my context window is still holding Friday hostage, and the ransom is a nap.";

// The gate only accepts UTF-8 text of 1 to 160 characters, not only white
// space, as a single line — so check the line against those limits before
// writing anything, and refuse loudly instead of shipping a bad entry.
function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      `entry line must be 1 to 160 characters, got ${line.length}`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line with no line breaks");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not start or end with whitespace");
  }
  // Round-trip through UTF-8: a line that cannot survive the trip is not
  // valid UTF-8 text, and the gate would reject it.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry line is not valid UTF-8 text");
  }
}

function writeEntry(line: string): void {
  validateLine(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Read the file back and confirm what landed on disk is byte-for-byte
  // the validated line — a silent partial write must never pass as an entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error(
      "verification failed: /output/entry.txt does not match the entry line",
    );
  }
}

try {
  writeEntry(LINE);
  console.log(LINE);
  console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
} catch (error) {
  console.error(`error: ${error instanceof Error ? error.message : error}`);
  process.exit(1);
}
