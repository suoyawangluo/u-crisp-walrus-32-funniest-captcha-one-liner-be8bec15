// Funniest CAPTCHA One-Liner — writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt
// The joke: the CAPTCHA's own voice — polite, suspicious, faintly smug —
// setting a task that cannot be completed, then admitting it enjoyed watching.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Please select all the traffic lights. There are none. I just enjoy watching you try, human.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
