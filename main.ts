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
if (manifest.posts.length > 4) {
  throw new Error("at most 4 posts may be listed");
}
const linkPattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;
for (const link of manifest.posts) {
  if (typeof link !== "string" || !linkPattern.test(link)) {
    throw new Error(`post entry must be an X status URL string: ${link}`);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(manifestPath, join(outDir, "POSTS.json"));
console.log(`published ${manifest.posts.length} post link(s)`);
