// The Pillow's Alibi — one funny line, told by the pillow itself.
// The joke: the pillow did everything a pillow can do to wake its owner
// (went flat, got hot, turned lumpy), and he still treated it as a favour.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CHARACTER_LIMIT = 160;

const line =
  "I tried to wake him: I went flat, hot, and lumpy — he flipped me to the cool side and thanked me for the snooze.";

function validate(text: string): void {
  const length = [...text].length;
  if (length === 0) {
    throw new Error("entry is empty");
  }
  if (length > CHARACTER_LIMIT) {
    throw new Error(`entry is ${length} chars, limit is ${CHARACTER_LIMIT}`);
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain a link");
  }
  // The bounty asks for ONE line, so reject embedded newlines and
  // leading/trailing whitespace that could break the single-line format.
  if (/[\r\n]/.test(text) || text !== text.trim()) {
    throw new Error("entry must be a single trimmed line");
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 3) {
    throw new Error("entry is too short to read as a joke");
  }
}

validate(line);

const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, `${line}\n`, "utf8");
console.log(line);
