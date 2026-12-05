import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/site";
import { projectCover, projectImages } from "@/lib/media";

export const metadata: Metadata = {
  title: "Projects",
  description: "Homes, a skin clinic, a fine-dining restaurant and house exteriors designed by La Casa Decors.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">Projects</h1>
      <p className="mt-4 max-w-xl text-ink/70">
        Interiors and exteriors we have designed and furnished, from family homes in Lalitpur and Kathmandu to a clinic and a restaurant.
      </p>

      <ul className="mt-16 space-y-24">
        {projects.map((project, i) => {
          const images = projectImages(project.folder);
          const cover = projectCover(project.folder);
          return (
            <Reveal as="li" key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className={`press group grid items-end gap-8 lg:grid-cols-[1.6fr_1fr] ${i % 2 ? "lg:[&>*:first-child]:order-2 lg:grid-cols-[1fr_1.6fr]" : ""}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-stone">
                  {cover && (
                    <Image
                      src={cover.src}
                      alt={`${project.name}: ${cover.caption}`}
                      fill
                      preload={i === 0}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div>
                  <p className="text-ink/60">{project.kinds.join(", ")}</p>
                  <h2 className="font-display mt-2 text-4xl text-moss sm:text-5xl">{project.name}</h2>
                  <p className="mt-3 text-ink/75">{project.story}</p>
                  <p className="mt-4 text-ink/60">
                    {images.length} photos{project.location && `, ${project.location}`}
                  </p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
