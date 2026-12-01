// The One-Liner Room: Funniest Programmer Joke — for make.fun
// u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802 (Node 22, standard library only).
// The program writes a single original programmer joke to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 55 characters: the standup that outlasted the sprint.
// Setup (a long standup) hides the twist until the last few words —
// a two-week sprint ending before a fifteen-minute meeting.
const joke = 'Our standup ran so long the sprint ended before it did.';

if ([...joke].length > 140) throw new Error('joke exceeds 140 characters');
if (joke.trim().length === 0) throw new Error('joke is empty');

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, joke, 'utf8');
console.log(`wrote ${out}/entry.txt (${[...joke].length} chars)`);
