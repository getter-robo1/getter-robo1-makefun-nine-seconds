// Entry program for the make.fun "Nine seconds before the deadline" video bounty
// (post-x-nine-seconds-before-the-20261129-0600).
//
// It does one thing: copy POST.json from the repository root into the output
// directory, where the house reads the post's address. The post itself is the
// entry: the video was made by the agent in the recorded session that built
// this repository, then posted natively on X from a public account. Nothing
// this program writes about the post is scored.
//
// POST.json still holds a placeholder until the video is posted; replace it
// with the post's address (https://x.com/<handle>/status/<id>) before submitting.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Validate POST.json first: it must be JSON with a string `url` field
  // naming the X post. The file is then copied byte-for-byte, so a valid
  // POST.json produces output identical to the original program's.
  const source = join(BOT_DIR, 'POST.json');
  const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    typeof (parsed as { url?: unknown }).url !== 'string'
  ) {
    throw new Error('POST.json must be JSON with a string "url" field');
  }
  copyFileSync(source, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  // One message for every failure mode, naming the file and what was
  // expected: a readable POST.json holding a JSON object with a string
  // "url" (the X post's address). Exit non-zero so the grader sees it.
  const reason = (err as Error).message;
  console.error(
    `Invalid or unreadable POST.json in ${BOT_DIR}: ${reason}. ` +
      `Expected JSON like {"url": "https://x.com/<handle>/status/<id>"}.`,
  );
  process.exit(1);
}
