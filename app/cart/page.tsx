import type { Metadata } from "next";
import { CartView } from "@/components/Cart";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">Your cart</h1>
      <CartView />
    </div>
  );
}
