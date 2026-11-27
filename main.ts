// Deal Lantern — a Black Friday tech deal finder (black-friday-deal-finder-01).
// Node 22, standard library only. The site is plain static files under app/
// (ES modules, CSS, no build step, no network loads); main.ts hands it in by
// copying app/ and screenshots/ from beside this file to /output and writing
// /output/dossier.json with the vendored make.fun library. Leave
// vendor/makefun-frontend.ts untouched: the scorer requires dossier.json to be
// byte for byte what its own copy of the library writes.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail fast with a plain message when the entry is incomplete, instead of
// letting the dossier builder report a missing piece halfway through.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('Deal Lantern: app/index.html is missing — the site cannot be handed in without it.');
}
if (!existsSync(join(here, 'screenshots'))) {
  throw new Error('Deal Lantern: screenshots/ is missing — the entry needs 3 or 4 screenshots.');
}

mkdirSync(out, { recursive: true });
// Clear any stale copies from an earlier local run, so a screenshot or file
// removed from the repository cannot linger in /output unnoticed.
for (const name of ['app', 'screenshots']) {
  const target = join(out, name);
  if (existsSync(target)) rmSync(target, { recursive: true, force: true });
}
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (from the kit's gate): text_max_bytes shapes the
// dossier text; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files, counted beside /output's own 1000-entry cap).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// A short hand-in summary on stdout, so a local run shows at a glance what
// was written (the grader ignores stdout).
const appFiles = readdirSync(join(out, 'app'));
const shotFiles = readdirSync(join(out, 'screenshots'));
console.log(
  `Deal Lantern handed in: ${appFiles.length} files in app/, ${shotFiles.length} screenshots, ` +
  `dossier.json ${statSync(join(out, 'dossier.json')).size} bytes.`,
);
