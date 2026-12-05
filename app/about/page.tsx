import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/data/site";
import { showroomPhotos } from "@/lib/media";

export const metadata: Metadata = {
  title: "About us",
  description: brand.description,
};

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">We are La Casa</h1>
          <p className="mt-6 max-w-xl text-lg text-ink/80">
            La Casa Decors is a Nepali furniture, decor and interior design studio. We build sofas, beds and tables in our own workshop and design whole homes, clinics and restaurants.
          </p>
          <p className="mt-4 max-w-xl text-ink/75">
            Our aim is simple: {brand.vision.charAt(0).toLowerCase() + brand.vision.slice(1)}
          </p>
        </div>
        {showroomPhotos[0] && (
          <div className="arch relative aspect-[3/4] overflow-hidden bg-stone lg:max-w-md lg:justify-self-end">
            <Image
              src={showroomPhotos[0]}
              alt="Sofas on display in the La Casa showroom"
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="object-cover"
            />
          </div>
        )}
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-moss">Why people choose us</h2>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {brand.strengths.map((s) => (
            <div key={s.title} className="border-t border-ink/15 pt-4">
              <dt className="font-medium">{s.title}</dt>
              <dd className="mt-1 text-ink/70">{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] text-moss">Inside the showroom</h2>
          <Link href="/contact" className="font-medium text-moss underline decoration-brass decoration-2 underline-offset-8">
            Opening hours and directions
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {showroomPhotos.slice(1).map((src, i) => (
            <Reveal as="li" key={src} delay={(i % 4) * 0.06} className={i % 2 ? "md:mt-12" : ""}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-stone">
                <Image src={src} alt="Furniture on display in the La Casa showroom" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  );
}
