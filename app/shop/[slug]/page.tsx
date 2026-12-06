import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { getProduct, priceLabel, products, typePlural } from "@/data/products";
import { contact } from "@/data/site";
import { productImages } from "@/lib/media";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: product.name, description: product.summary };
}

// The slug is read inside Suspense so every product link shares one prefetched
// shell (Partial Prefetching); the skeleton mirrors the final layout.
export default function ProductPage(props: PageProps<"/shop/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={props.params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-8" aria-busy="true">
      <div className="h-6 w-56 rounded bg-stone" />
      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="arch aspect-[4/5] bg-stone" />
        <div className="space-y-5 lg:pt-10">
          <div className="h-16 w-4/5 rounded bg-stone" />
          <div className="h-8 w-40 rounded bg-stone" />
          <div className="h-20 w-full rounded bg-stone" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const specs = [
    ["Seats", product.seats],
    ["Size", product.dimensions],
    ["Materials", product.materials],
    ["Options", product.options],
    ["Delivery", product.leadTime],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const related = products.filter((p) => p.type === product.type && p.slug !== product.slug).slice(0, 4);
  const message = encodeURIComponent(`Hello La Casa, I would like to ask about the ${product.name}.`);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-8">
      <nav aria-label="Breadcrumb" className="text-ink/65">
        <Link href="/shop" className="hover:text-moss">
          Furniture
        </Link>{" "}
        / {product.room} / {typePlural[product.type]}
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ProductGallery images={productImages(product.slug)} name={product.name} />

        <div className="lg:pt-10">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] text-moss">{product.name}</h1>
          <p className="mt-4 text-2xl">
            {priceLabel(product)}
            {product.was && (
              <span className="ml-3 text-lg text-ink/65 line-through">Rs {product.was.toLocaleString("en-IN")}</span>
            )}
          </p>
          {product.priceFrom !== product.priceTo && (
            <p className="mt-1 text-ink/65">The price depends on the size or number of seats you choose.</p>
          )}
          <p className="mt-6 max-w-lg text-lg text-ink/80">{product.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <AddToCart slug={product.slug} />
          </div>
          <p className="mt-4 text-ink/65">
            Questions first?{" "}
            <a
              href={`https://wa.me/${contact.whatsapp.replace("+", "")}?text=${message}`}
              className="underline decoration-brass underline-offset-4 hover:text-moss"
            >
              Ask on WhatsApp
            </a>{" "}
            or{" "}
            <Link href="/contact" className="underline decoration-brass underline-offset-4 hover:text-moss">
              visit a showroom
            </Link>
            .
          </p>

          {specs.length > 0 && (
            <dl className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              {specs.map(([label, value]) => (
                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-ink/65">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-4xl text-moss">More {typePlural[product.type].toLowerCase()}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
