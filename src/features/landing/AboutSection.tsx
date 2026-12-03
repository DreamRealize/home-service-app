import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { aboutContent } from "@/content/about";

export function AboutSection() {
  return (
    <section
      id={aboutContent.id}
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-paper py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          <div className="relative mx-auto w-full max-w-[540px] pb-10 sm:pb-12 lg:col-span-6 lg:mx-0 lg:max-w-none lg:pb-10">
            <div className="relative aspect-[440/530] w-[86%] overflow-hidden rounded-t-[220px] rounded-b-[24px] bg-sand sm:w-[82%] sm:rounded-t-[240px]">
              <Image
                src={aboutContent.media.primary.src}
                alt={aboutContent.media.primary.alt}
                fill
                sizes="(max-width: 1024px) 86vw, 40vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute right-0 bottom-0 z-10 w-[46%] max-w-[250px] overflow-hidden rounded-[22px] border-[6px] border-paper bg-sand sm:border-8">
              <div className="relative aspect-[240/280] w-full overflow-hidden">
                <Image
                  src={aboutContent.media.detail.src}
                  alt={aboutContent.media.detail.alt}
                  fill
                  sizes="(max-width: 640px) 46vw, 250px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-6">
            <div className="flex flex-col gap-5">
              <h2
                id="about-heading"
                className="font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-[3.25rem] xl:text-[3.75rem]"
              >
                {aboutContent.heading.lead}{" "}
                <span className="italic text-forest">
                  {aboutContent.heading.accent}
                </span>
              </h2>

              <p className="max-w-[52ch] text-base leading-[1.7] text-ink/80 sm:text-[1.0625rem]">
                {aboutContent.body}
              </p>
            </div>

            <ul
              aria-label={aboutContent.principlesLabel}
              className="divide-y divide-line border-y border-line"
            >
              {aboutContent.principles.map((principle) => (
                <li
                  key={principle.id}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <h3 className="text-[0.9375rem] font-bold text-ink sm:shrink-0">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-[1.55] text-stone sm:max-w-[36ch] sm:text-right">
                    {principle.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <ButtonLink
                href={aboutContent.cta.href}
                variant="ghost"
                showArrow
              >
                {aboutContent.cta.label}
              </ButtonLink>

              <Link
                href={aboutContent.secondaryLink.href}
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest transition-colors duration-150 hover:text-clay"
              >
                <span>{aboutContent.secondaryLink.label}</span>
                <ArrowRight
                  aria-hidden
                  className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
