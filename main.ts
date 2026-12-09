// Wi-Fi Password Punchline Sprint — entry program.
// Assembles one single-line joke about Wi-Fi passwords and writes it to
// /output/entry.txt. Gate: UTF-8 text, 1-140 characters, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const NETWORK = "guest Wi-Fi";
const PASSWORD = "leaveby9pm";
const TURN = "the router has a bedtime, and it enforces it better than I do";

function buildEntry(): string {
  // The password is itself a curfew: the punchline turns on the router
  // enforcing a bedtime the host never could — the login is the joke.
  return `The ${NETWORK} password is '${PASSWORD}' — ${TURN}.`;
}

function verifyEntry(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("entry is empty or only whitespace");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} chars, gate requires 1-140`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(): void {
  const entry = buildEntry();
  verifyEntry(entry);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== entry) {
    throw new Error("round-trip mismatch on /output/entry.txt");
  }
  verifyEntry(back);
  console.log(`entry (${[...entry].length} chars): ${entry}`);
}

writeEntry();
