// Hearth Ledger — the hand-in program for the household budget site.
// Node 22, standard library only. It takes the site in app/ and the
// screenshots in screenshots/ from beside this file, copies them to the
// output directory, and writes dossier.json there with the vendored
// make.fun library, so the judge reads exactly what the site is.
//
// The grader runs this program twice in a fresh container with no network,
// /output as the writable directory and the repository read-only. Outside
// the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outputDir, "app"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), { recursive: true });
}

// The caps match the gate's own limits, so a build that passes here is one
// the scorer accepts: at most 4 screenshots of 256 KiB each, at most 993
// files and 16 MiB under app/, and the dossier text capped at 160 KiB.
writeFileSync(
  join(outputDir, "dossier.json"),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
