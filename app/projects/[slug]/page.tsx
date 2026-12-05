import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/site";
import { Suspense } from "react";
import { projectCover, projectImages } from "@/lib/media";

/** All of a project's photos, with the cover first. */
function orderedImages(folder: string) {
  const cover = projectCover(folder);
  const all = projectImages(folder);
  return cover ? [cover, ...all.filter((img) => img.src !== cover.src)] : all;
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.story };
}

// The slug is read inside Suspense so project links share one prefetched shell.
export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetail params={props.params} />
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <div className="pb-24" aria-busy="true">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <div className="h-6 w-48 rounded bg-stone" />
        <div className="mt-8 h-32 w-3/4 rounded bg-stone" />
      </div>
      <div className="mx-auto mt-12 max-w-[96rem] px-3 sm:px-5">
        <div className="aspect-[16/9] rounded-xl bg-stone" />
      </div>
    </div>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const [cover, ...rest] = orderedImages(project.folder);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pb-24">
      <header className="mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-ink/60">
          <Link href="/projects" className="hover:text-moss">
            Projects
          </Link>{" "}
          / {project.kinds.join(", ")}
        </nav>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] text-moss">{project.name}</h1>
          <div>
            <p className="text-lg text-ink/80">{project.story}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/15 pt-4">
              <div>
                <dt className="text-ink/60">Scope</dt>
                <dd>{project.scope}</dd>
              </div>
              {project.location && (
                <div>
                  <dt className="text-ink/60">Location</dt>
                  <dd>{project.location}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </header>

      {cover && (
        <div className="mx-auto mt-12 max-w-[96rem] px-3 sm:px-5">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-stone">
            <Image src={cover.src} alt={cover.caption} fill preload sizes="100vw" className="object-cover" />
          </div>
        </div>
      )}

      <ul className="mx-auto mt-5 max-w-[96rem] columns-1 gap-5 px-3 sm:columns-2 sm:px-5 lg:columns-3">
        {rest.map((img) => (
          <Reveal as="li" key={img.src} className="mb-5 break-inside-avoid">
            <figure>
              <Image
                src={img.src}
                alt={`${project.name}: ${img.caption}`}
                width={1200}
                height={800}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full rounded-lg bg-stone"
              />
              <figcaption className="mt-2 text-sm text-ink/60">{img.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <div className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <Link href={`/projects/${next.slug}`} className="press group block border-t border-ink/15 pt-8">
          <span className="text-ink/60">Next project</span>
          <span className="font-display mt-2 block text-5xl text-moss transition-colors duration-300 ease-soft group-hover:text-sisau">{next.name}</span>
        </Link>
      </div>
    </article>
  );
}
