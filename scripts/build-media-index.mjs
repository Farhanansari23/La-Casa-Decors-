// Builds data/media.json from the files that download-images.mjs saved in public/media.
// Run after downloading: node scripts/build-media-index.mjs
import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const rows = (await readFile(path.join(root, "data/image-manifest.csv"), "utf8"))
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [folder, filename] = line.split(",");
    return { folder, filename };
  });

async function exists(rel) {
  try {
    return (await stat(path.join(root, "public", rel))).size > 0;
  } catch {
    return false;
  }
}

// The current site shows each Runway bed with the other series' photo. Swap them back.
const SWAP = {
  "products/runway-tufted-bed-series-1": "products/runway-tufted-bed-series-2",
  "products/runway-tufted-bed-series-2": "products/runway-tufted-bed-series-1",
};

function caption(filename) {
  return filename
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/^[a-z0-9]+-p\d+(-\d+)?-/, "")
    .replace(/^ext3d-p\d+-|^exterior-b-|^dear-skin-/, "")
    .replace(/-\d+$/, "")
    .replace(/dinning/g, "dining")
    .replace(/veiws/g, "views")
    .replace(/walking-closet/g, "walk-in closet")
    .replace(/son-s/g, "son's")
    .replace(/-/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
}

const index = { products: {}, projects: {}, showroom: [], video: null, logo: {} };

for (const { folder, filename } of rows) {
  const rel = `/media/${folder}/${filename}`;
  if (!(await exists(rel))) continue;
  const [top, sub] = folder.split("/");
  if (top === "products") {
    const target = (SWAP[folder] ?? folder).split("/")[1];
    (index.products[target] ??= []).push(rel);
  } else if (top === "projects") {
    (index.projects[sub] ??= []).push({ src: rel, caption: caption(filename) });
  } else if (folder === "brand/showroom") {
    index.showroom.push(rel);
  } else if (folder === "brand" && filename.endsWith(".mp4")) {
    index.video = rel;
  } else if (folder === "brand" && filename.includes("logo")) {
    index.logo[filename.includes("light") ? "light" : "dark"] = rel;
  }
}

// The original showroom film is 104 MB. A 12-second 540p cut made with macOS avconvert
// is used for the hero when present:
//   avconvert -s lacasashowroom-1.mp4 -p Preset960x540 --duration 12 -o public/media/brand/showroom-hero.mp4
if (await exists("/media/brand/showroom-hero.mp4")) index.video = "/media/brand/showroom-hero.mp4";

await writeFile(path.join(root, "data/media.json"), JSON.stringify(index, null, 2) + "\n");
const productCount = Object.keys(index.products).length;
const projectImages = Object.values(index.projects).reduce((n, list) => n + list.length, 0);
console.log(`Indexed ${productCount} products with photos, ${projectImages} project images, ${index.showroom.length} showroom photos, video: ${Boolean(index.video)}`);
