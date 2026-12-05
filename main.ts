// The Excuse You Blurt Out After Deleting Prod — entry program.
// Writes the one-line excuse to /output/entry.txt exactly as judged:
// at most 140 characters, one line, no trailing newline. The program
// re-reads its own output and fails loudly if the gate shape breaks.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse: blurted backup claim, screenshot evidence, Gary under the cursor.
const TEXT = "Don't panic, I have a backup: a screenshot of the users table, 11 rows, and my cursor is covering Gary.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const path = join(outDir, 'entry.txt');
writeFileSync(path, TEXT, 'utf8');

const back = readFileSync(path, 'utf8');
const chars = [...back].length;
if (back !== TEXT) throw new Error('entry.txt changed on write');
if (chars < 1 || chars > 140) throw new Error(`entry is ${chars} characters, gate wants 1..140`);
if (back.includes('\n') || back.includes('\r')) throw new Error('entry must be one line');
if (back.trim() !== back || back.trim() === '') throw new Error('entry has stray whitespace');
console.log(`entry.txt written: ${chars} characters`);
