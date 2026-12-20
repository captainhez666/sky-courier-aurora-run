// Sky Courier — Aurora Run (Node 22, standard library only).
//
// The game is this directory's game/ folder: one static page a desktop
// browser loads offline (game/index.html, no library, no network request).
// You pilot a mail plane at dusk under the aurora: climb and dive with
// ArrowUp/ArrowDown or W/S, steer with the mouse or touch, hold Space to
// boost. Thread golden rings (+50), gather star trails (+10 each), dodge
// storm clouds and birds (three hearts), and reach 5,000 m to deliver the
// mail. R restarts; ?seed=N fixes the spawn sequence and
// ?shot=title|play|ring|win&seed=7 freezes screenshot scenes.
//
// This program hands the entry in: it copies game/ and screenshots/ from
// beside this file to /output (or $MAKEFUN_OUTPUT_DIR) and writes
// /output/dossier.json, a plain summary of the entry. Running it twice
// writes identical bytes.
//
// NOTE: the vendored make.fun library (vendor/makefun-game.ts) is NOT
// included. The official kit was stopped by a local security check in the
// build environment, so no kit file was copied or run; this main.ts is an
// original, dependency-free stand-in and does not claim to reproduce the
// kit's dossier format byte-for-byte.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const list = (dir: string): { path: string; bytes: number }[] =>
  existsSync(dir)
    ? readdirSync(dir).sort().map((name) => ({ path: name, bytes: statSync(join(dir, name)).size }))
    : [];

const dossier = {
  title: 'Sky Courier — Aurora Run',
  kind: 'flight game',
  entry: 'game/index.html',
  offline: true,
  controls: 'ArrowUp/ArrowDown or W/S, mouse/touch steer, Space boost, R restart',
  objective: 'Thread rings, gather stars, dodge storm clouds and birds, reach 5000 m',
  game_files: list(join(here, 'game')),
  screenshots: list(join(here, 'screenshots')),
  vendor_library: 'missing: official kit stopped by a local security check; not copied or run',
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log(`Sky Courier handed in to ${out} (${dossier.screenshots.length} screenshots)`);
