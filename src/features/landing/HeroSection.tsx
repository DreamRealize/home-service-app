"use client";

import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SideBySideSlide } from "@/components/ui/SideBySideSlide";
import { heroContent } from "@/content/hero";

const SCROLL_SPRING = { stiffness: 260, damping: 32, mass: 0.25 } as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const activeProgress = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const revealPercent = useTransform(activeProgress, [0, 0.96], [0, 100]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate h-[200svh] min-h-[1160px] w-full bg-forest motion-reduce:h-auto motion-reduce:min-h-0"
    >
      <div className="sticky top-0 h-svh min-h-[580px] w-full overflow-hidden">
        <SideBySideSlide
          firstImage={heroContent.sketchImage.src}
          firstAlt={heroContent.sketchImage.alt}
          secondImage={heroContent.image.src}
          secondAlt={heroContent.image.alt}
          progress={revealPercent}
          preload
          sizes="100vw"
          className="flex h-full w-full flex-col"
          imageClassName="motion-safe:animate-hero-settle"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 bg-linear-to-b from-ink/65 via-ink/20 to-ink/88"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 bg-linear-to-tr from-ink/65 via-ink/20 to-transparent"
          />

          <Container className="relative z-20 mt-auto flex flex-col gap-7 pt-36 pb-12 sm:gap-8 sm:pb-16 lg:pb-20">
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
                <ButtonLink
                  href={heroContent.secondaryCta.href}
                  variant="ghostLight"
                >
                  {heroContent.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </Container>
        </SideBySideSlide>
      </div>
    </section>
  );
}
