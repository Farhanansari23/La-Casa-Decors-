import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { ShopGrid } from "@/components/ShopGrid";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop furniture",
  description: "Sofas, couches, tufted beds, mattresses, wardrobes and epoxy tables, made to order in Nepal.",
};

export default function ShopPage() {
  const cards = Object.fromEntries(products.map((p) => [p.slug, <ProductCard key={p.slug} product={p} />]));

  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">Furniture</h1>
      <p className="mt-4 mb-10 max-w-xl text-ink/70">
        Every sofa, couch and bed is made to order in our workshop. Most can be built in another size, fabric or colour in 7 to 10 days.
      </p>
      <ShopGrid products={products} cards={cards} />
    </div>
  );
}
