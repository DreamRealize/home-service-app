"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { navigationContent } from "@/content/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/utils/Helpers";

import { MobileNavMenu } from "./MobileNavMenu";

const MOBILE_MENU_ID = "arkadia-mobile-nav";

export function Navbar() {
  const isScrolled = useScrolled();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const hasSolidSurface = isScrolled || isMenuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding,backdrop-filter] duration-300 ease-out",
        hasSolidSurface
          ? "border-b border-paper/10 bg-ink/80 py-4 backdrop-blur-md"
          : "border-b border-transparent bg-transparent py-6 lg:py-8",
      )}
    >
      <Container className="flex items-center justify-between gap-6">
        <Link
          href={navigationContent.brand.href}
          aria-label={navigationContent.brand.ariaLabel}
          className="font-display text-[2rem] leading-none tracking-[-0.01em] text-paper transition-opacity duration-200 hover:opacity-85"
        >
          {navigationContent.brand.name}
          <span aria-hidden>{navigationContent.brand.mark}</span>
        </Link>

        <nav
          aria-label={navigationContent.aria.primaryNav}
          className="hidden items-center gap-10 lg:flex"
        >
          {navigationContent.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative py-1 text-[0.9375rem] font-medium text-paper/90 transition-colors duration-200 hover:text-paper after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-clay-soft after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ButtonLink
          href={navigationContent.cta.href}
          variant="primary"
          className="hidden lg:inline-flex"
        >
          {navigationContent.cta.label}
        </ButtonLink>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={MOBILE_MENU_ID}
          aria-label={
            isMenuOpen
              ? navigationContent.aria.closeMenu
              : navigationContent.aria.openMenu
          }
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-paper/25 text-paper transition-colors hover:bg-paper/10 lg:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden className="size-5" />
          ) : (
            <Menu aria-hidden className="size-5" />
          )}
        </button>
      </Container>

      <MobileNavMenu
        id={MOBILE_MENU_ID}
        isOpen={isMenuOpen}
        onClose={closeMenu}
      />
    </header>
  );
}
