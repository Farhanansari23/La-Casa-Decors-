import media from "@/data/media.json";

type MediaIndex = {
  products: Record<string, string[]>;
  projects: Record<string, { src: string; caption: string }[]>;
  showroom: string[];
  video: string | null;
  logo: { light?: string; dark?: string };
};

const index = media as MediaIndex;

/** Photos of a product, own photos only. Empty when the site only had marketplace images. */
export function productImages(slug: string) {
  return index.products[slug] ?? [];
}

export function projectImages(folder: string) {
  return index.projects[folder] ?? [];
}

/**
 * The best lead image for a project. The first file is often a title card or a
 * bathroom, so a living or dining room is preferred, then any other room.
 */
export function projectCover(folder: string) {
  const images = projectImages(folder);
  return (
    images.find((img) => /living/i.test(img.caption)) ??
    images.find((img) => /dining|view|reception|overview|front/i.test(img.caption)) ??
    images[0]
  );
}

export const showroomPhotos = index.showroom;
export const showroomVideo = index.video;
export const logos = index.logo;
