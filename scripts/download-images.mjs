// Downloads every image in data/image-manifest.csv into public/media/<folder>/<filename>.
// Skips the gallery (duplicates of project and product photos) and photos whose
// file names match marketplace listings (Amazon, Etsy, Pinterest and retailer images),
// which are probably not La Casa's own and should not be republished.
// Usage: node scripts/download-images.mjs
import { readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const manifestPath = path.join(root, "data/image-manifest.csv");
const outDir = path.join(root, "public/media");

export const MARKETPLACE_PATTERN =
  /_AC_|\._S[LXY]\d|il_794xN|IHOME|Round-Marble|FrameEndTable|HMBX|[0-9a-f]{32}/;

const rows = (await readFile(manifestPath, "utf8"))
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [folder, filename, url] = line.split(",");
    return { folder, filename, url };
  });

// The 104 MB showroom film is skipped too: the hero uses a short compressed cut
// (see build-media-index.mjs).
const todo = rows.filter(
  (r) => r.folder !== "gallery" && !r.url.endsWith(".mp4") && !MARKETPLACE_PATTERN.test(r.url),
);
console.log(`${rows.length} rows, downloading ${todo.length}, skipping ${rows.length - todo.length}`);

const failed = [];
let done = 0;

async function exists(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function download({ folder, filename, url }) {
  const dest = path.join(outDir, folder, filename);
  if (await exists(dest)) return;
  await mkdir(path.dirname(dest), { recursive: true });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      return;
    } catch (err) {
      if (attempt === 3) failed.push({ url, error: String(err) });
    }
  }
}

const queue = [...todo];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) {
      await download(queue.shift());
      done++;
      if (done % 25 === 0) console.log(`${done}/${todo.length}`);
    }
  }),
);

console.log(`Finished: ${todo.length - failed.length} ok, ${failed.length} failed`);
for (const f of failed) console.log("FAILED", f.url, f.error);
