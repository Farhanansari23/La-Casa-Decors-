import Image from "next/image";
import Link from "next/link";
import { priceLabel, type Product } from "@/data/products";
import { productImages } from "@/lib/media";

export function ProductImage({
  product,
  src,
  sizes,
  preload,
}: {
  product: Product;
  src?: string;
  sizes: string;
  preload?: boolean;
}) {
  const image = src ?? productImages(product.slug)[0];
  if (!image) {
    return (
      <div className="flex h-full w-full items-end bg-stone-deep p-5">
        <p className="text-sm text-ink/60">New photos of the {product.name} are on the way. See it in the showroom.</p>
      </div>
    );
  }
  return (
    <Image
      src={image}
      alt={product.name}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
    />
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="press group block">
      <div className="arch-sm relative aspect-[4/5] overflow-hidden bg-stone transition-colors duration-500 ease-soft group-hover:bg-stone-deep">
        <ProductImage product={product} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-[1.05rem] font-medium leading-snug">{product.name}</h3>
        {product.was && <span className="shrink-0 text-sm text-sisau">Sale</span>}
      </div>
      <p className="text-ink/65">
        {priceLabel(product)}
        {product.was && (
          <span className="ml-2 text-sm line-through">Rs {product.was.toLocaleString("en-IN")}</span>
        )}
      </p>
    </Link>
  );
}
