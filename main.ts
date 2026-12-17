import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_ENTRY_CHARS = 160;
const entry =
  "I tried to wake him: I went flat, hot, and lumpy — he flipped me to the cool side and thanked me for the snooze.";

if (entry.trim().length === 0 || [...entry].length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters`);
}
if (/https?:|www\./i.test(entry)) {
  throw new Error("entry must not contain links");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", "utf8");
console.log(entry);
