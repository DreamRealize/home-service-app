import Image from "next/image";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { heroContent } from "@/content/hero";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(100svh,920px)] w-full flex-col overflow-hidden bg-forest"
    >
      <Image
        src={heroContent.image.src}
        alt={heroContent.image.alt}
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-center motion-safe:animate-hero-settle"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-ink/60 via-ink/25 to-ink/85"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-tr from-ink/55 via-transparent to-transparent"
      />

      <Container className="relative z-10 mt-auto flex flex-col gap-7 pt-36 pb-12 sm:gap-8 sm:pb-16 lg:pb-20">
        <p className="text-[0.8125rem] font-bold uppercase tracking-[0.19em] text-clay-soft motion-safe:animate-hero-reveal">
          {heroContent.eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="type-hero max-w-[13ch] text-paper motion-safe:animate-hero-reveal [animation-delay:90ms]"
        >
          {heroContent.headlineLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <div className="flex flex-col gap-8 motion-safe:animate-hero-reveal [animation-delay:180ms] lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[520px] text-base leading-[1.55] text-paper-muted sm:text-lg">
            {heroContent.subcopy}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href={heroContent.primaryCta.href} variant="primary">
              {heroContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={heroContent.secondaryCta.href} variant="ghostLight">
              {heroContent.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
