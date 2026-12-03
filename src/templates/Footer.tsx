import Link from "next/link";

import { Container } from "@/components/Container";
import { contactContent } from "@/content/contact";
import { navigationContent } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <Container className="flex flex-col gap-10 py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <Link
              href={navigationContent.brand.href}
              className="flex w-fit items-center gap-3 text-paper"
            >
              <span aria-hidden className="size-2.5 rounded-full bg-clay" />
              <span className="font-display text-[1.625rem] leading-none font-normal">
                {navigationContent.brand.name}
              </span>
            </Link>
            <p className="max-w-[38ch] text-sm leading-[1.6] text-sage">
              {contactContent.footer.tagline}
            </p>
          </div>

          <nav aria-label="Navigasi bawah">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {navigationContent.links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-sage transition-colors duration-150 hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-paper/12 pt-6 text-xs text-sage/85 sm:flex-row sm:items-center">
          <p>{contactContent.footer.copyright}</p>
          <p>Kemang Timur, Jakarta Selatan · halo@arkadia.id</p>
        </div>
      </Container>
    </footer>
  );
}
