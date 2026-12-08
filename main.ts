import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Fixed tournament-selected wording: setup, concrete actions, then repetition.
const entry =
  'Begin at kitchen-table scale: ' +
  'pay one bill, make one honest call, sleep early tonight' +
  ' — repeat until the ground holds.';

const characterCount = Array.from(entry).length;
if (characterCount === 0) throw new Error('Entry must not be empty.');
if (/[\r\n]/u.test(entry)) throw new Error('Entry must be a single line.');
if (characterCount > 120) throw new Error('Entry must be at most 120 characters.');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
