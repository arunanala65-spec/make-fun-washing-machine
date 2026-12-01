import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Washing machine one-liner — built in a 20x BUILD → REVIEW → BUILD loop
// (see work log), revised R21. R20 final: the unbalanced-load walk is the
// only joke a fridge, kettle or doorbell cannot tell; "drum spinning" adds
// the second washer-only specific (R9–R11), and the turn reframes a
// mechanical fault as the machine leaving the relationship, last, in flat
// deadpan symmetry ("You call it / I call it"). Sock/coin angles were
// reviewed and dropped as the brief's named well-trodden ground (R16–R17).
// R21 revision: re-read the judge brief criteria 1–5 against the R20 line
// (all pass; weakest is #4, sentence 1 carries the image before the turn,
// accepted in R19 over dash/exclamation variants). Entry text unchanged;
// gate re-verified below (1–280 chars, single line, not only whitespace).
const text =
  "I walked three feet across the floor, drum spinning. You call it an unbalanced load. I call it leaving you.";

const points = [...text].length;
if (points < 1 || points > 280) {
  throw new Error(`entry length ${points} outside 1..280`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log(text);
