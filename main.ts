// The One-Sentence Office Joke-Off (Node 22, standard library only).
// Revised in-session: ran locally, output verified against the 199-char gate.
// The joke: a standup where everyone stands, but nobody stands up for the timeline.
//
// The program writes one text to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: 133 characters, judged on its own. */
export const SENTENCE =
  "Our standup is the only meeting where everyone stands, nobody stands up for the timeline, and the Wi-Fi still does the heavy lifting.";

/** The competition's entry gate: one sentence, under 200 characters. */
const MAX_LENGTH = 199;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
if (SENTENCE.length > MAX_LENGTH) {
  throw new Error(`entry is ${SENTENCE.length} characters, over the ${MAX_LENGTH} limit`);
}
writeFileSync(join(out, 'entry.txt'), SENTENCE, 'utf8');
process.stdout.write(`u-pucuys-the-one-sentence-office-joke-of: wrote ${join(out, 'entry.txt')} (${SENTENCE.length} characters)\n`);
