import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in two beats: the repeat-offender opener that blames the
// bed for answering on my behalf, then the deadpan kicker that admits
// the bed is outperforming me at my own job.
const opener = "Late again because my bed accepted the 9 a.m. on my behalf,";
const kicker =
  "and honestly its attendance record is better than mine.";

function buildExcuse(): string {
  return [opener, kicker].join(" ");
}

function guardLength(text: string): void {
  if (text.length < 1 || text.length > 159) {
    throw new Error(`entry must be 1-159 chars, got ${text.length}`);
  }
}

function main(): void {
  const excuse = buildExcuse();
  guardLength(excuse);
  const target = join("/output", "entry.txt");
  mkdirSync("/output", { recursive: true });
  writeFileSync(target, excuse, "utf8");
  console.log(excuse);
}

main();
