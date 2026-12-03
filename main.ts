// The End Is Nigh: Funniest Doomsday Prediction — one-liner entry.
//
// The prediction: the world ends inside a leap second. 23:59:60 is the
// extra second occasionally inserted into the last minute of a year, so
// the timestamp is not decoration — it is the mechanism. The one second
// whose whole job is to hand time over to January refuses, and January
// never comes. Date and joke are the same idea, which is what the judge
// brief rewards most after the laugh itself.
//
// Why this date and no other: a leap second can only occur at the end of
// June or December, and 23:59:60 exists on no other minute of the year.
// December 31 is chosen over June 30 because the handover it refuses is
// the year's biggest — January 1 — so the consequence ("January never
// comes") is as large as the refusal is small. That size mismatch is
// the joke's engine: the tiniest unit of time ends everything by simply
// not letting go.
//
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (falling back
// to /output/entry.txt), with no trailing newline. No network, no
// inputs, fully deterministic: two runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "December 31, 2027, 23:59:60: the leap second refuses to hand over, and January never comes.";

// Gate: /output/entry.txt must be UTF-8 text of 1–200 characters, not
// only whitespace. Fail loudly here rather than ship an invalid entry.
const charCount = [...PREDICTION].length;
if (charCount < 1 || charCount > 200 || PREDICTION.trim().length === 0) {
  throw new Error(
    `prediction is ${charCount} characters, outside the 1–200 gate`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PREDICTION, "utf8");
