// THE WORLD TODAY — Saturday, 5 December 2026.
// Copies the bundled front-page image to the output directory.
// Deterministic: the same bytes are written on every run.
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

// Clear only the contents of the output directory, never the directory itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

if (!existsSync(sourceImage)) {
  throw new Error(`bundled image missing: ${sourceImage}`);
}

const destination = join(outputDir, "entry.png");
copyFileSync(sourceImage, destination);
console.log(`wrote ${destination}`);
