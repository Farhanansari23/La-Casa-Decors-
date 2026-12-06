"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from "@/components/liquid-glass";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import { nav } from "@/data/site";
import { CartLink } from "@/components/AddToCart";

/*
  The header is a row of Liquid Glass UI controls (bilalgursen/liquid-glass), one
  48px row (size "lg"): the name at one end, the pages and the cart at the other,
  8px apart so separate pieces never melt together. Clear glass bends the page
  scrolling under it. The home hero pulls up by the header's 60px (pt-3 + 48px)
  so the video runs behind it.
*/
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 [view-transition-name:site-header]">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 pt-3 sm:px-5">
        <GlassButton asChild size="lg" className="font-display text-2xl! text-moss">
          <Link href="/" aria-label="La Casa Decors, home">
            La Casa
          </Link>
        </GlassButton>

        <nav aria-label="Main" className="ml-auto hidden md:block">
          {/* Related destinations share one body of glass; the current page is marked in moss. */}
          <GlassButtonGroup size="lg" material="clear" aria-label="Pages">
            {nav.map((item) => (
              <GlassButtonGroupItem key={item.href} asChild>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="text-ink/60 aria-[current=page]:text-moss"
                >
                  {item.label}
                </Link>
              </GlassButtonGroupItem>
            ))}
          </GlassButtonGroup>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <CartLink />
          <div className="md:hidden">
            {/* The button itself unfolds into the menu. */}
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger aria-label="Menu" className="h-12 w-12 !px-0 text-moss">
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M5 8.5h14M5 15.5h14" />
                </svg>
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end">
                {nav.map((item) => (
                  <GlassDropdownMenuItem key={item.href} onSelect={() => router.push(item.href)}>
                    <span className={isActive(item.href) ? "font-medium text-moss" : undefined}>{item.label}</span>
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
