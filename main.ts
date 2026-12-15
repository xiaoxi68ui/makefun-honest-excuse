// The Honest Excuse — make.fun entry.
// Node 22, standard library only. Writes one line, the excuse
// given to a boss for a missed deadline, to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt in the
// grader. The line stages the confession as dialogue with a
// named boss, a clock time and a percentage that turns at the
// end: the missing tenth was the part that works, and the
// finished nine-tenths was only proof it almost worked.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry =
  "'It's 90% done,' I told Dana at 4:12; the missing 10% was " +
  'the part that works, and the other 90% was screenshots of ' +
  'it almost working.';

// Gate guard, checked before writing: one line of 1-280
// characters, not only white space, no padding a judge would
// have to trim — exactly what the sealed scorer accepts.
const chars = [...entry].length;
if (chars < 1 || chars > 280 || entry.trim() === '' ||
    entry !== entry.trim() || entry.includes('\n')) {
  throw new Error(
    `entry must be one line of 1-280 chars, got ${chars} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== entry + '\n') {
  throw new Error('entry.txt verification failed after write');
}
console.log(`wrote ${outFile}: ${chars} chars`);
