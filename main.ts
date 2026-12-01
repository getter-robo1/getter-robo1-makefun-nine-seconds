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

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`Could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
