import type { Metadata } from "next";
import { CheckoutView } from "@/components/Cart";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8">
      <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] text-moss">Checkout</h1>
      <CheckoutView />
    </div>
  );
}
