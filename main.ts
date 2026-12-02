// Sell Sunscreen to a Vampire — make.fun program/v1 entry.
// Writes exactly one line to /output/entry.txt (or $ENTRY_OUTPUT when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The sun kills vampires — this sunscreen is the one thing between you and ash, buy it and finally see noon.";

// Self-check gate: UTF-8 text, 1-199 characters, not only whitespace, one line.
function gate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length ${text.length} is outside 1-199 characters`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
  // On-subject guard (judge criterion 1): both the sunscreen and the
  // vampire must be unmistakable in the line.
  if (!/sunscreen/i.test(text) || !/vampire/i.test(text)) {
    throw new Error("entry must name both the sunscreen and the vampire");
  }
}

gate(ENTRY);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
