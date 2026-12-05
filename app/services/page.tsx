import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ProcessSteps } from "@/components/ProcessSteps";
import { contact, getProject, process, services } from "@/data/site";

export const metadata: Metadata = {
  title: "Interior design",
  description: "Interior, modern, commercial and exterior design by La Casa Decors, from site visit to installation.",
};

export default function ServicesPage() {
  const message = encodeURIComponent("Hello La Casa, I would like a quote for an interior design project.");

  return (
    <>
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
        <h1 className="font-display max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] text-moss">
          Rooms planned around how you live in them
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink/75">
          We plan layout, materials and lighting together, choose pieces that last, and show you drawings and samples before anything is ordered.
        </p>

        <ul className="mt-16 grid gap-x-5 gap-y-14 md:grid-cols-2">
          {services.map((s, i) => {
            const example = getProject(s.example);
            return (
              <Reveal as="li" key={s.name} delay={(i % 2) * 0.08} className={i % 2 ? "md:mt-24" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone">
                  <Image src={s.image} alt={s.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <h2 className="font-display mt-5 text-4xl text-moss">{s.name}</h2>
                <p className="mt-2 max-w-md text-ink/75">{s.text}</p>
                {example && (
                  <Link
                    href={`/projects/${example.slug}`}
                    className="mt-3 inline-block font-medium text-moss underline decoration-brass decoration-2 underline-offset-8"
                  >
                    See {example.name}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </ul>
      </div>

      <ProcessSteps steps={process} />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <h2 className="font-display max-w-3xl text-[clamp(2rem,4vw,3.5rem)] text-moss">
          Tell us about your space and we will arrange a site visit
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${contact.whatsapp.replace("+", "")}?text=${message}`}
            className="press rounded-full bg-moss px-6 py-3 font-medium text-paper hover:bg-moss-soft"
          >
            Ask for a quote on WhatsApp
          </a>
          <a
            href={`mailto:${contact.email}?subject=Interior%20design%20quote`}
            className="press rounded-full border border-moss px-6 py-3 font-medium text-moss hover:bg-stone"
          >
            Email {contact.email}
          </a>
        </div>
      </section>
    </>
  );
}
