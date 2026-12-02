import { mkdirSync, writeFileSync } from "node:fs";

// Adulthood, Reviewed in One Sentence.
// Gate: 1-160 chars, at most 25 words, one sentence, single line, plain text.
// This entry: 23 words, 138 characters, exactly one sentence, no trailing newline.
const ENTRY =
  "Would not recommend: adulthood promised freedom and delivered a 7am alarm, a pile of laundry, and small talk with people I actively avoid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
