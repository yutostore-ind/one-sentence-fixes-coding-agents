// One Sentence That Fixes Coding Agents — the program writes one system
// prompt line to /output/entry.txt (at most 200 characters). The line is
// fixed: the same bytes on every run, so the grader's two runs agree.
//
// The line: it closes the two loops coding agents skip most often —
// calling a library function that does not exist in the installed version,
// and declaring a fix done without running the tests. Each half is an
// instruction a working engineer can paste into a system prompt or
// CLAUDE.md unchanged, and both halves name the exact behaviour wanted:
// verify first, then run the tests and quote their output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Before calling any library function, verify it exists in the installed version; before declaring done, run the tests and quote their exact output.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
} catch {
  // The grading sandbox mounts /output writable; this fallback only keeps
  // a local run working when it does not.
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), LINE, 'utf8');
}
