// RumahTeratur hand-in (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser
// opens at app/index.html, with no build step and no network request.
// This program hands it in: it copies app/ and screenshots/ into the
// output directory and writes dossier.json there with the vendored
// make.fun library, which is the summary the judge reads.
//
// The output directory itself is never removed. In the grader it is a
// mount point whose parent is read-only, so deleting it would fail the
// run. Only the files inside it are cleared, one by one, and then the
// fresh site is copied in. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Make sure the output directory exists, then empty its contents only.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Dossier caps from the scorer: at most 4 screenshots of 256 KiB each,
// at most 993 app files / 16 MiB, text capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
