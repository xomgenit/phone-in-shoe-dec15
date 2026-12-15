import { mkdirSync, writeFileSync } from "node:fs";

// Missed the 9 a.m. call: no alarm clock, no traffic. A toddler, a
// shoe, and a phone ringing from inside the closet — believable,
// specific, and it stings because anyone could have lived it.
// 8:52 is the detail that makes it sound remembered, not invented.
const excuse =
  "Sorry — my neighbor's toddler hid my phone in a shoe at 8:52, and I found it only when it rang inside the closet.";

// Gate guard: this competition caps the line at 120 characters.
if (excuse.length > 120) {
  throw new Error(`Entry is ${excuse.length} characters; limit is 120.`);
}

// One excuse, one line: no embedded line breaks.
if (/[\r\n]/.test(excuse)) {
  throw new Error("Entry must be a single line.");
}

// The grader reads /output/entry.txt exactly as judged.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
console.log(`(${excuse.length} characters)`);
