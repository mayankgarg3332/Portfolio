/**
 * Fetches Stitch screen HTML + screenshot (requires STITCH_API_KEY).
 * Uses curl-friendly signed URLs from the Stitch API.
 *
 * Env:
 *   STITCH_API_KEY   — required
 *   STITCH_PROJECT_ID — default: 1469823430934016016
 *   STITCH_SCREEN_ID  — default: Minimal Architect Home screen
 *   STITCH_OUT_DIR    — default: public/stitch/minimal-architect
 *
 * Usage (PowerShell):
 *   $env:STITCH_API_KEY="..."; node scripts/fetch-stitch-screen.mjs
 */
import { stitch } from "@google/stitch-sdk";
import { writeFile, mkdir } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const PROJECT_ID =
  process.env.STITCH_PROJECT_ID || "1469823430934016016";
const SCREEN_ID =
  process.env.STITCH_SCREEN_ID || "3c04fca1c7b74119bfe6cf30086aabe1";
const OUT_SUBDIR =
  process.env.STITCH_OUT_DIR || join("public", "stitch", "minimal-architect");

async function main() {
  if (!process.env.STITCH_API_KEY) {
    console.error("Set STITCH_API_KEY in the environment.");
    process.exit(1);
  }

  const project = stitch.project(PROJECT_ID);
  const screen = await project.getScreen(SCREEN_ID);
  const htmlUrl = await screen.getHtml();
  const imageUrl = await screen.getImage();

  console.log("htmlUrl:", htmlUrl);
  console.log("imageUrl:", imageUrl);
  console.log("");
  console.log("Manual curl (if needed):");
  console.log(`  curl -L -o screen.html "${htmlUrl}"`);
  console.log(`  curl -L -o screen.png "${imageUrl}"`);

  const outDir = join(root, OUT_SUBDIR);
  await mkdir(outDir, { recursive: true });

  const htmlRes = await fetch(htmlUrl);
  if (!htmlRes.ok) throw new Error(`HTML fetch ${htmlRes.status}`);
  const html = await htmlRes.text();
  await writeFile(join(outDir, "screen.html"), html, "utf8");

  const imgRes = await fetch(imageUrl);
  if (!imgRes.ok) throw new Error(`Image fetch ${imgRes.status}`);
  const buf = Buffer.from(await imgRes.arrayBuffer());
  await writeFile(join(outDir, "screen.png"), buf);

  console.log("");
  console.log("Wrote", join(outDir, "screen.html"), "and screen.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
