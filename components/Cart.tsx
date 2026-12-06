"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatNpr, type Product } from "@/data/products";
import { contact } from "@/data/site";
import { cartTotals, clearCart, setQty, useCart, type CartLine } from "@/lib/cart";
import { productImages } from "@/lib/media";
import { fade, settle } from "@/lib/motion";
import { GlassButton } from "@/components/liquid-glass";

// The server has no cart, so render a skeleton until the browser's copy is read
// instead of flashing "your cart is empty".
const useHydrated = () => useSyncExternalStore(() => () => {}, () => true, () => false);

const provinces = ["Koshi", "Madhesh", "Bagmati", "Gandaki", "Lumbini", "Karnali", "Sudurpashchim"];

const field =
  "w-full rounded-xl border border-ink/20 bg-paper px-4 py-3 text-base transition-colors duration-200 ease-soft hover:border-ink/35 focus:border-moss focus:outline-none focus-visible:outline-2 focus-visible:outline-brass";

function totalLabel(from: number, to: number) {
  return from === to ? formatNpr(from) : `${formatNpr(from)} to ${formatNpr(to)}`;
}

function linePrice(p: Product, qty: number) {
  return totalLabel(p.priceFrom * qty, p.priceTo * qty);
}

function Thumb({ product, qty }: { product: Product; qty?: number }) {
  const src = productImages(product.slug)[0];
  return (
    <div className="relative size-20 shrink-0">
      <div className="relative size-full overflow-hidden rounded-xl bg-stone">
        {src && <Image src={src} alt="" fill sizes="80px" className="object-cover" />}
      </div>
      {qty !== undefined && (
        <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-ink text-xs text-paper">
          {qty}
        </span>
      )}
    </div>
  );
}

function RangeNote({ cart }: { cart: CartLine[] }) {
  if (!cart.some((l) => l.product.priceFrom !== l.product.priceTo)) return null;
  return (
    <p className="mt-3 text-sm text-ink/65">
      Some pieces are priced by size or seats. We confirm the exact price with you before you pay.
    </p>
  );
}

function Skeleton() {
  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]" aria-busy="true">
      <div className="h-64 rounded-2xl bg-stone" />
      <div className="h-64 rounded-2xl bg-stone" />
    </div>
  );
}

function Empty() {
  return (
    <div className="mt-10 rounded-2xl bg-stone px-8 py-16 text-center">
      <p className="text-lg">Your cart is empty.</p>
      <div className="mt-6 flex justify-center">
        <GlassButton asChild material="tinted" size="lg" className="bg-moss text-paper">
          <Link href="/shop">Browse furniture</Link>
        </GlassButton>
      </div>
    </div>
  );
}

function Summary({ cart, children }: { cart: CartLine[]; children?: ReactNode }) {
  const { from, to } = cartTotals(cart);
  return (
    <aside className="h-fit rounded-2xl border border-ink/15 p-6 lg:sticky lg:top-24">
      <h2 className="font-display text-3xl text-moss">Order summary</h2>
      {children}
      <dl className="mt-6 space-y-3 border-t border-ink/10 pt-5">
        <div className="flex justify-between gap-4">
          <dt className="text-ink/65">Subtotal</dt>
          <dd>{totalLabel(from, to)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-ink/65">Delivery</dt>
          <dd>Free in Kathmandu Valley and Pokhara</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-4 text-xl font-medium">
          <dt>Total</dt>
          <dd>{totalLabel(from, to)}</dd>
        </div>
      </dl>
      <RangeNote cart={cart} />
    </aside>
  );
}

export function CartView() {
  const cart = useCart();
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  if (!hydrated) return <Skeleton />;
  if (cart.length === 0) return <Empty />;

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]">
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        <AnimatePresence initial={false}>
          {cart.map(({ product, qty }) => (
            <motion.li
              key={product.slug}
              layout={!reduce}
              exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={reduce ? fade : settle}
              className="overflow-hidden"
            >
              <div className="flex gap-5 py-6">
                <Link href={`/shop/${product.slug}`} className="press">
                  <Thumb product={product} />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <Link href={`/shop/${product.slug}`} className="font-medium hover:text-moss">
                      {product.name}
                    </Link>
                    <p className="text-ink/65">{linePrice(product, 1)} each</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-full border border-ink/20">
                      <button
                        type="button"
                        className="press grid size-10 place-items-center rounded-full hover:bg-stone"
                        onClick={() => setQty(product.slug, qty - 1)}
                        aria-label={`One fewer ${product.name}`}
                      >
                        −
                      </button>
                      <span className="w-6 text-center tabular-nums" aria-live="polite" aria-label={`Quantity ${qty}`}>
                        {qty}
                      </span>
                      <button
                        type="button"
                        className="press grid size-10 place-items-center rounded-full hover:bg-stone"
                        onClick={() => setQty(product.slug, qty + 1)}
                        aria-label={`One more ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="text-sm text-ink/65 underline underline-offset-4 hover:text-sisau"
                      onClick={() => setQty(product.slug, 0)}
                    >
                      Remove
                    </button>
                  </div>
                  <p className="tabular-nums sm:w-40 sm:text-right">{linePrice(product, qty)}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <Summary cart={cart}>
        <div className="mt-6 grid">
          <GlassButton asChild material="tinted" size="lg" className="bg-moss text-paper">
            <Link href="/checkout">Check out</Link>
          </GlassButton>
        </div>
        <Link href="/shop" className="mt-3 block text-center text-ink/65 underline underline-offset-4 hover:text-moss">
          Keep shopping
        </Link>
      </Summary>
    </div>
  );
}

type Placed = { ref: string; payment: "bank" | "cod"; whatsapp: string; email: string };

export function CheckoutView() {
  const cart = useCart();
  const hydrated = useHydrated();
  const reduce = useReducedMotion();
  const [payment, setPayment] = useState<"bank" | "cod">("bank");
  const [withNote, setWithNote] = useState(false);
  const [placed, setPlaced] = useState<Placed | null>(null);

  if (placed) return <Confirmation placed={placed} />;
  if (!hydrated) return <Skeleton />;
  if (cart.length === 0) return <Empty />;

  function placeOrder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const { from, to } = cartTotals(cart);
    const ref = `LC-${Date.now().toString(36).toUpperCase()}`;
    const message = [
      `New order ${ref}`,
      "",
      ...cart.map((l) => `${l.qty} x ${l.product.name}: ${linePrice(l.product, l.qty)}`),
      `Total: ${totalLabel(from, to)}`,
      `Payment: ${payment === "bank" ? "Direct bank transfer" : "Cash on delivery"}`,
      "",
      `Name: ${get("firstName")} ${get("lastName")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Address: ${[get("address"), get("address2"), get("city"), get("province"), get("postal"), "Nepal"].filter(Boolean).join(", ")}`,
      get("note") && `Note: ${get("note")}`,
    ]
      .filter((line) => line !== "")
      .join("\n");
    const whatsapp = `https://wa.me/${contact.whatsapp.replace("+", "")}?text=${encodeURIComponent(message)}`;
    // Opened inside the submit gesture so pop-up blockers allow it; the confirmation keeps a link as a fallback.
    window.open(whatsapp, "_blank", "noopener");
    setPlaced({ ref, payment, whatsapp, email: get("email") });
    clearCart();
    window.scrollTo({ top: 0 });
  }

  return (
    <form onSubmit={placeOrder} className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem]">
      <div className="space-y-12">
        <fieldset>
          <legend className="font-display text-3xl text-moss">Contact</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" autoComplete="email" required className="sm:col-span-2" />
            <Field label="Phone" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+ \-]{7,}" hint="We call to confirm the order and delivery time." className="sm:col-span-2" />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-3xl text-moss">Delivery address</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="First name" name="firstName" autoComplete="given-name" required />
            <Field label="Last name" name="lastName" autoComplete="family-name" required />
            <Field label="Address" name="address" autoComplete="address-line1" required className="sm:col-span-2" />
            <Field label="Apartment, floor, landmark (optional)" name="address2" autoComplete="address-line2" className="sm:col-span-2" />
            <Field label="City" name="city" autoComplete="address-level2" required />
            <label className="block">
              <span className="mb-1.5 block text-sm text-ink/75">Province</span>
              <select name="province" defaultValue="Bagmati" autoComplete="address-level1" className={field}>
                {provinces.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <Field label="Postal code (optional)" name="postal" autoComplete="postal-code" inputMode="numeric" />
            <label className="block">
              <span className="mb-1.5 block text-sm text-ink/75">Country</span>
              <input value="Nepal" readOnly className={`${field} bg-stone/50 text-ink/65`} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-display text-3xl text-moss">Payment</legend>
          <div className="mt-5 divide-y divide-ink/15 overflow-hidden rounded-2xl border border-ink/15">
            {(
              [
                ["bank", "Direct bank transfer"],
                ["cod", "Cash on delivery"],
              ] as const
            ).map(([value, label]) => (
              <div key={value} className={payment === value ? "bg-stone/50" : undefined}>
                <label className="flex cursor-pointer items-center gap-3 px-5 py-4">
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={payment === value}
                    onChange={() => setPayment(value)}
                    className="size-5 accent-moss"
                  />
                  {label}
                </label>
                <AnimatePresence initial={false}>
                  {payment === value && (
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={reduce ? fade : settle}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pl-13 text-ink/75">
                        {value === "bank" ? <BankDetails /> : <p>Pay in cash when our team delivers and installs your order.</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="flex cursor-pointer items-center gap-3">
            <input type="checkbox" checked={withNote} onChange={(e) => setWithNote(e.target.checked)} className="size-5 accent-moss" />
            Add a note to your order
          </label>
          {withNote && (
            <textarea
              name="note"
              rows={3}
              placeholder="Fabric, colour, size or delivery instructions"
              className={`${field} mt-4`}
              aria-label="Order note"
            />
          )}
        </div>

        <div className="border-t border-ink/15 pt-8">
          <p className="text-ink/65">
            Placing the order opens WhatsApp with your order filled in. Send it, and we call to confirm size, fabric and
            delivery before anything is made.
          </p>
          <GlassButton type="submit" material="tinted" size="lg" className="mt-6 w-full bg-moss text-paper">
            Place order
          </GlassButton>
        </div>
      </div>

      <Summary cart={cart}>
        <ul className="mt-6 space-y-5">
          {cart.map(({ product, qty }) => (
            <li key={product.slug} className="flex items-center gap-4">
              <Thumb product={product} qty={qty} />
              <span className="flex-1">{product.name}</span>
              <span className="tabular-nums">{linePrice(product, qty)}</span>
            </li>
          ))}
        </ul>
      </Summary>
    </form>
  );
}

function Field({
  label,
  hint,
  className,
  ...input
}: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-1.5 block text-sm text-ink/75">{label}</span>
      <input className={field} {...input} />
      {hint && <span className="mt-1.5 block text-sm text-ink/65">{hint}</span>}
    </label>
  );
}

function BankDetails() {
  return (
    <div className="space-y-1">
      <p>Transfer the total to our account, then send the receipt on WhatsApp with your order number.</p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="text-ink/65">Bank</dt>
        <dd>{contact.bank.name}</dd>
        <dt className="text-ink/65">Account name</dt>
        <dd>{contact.bank.accountName}</dd>
        <dt className="text-ink/65">Account number</dt>
        <dd className="tabular-nums">{contact.bank.accountNumber}</dd>
      </dl>
    </div>
  );
}

function Confirmation({ placed }: { placed: Placed }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? fade : settle}
      className="mt-10 max-w-2xl rounded-2xl bg-stone p-8 sm:p-12"
      role="status"
    >
      <p className="text-ink/65">Order {placed.ref}</p>
      <h2 className="font-display mt-2 text-4xl text-moss">Thank you. One last step.</h2>
      <p className="mt-4 text-lg">
        WhatsApp should have opened with your order. Press send there, and we call you to confirm the details.
      </p>
      <div className="mt-6 flex">
        <GlassButton asChild material="tinted" size="lg" className="bg-moss text-paper">
          <a href={placed.whatsapp} target="_blank" rel="noopener">
            Open WhatsApp again
          </a>
        </GlassButton>
      </div>
      {placed.payment === "bank" && (
        <div className="mt-10 border-t border-ink/15 pt-6 text-ink/80">
          <BankDetails />
        </div>
      )}
    </motion.div>
  );
}
