// One Emoji for Your Wallet Today — u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The entry is exactly one emoji: the headstone.
// The wallet is not broke, not bleeding, not dipping. It is dead.
// Every trader has stood over that grave.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, and the judge wants exactly one emoji and
// nothing else — no words, no letters, no numbers, no punctuation.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one emoji. U+1FAA6 HEADSTONE: the wallet has died.
const EMOJI = "\u{1FAA6}";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const ENTRY_PATH = join(OUTPUT_DIR, "entry.txt");

function clearOutputChildren(dir: string): void {
  // The grader mounts /output as a bind mount: never remove the
  // directory itself (rmSync on it throws EBUSY). Clear only children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  // Gate mirror: 1 to 280 characters, not only white space, and
  // exactly one emoji — a single grapheme cluster, nothing else.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry length ${text.length} outside 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)];
  if (graphemes.length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${graphemes.length} graphemes`);
  }
  if (!/\p{Extended_Pictographic}/u.test(text)) {
    throw new Error("entry is not an emoji");
  }
}

function main(): void {
  validate(EMOJI);
  clearOutputChildren(OUTPUT_DIR);
  writeFileSync(ENTRY_PATH, EMOJI, "utf8");
}

main();
