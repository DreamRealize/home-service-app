"use client";

import Link from "next/link";
import { useEffect } from "react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { navigationContent } from "@/content/navigation";

type MobileNavMenuProps = {
  id: string;
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNavMenu({ id, isOpen, onClose }: MobileNavMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id={id}
      className="border-t border-paper/10 bg-ink/95 backdrop-blur-md lg:hidden"
    >
      <Container className="flex flex-col gap-6 py-8">
        <nav
          aria-label={navigationContent.aria.mobileNav}
          className="flex flex-col gap-4"
        >
          {navigationContent.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex min-h-11 items-center text-lg font-medium text-paper/90 transition-colors duration-150 hover:text-clay-soft"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <ButtonLink
          href={navigationContent.cta.href}
          variant="primary"
          onClick={onClose}
          className="w-full justify-center"
        >
          {navigationContent.cta.label}
        </ButtonLink>
      </Container>
    </div>
  );
}
