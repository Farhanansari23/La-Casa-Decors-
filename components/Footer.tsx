import Link from "next/link";
import { brand, contact, nav } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-moss text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl">La Casa</p>
          <p className="mt-4 max-w-xs text-paper/70">{brand.tagline}.</p>
          <p className="mt-6">
            <a className="underline decoration-brass underline-offset-4" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </p>
          <p className="mt-1">
            <a
              className="underline decoration-brass underline-offset-4"
              href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
            >
              WhatsApp {contact.whatsappDisplay}
            </a>
          </p>
        </div>

        {contact.showrooms.map((s) => (
          <div key={s.city}>
            <h2 className="font-display text-2xl">{s.city}</h2>
            <p className="mt-3 text-paper/80">{s.address}</p>
            <ul className="mt-3 space-y-1 text-paper/80">
              {s.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="inline-block py-1.5 hover:text-paper">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="font-display text-2xl">Opening hours</h2>
          <dl className="mt-3 space-y-2 text-paper/80">
            {contact.hours.map((h) => (
              <div key={h.days}>
                <dt>{h.days}</dt>
                <dd className="text-paper">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-paper/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 La Casa Decors. Made in Nepal.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1.5 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={contact.instagram.url} className="inline-block py-1.5 hover:text-paper">
                Instagram
              </a>
            </li>
            <li>
              <a href={contact.facebook.url} className="inline-block py-1.5 hover:text-paper">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
