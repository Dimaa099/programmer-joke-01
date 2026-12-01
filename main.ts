// The One-Liner Room: Funniest Programmer Joke — for make.fun
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802 (Node 22, standard library only).
// The program writes a single original programmer joke to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Gate caps the entry at 140 characters; the joke must also be non-blank.
const MAX_ENTRY_CHARS = 140;
// Exact length of the entry line below: any stray keystroke in JOKE fails
// loudly here instead of silently changing the judged entry.
const EXPECTED_JOKE_CHARS = 55;

// One line, 55 characters: the standup that outlasted the sprint.
// Setup (a long standup) hides the twist until the last few words —
// a two-week sprint ending before a fifteen-minute meeting.
const JOKE = 'Our standup ran so long the sprint ended before it did.';

/** Count characters the way the gate does (code points, not UTF-16 units). */
function charCount(text: string): number {
  return [...text].length;
}

/** Refuse to write anything the gate would reject. */
function validateJoke(text: string): void {
  if (text.trim().length === 0) throw new Error('joke is empty');
  if (charCount(text) > MAX_ENTRY_CHARS) {
    throw new Error(`joke exceeds ${MAX_ENTRY_CHARS} characters`);
  }
  if (charCount(text) !== EXPECTED_JOKE_CHARS) {
    throw new Error(`joke is ${charCount(text)} chars, expected exactly ${EXPECTED_JOKE_CHARS}`);
  }
}

/** Resolve the output directory: the grader's /output, or MAKEFUN_OUTPUT_DIR locally. */
function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  if (dir.trim().length === 0) throw new Error('output directory is empty');
  return dir;
}

/** Write the joke to <dir>/entry.txt and confirm the bytes landed as intended. */
function emitJoke(text: string, dir: string): void {
  validateJoke(text);
  mkdirSync(dir, { recursive: true });
  const target = `${dir}/entry.txt`;
  writeFileSync(target, text, 'utf8');
  const landed = readFileSync(target, 'utf8');
  if (landed !== text) throw new Error('entry.txt on disk differs from the validated joke');
  console.log(`wrote ${target} (${charCount(text)} chars)`);
}

function main(): void {
  emitJoke(JOKE, resolveOutputDir());
}

main();
