import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { products } from "@/data/products";
import { brand, clients, contact, process, projects, reviews } from "@/data/site";
import { productImages, projectCover, showroomPhotos, showroomVideo } from "@/lib/media";

export default function Home() {
  const featured = products.filter((p) => p.featured);
  const living = products.filter((p) => p.room === "Living Room");
  const bedroom = products.filter((p) => p.room === "Bedroom");

  return (
    <>
      <HeroVideo video={showroomVideo} poster={showroomPhotos[0]} />

      {/* What La Casa is */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:py-32">
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] text-moss">
            Sofas, beds and whole interiors, built in Kathmandu by people who measure first.
          </h2>
        </Reveal>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {brand.strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="border-t border-ink/15 pt-4">
              <dt className="font-medium">{s.title}</dt>
              <dd className="mt-1 text-ink/70">{s.text}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Rooms */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-2">
        <RoomPanel
          title="Living room"
          detail={`${living.length} sofas, couches, chairs and tables`}
          image={productImages("crescent-curve-sofa")[0]}
          alt="Crescent Curve Sofa"
        />
        <RoomPanel
          title="Bedroom"
          detail={`${bedroom.length} beds, mattresses, wardrobes and more`}
          image={productImages("luna-tufted-bed")[0]}
          alt="Luna Tufted Bed"
        />
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-moss">Chosen by our customers</h2>
          <Link href="/shop" className="font-medium text-moss underline decoration-brass decoration-2 underline-offset-8">
            See all {products.length} pieces
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.06}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <section className="bg-stone py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display max-w-2xl text-[clamp(2rem,4vw,3.5rem)] text-moss">
              Homes, a clinic and a restaurant we designed
            </h2>
            <Link href="/projects" className="font-medium text-moss underline decoration-brass decoration-2 underline-offset-8">
              All projects
            </Link>
          </div>
          <ul className="mt-12 grid gap-x-5 gap-y-12 md:grid-cols-6">
            {projects.slice(0, 4).map((project, i) => {
              const cover = projectCover(project.folder);
              const wide = i === 0 || i === 3;
              return (
                <Reveal as="li" key={project.slug} delay={(i % 2) * 0.08} className={wide ? "md:col-span-4" : "md:col-span-2"}>
                  <Link href={`/projects/${project.slug}`} className="press group block">
                    <div className={`relative overflow-hidden rounded-xl bg-stone-deep ${wide ? "aspect-[16/10]" : "aspect-[4/5] md:aspect-auto md:h-full md:min-h-[20rem]"}`}>
                      {cover && (
                        <Image
                          src={cover.src}
                          alt={`${project.name}: ${cover.caption}`}
                          fill
                          sizes={wide ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                          className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
                        />
                      )}
                    </div>
                    <h3 className="font-display mt-4 text-2xl">{project.name}</h3>
                    <p className="text-ink/65">
                      {project.scope}
                      {project.location && `, ${project.location}`}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <ProcessSteps steps={process} />

      {/* Reviews and clients */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-moss">What customers tell us</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal as="li" key={r.name} delay={i * 0.08}>
              <figure>
                <blockquote className="text-lg leading-relaxed">{r.text}</blockquote>
                <figcaption className="mt-3 text-ink/65">{r.name}, on Google</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <h2 className="mt-24 text-lg font-medium">Hotels, hospitals and schools we have furnished</h2>
        <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4 lg:grid-cols-8">
          {clients.map((c) => (
            <li key={c.name} className="relative h-14">
              <Image
                src={`/media/clients/${c.file}`}
                alt={c.name}
                fill
                sizes="140px"
                className="object-contain opacity-70 mix-blend-multiply grayscale transition duration-500 ease-soft hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Visit */}
      <section className="bg-sisau text-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)]">Sit on it before you buy it</h2>
            <p className="mt-6 max-w-md text-paper/80">
              Try the sofas, feel the fabrics and talk to the people who make them, in Kathmandu or Pokhara.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {contact.showrooms.map((s) => (
                <div key={s.city}>
                  <h3 className="font-display text-2xl">{s.city}</h3>
                  <p className="mt-2 text-paper/80">{s.address}</p>
                  <a href={s.map} className="mt-3 inline-block underline decoration-brass underline-offset-4">
                    Get directions
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {showroomPhotos.slice(1, 4).map((src, i) => (
              <Reveal key={src} delay={i * 0.1} className={i === 1 ? "translate-y-8" : ""}>
                <div className="arch-sm relative aspect-[3/4] overflow-hidden">
                  <Image src={src} alt="Inside the La Casa showroom" fill sizes="(max-width: 1024px) 33vw, 16vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function RoomPanel({ title, detail, image, alt }: { title: string; detail: string; image?: string; alt: string }) {
  return (
    // The photo sits in the flow under the text, never over it: on a narrow phone the text
    // wraps taller, and the photo takes a fixed height below instead of overlapping.
    <Link href="/shop" className="press group flex flex-col overflow-hidden rounded-xl bg-stone p-6 sm:p-8 md:aspect-[5/4]">
      <div>
        <h2 className="font-display text-4xl text-moss sm:text-5xl">{title}</h2>
        <p className="mt-2 text-ink/65">{detail}</p>
      </div>
      {image && (
        <div className="relative mt-6 h-56 sm:h-72 md:mt-4 md:h-auto md:min-h-0 md:flex-1">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 768px) 90vw, 45vw"
            className="object-contain object-bottom mix-blend-multiply transition-transform duration-700 ease-soft group-hover:scale-[1.04]"
          />
        </div>
      )}
    </Link>
  );
}
