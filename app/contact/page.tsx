import type { Metadata } from "next";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Visit us",
  description: "La Casa Decors showrooms in Tinkune, Kathmandu and Malepatan, Pokhara. Opening hours, phone numbers and directions.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">Visit a showroom</h1>
      <p className="mt-4 max-w-xl text-lg text-ink/75">
        Both showrooms have the full range of sofas and beds to try, with fabric samples for anything made to order.
      </p>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {contact.showrooms.map((s) => (
          <section key={s.city} className="arch-sm flex flex-col bg-stone px-8 pt-24 pb-10">
            <h2 className="font-display text-5xl text-moss">{s.city}</h2>
            <p className="mt-4 text-lg">{s.address}</p>
            <ul className="mt-4 space-y-1">
              {s.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="underline decoration-brass underline-offset-4">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={s.map}
              className="press mt-8 self-start rounded-full bg-moss px-6 py-3 font-medium text-paper hover:bg-moss-soft"
            >
              Get directions to {s.city}
            </a>
          </section>
        ))}
      </div>

      <div className="mt-20 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-3">
        <div>
          <h2 className="font-display text-3xl text-moss">Opening hours</h2>
          <dl className="mt-4 space-y-3">
            {contact.hours.map((h) => (
              <div key={h.days}>
                <dt className="text-ink/65">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="font-display text-3xl text-moss">Message us</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={`https://wa.me/${contact.whatsapp.replace("+", "")}`} className="underline decoration-brass underline-offset-4">
                WhatsApp {contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="underline decoration-brass underline-offset-4">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl text-moss">Follow our work</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={contact.instagram.url} className="underline decoration-brass underline-offset-4">
                Instagram {contact.instagram.handle}
              </a>
            </li>
            <li>
              <a href={contact.facebook.url} className="underline decoration-brass underline-offset-4">
                Facebook {contact.facebook.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
