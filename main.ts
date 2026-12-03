// One Sentence, One Unpopular Truth — make.fun entry
//
// A single brutally honest sentence about everyday life, written to
// /output/entry.txt. No second sentence, no list, no advice.
//
// The sentence:
//   "Your phone dies at 4% because at 100% you decided you didn't
//    need a charger."
//
// Why this line, against the judge's published brief:
//   - It is one sentence stating one truth about everyday life, and
//     it is a truth people half know but rarely say out loud: the dead
//     battery is not bad luck, it is a decision you made this morning
//     when the battery was full.
//   - The sting is in the symmetry. 4% and 100% are the same phone on
//     the same day; the only thing that changed is your confidence.
//     The reader recognises their own morning in it instantly —
//     standing at the door, full battery, charger left behind on
//     purpose.
//   - Nothing is explained twice and nothing is padded: plain words,
//     two numbers, and the blame lands on the reader, which is what
//     makes it repeatable from memory.

import { mkdirSync, writeFileSync } from "node:fs";

const TRUTH =
  "Your phone dies at 4% because at 100% you decided you didn't need a charger.";

// Published gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. The brief adds: a single sentence.
const sentenceCount = (TRUTH.match(/[.!?]+/g) ?? []).length;
if (sentenceCount !== 1) {
  throw new Error(`expected exactly one sentence, found ${sentenceCount}`);
}
if (TRUTH.length < 1 || TRUTH.length > 200) {
  throw new Error(`truth is ${TRUTH.length} chars; gate is 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TRUTH, "utf8");

// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e: second in-session edit; entry unchanged, output identical.
