// boost-x-daily-20261217-2000 entry: publish the POSTS.json manifest.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const here = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const manifestPath = join(here, "POSTS.json");
const raw = readFileSync(manifestPath, "utf8");
const manifest = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(manifest.posts)) {
  throw new Error("POSTS.json must hold a posts array");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(manifestPath, join(outDir, "POSTS.json"));
console.log(`published ${manifest.posts.length} post link(s)`);
