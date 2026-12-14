import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Mum's nasi goreng is home: leave the sweet-soy-glazed rice untouched two minutes till shallots sizzle and a mahogany crust crackles, then Dad claims it as 'the cook's tax.'";

if (entry.trim().length === 0) throw new Error("entry is blank");
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) throw new Error(`entry must be 1-200 chars, got ${charCount}`);
if (/[\r\n]/.test(entry)) throw new Error("entry must be one line");

const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${target}`);
