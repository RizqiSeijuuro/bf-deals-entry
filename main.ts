// main.ts — Verity Deals' entrypoint for make.fun's bounty scorer.
//
// Node 22, standard library only, no build step: `node main.ts` (or `node --experimental-strip-types main.ts` on a
// Node that needs the flag for erasable-TypeScript syntax). It copies this repo's app/ and screenshots/ verbatim
// into $MAKEFUN_OUTPUT_DIR (or /output when unset), then calls vendor/makefun-frontend.ts's buildDossier over that
// output directory and writes the resulting dossier.json there — the same two steps the starter kit describes, but
// written from scratch for this entry rather than left as a stub.
//
// Caps passed to buildDossier mirror the bounty's own gate (see vendor/makefun-frontend.ts's header comment);
// app_max_files/app_max_bytes here are intentionally the kit's defaults, not loosened.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
// Falls back to /output to match the starter kit's documented default when the scorer runs this without the env var set.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Copies a directory from this repo into the output dir, creating an empty destination if the source is absent
 *  (screenshots/ is allowed to not exist yet — the scorer's own buildDossier call is what will ultimately require
 *  it to hold real captures). */
function copyIntoOutput(name) {
  const src = join(here, name);
  const dest = join(outputDir, name);
  mkdirSync(dest, { recursive: true });
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyIntoOutput('app');
copyIntoOutput('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 3, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`Verity Deals: wrote ${join(outputDir, 'dossier.json')} (${dossier.length} bytes) from ${outputDir}/app and ${outputDir}/screenshots.`);
