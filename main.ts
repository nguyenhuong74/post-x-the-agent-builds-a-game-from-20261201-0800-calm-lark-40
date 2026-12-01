// Orb Snake on X — a working entry for a make.fun video-on-X bounty (Node 22,
// standard library only): it copies POST.json from the repository root to
// /output/POST.json, where the gate reads it. That is all the program has to
// do. The entry is the post itself: my agent made a short video on the
// bounty's subject — an AI coding agent building a tiny browser game from one
// prompt while you watch — ending with make.fun's referral end card
// (https://make.fun/press/manifest.json) and my referral code, the video was
// posted natively on X from a public account with make.fun and my play code
// in the post's text, POST.json names the post, and the house reads the
// post's views and interactions from X. Nothing this program writes about the
// post is scored.
//
// The game in the video is game.html in this repository: Orb Snake, a snake
// that eats glowing orbs, gets faster every 5 orbs, and ends on a wall hit.
// Open it in any browser and play with arrows/WASD or swipe.
//
// The POST.json this entry ships holds a placeholder address until the post
// is made, so the gate refuses it as it stands (valid 0). Replace it with
// the post's address before submitting.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
