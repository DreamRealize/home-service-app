"use client";

import { ArrowRight, Compass } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { aboutContent } from "@/content/about";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const mediaRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });

  const archY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [16, -16],
  );
  const detailY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [30, -28],
  );

  return (
    <section
      id={aboutContent.id}
      aria-labelledby="about-heading"
      className="overflow-x-clip bg-paper py-20 sm:py-24 lg:py-[120px]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
          {/* Komposisi foto arsitektural: arch utama + kartu sketsa bertumpuk */}
          <div
            ref={mediaRef}
            className="relative mx-auto w-full max-w-[540px] pb-10 sm:pb-12 lg:col-span-6 lg:mx-0 lg:max-w-none lg:pb-10"
          >
            {/* Garis bingkai arch tipis sebagai aksen modern arsitektural */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-3.5 -left-3.5 hidden h-[calc(100%-3rem)] w-[calc(100%-3.5rem)] rounded-t-[240px] rounded-b-[24px] border border-line/90 sm:block"
            />

            <motion.div
              style={{ y: archY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="relative aspect-[440/530] w-[86%] overflow-hidden rounded-t-[220px] rounded-b-[24px] bg-sand shadow-[0_28px_60px_-28px_rgba(15,25,21,0.22)] sm:w-[82%] sm:rounded-t-[240px]"
            >
              <Image
                src={aboutContent.media.primary.src}
                alt={aboutContent.media.primary.alt}
                fill
                sizes="(max-width: 1024px) 86vw, 40vw"
                className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/35 via-ink/10 to-transparent"
              />

              {/* Lencana studio tipis di kiri bawah arch */}
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2.5 rounded-pill border border-paper/40 bg-paper/90 px-3.5 py-2 shadow-sm backdrop-blur-md sm:bottom-5 sm:left-5">
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-forest text-paper">
                  <Compass aria-hidden className="size-3.5" />
                </span>
                <div className="flex items-baseline gap-1.5 pr-1">
                  <span className="text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-clay">
                    {aboutContent.badge.eyebrow}
                  </span>
                  <span
                    aria-hidden
                    className="text-[0.6875rem] text-stone/70"
                  >
                    ·
                  </span>
                  <span className="text-xs font-semibold text-ink">
                    {aboutContent.badge.label}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Kartu detail sketsa yang tumpang tindih dengan efek kedalaman parallax */}
            <motion.figure
              style={{ y: detailY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT }}
              className="group absolute right-0 bottom-0 z-10 w-[48%] max-w-[260px] overflow-hidden rounded-[24px] border-[6px] border-paper bg-sand shadow-[0_24px_56px_-18px_rgba(15,25,21,0.28)] sm:w-[46%] sm:border-8"
            >
              <div className="relative aspect-[240/280] w-full overflow-hidden">
                <Image
                  src={aboutContent.media.detail.src}
                  alt={aboutContent.media.detail.alt}
                  fill
                  sizes="(max-width: 640px) 48vw, 260px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 via-ink/15 to-transparent"
                />
                <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-paper">
                  <span>{aboutContent.media.detail.caption}</span>
                  <span
                    aria-hidden
                    className="size-1.5 rounded-full bg-clay-soft"
                  />
                </figcaption>
              </div>
            </motion.figure>
          </div>

          {/* Kolom narasi editorial */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="flex flex-col gap-7 lg:col-span-6"
          >
            <div className="flex flex-col gap-5">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.167em] text-clay">
                <span aria-hidden className="size-2 rounded-full bg-clay" />
                <span>{aboutContent.eyebrow}</span>
              </p>

              <h2
                id="about-heading"
                className="font-display text-[2.5rem] leading-[1.04] font-normal tracking-[-0.02em] text-ink sm:text-[3.25rem] xl:text-[3.75rem]"
              >
                {aboutContent.heading.lead}{" "}
                <span className="italic text-forest">
                  {aboutContent.heading.accent}
                </span>
              </h2>

              <p className="max-w-[54ch] text-base leading-[1.7] text-ink/75 sm:text-[1.0625rem]">
                {aboutContent.body}
              </p>
            </div>

            {/* Daftar prinsip studio bergaya arsitektural */}
            <ul
              aria-label={aboutContent.principlesLabel}
              className="divide-y divide-line border-y border-line"
            >
              {aboutContent.principles.map((principle, idx) => (
                <motion.li
                  key={principle.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 * (idx + 1),
                    ease: EASE_OUT,
                  }}
                  className="grid grid-cols-[2.25rem_1fr] items-baseline gap-3 py-4"
                >
                  <span className="text-xs font-bold tracking-[0.14em] text-clay">
                    {principle.index}
                  </span>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-[0.9375rem] font-bold text-ink sm:shrink-0">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-[1.55] text-stone sm:max-w-[36ch] sm:text-right">
                      {principle.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Baris CTA */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <ButtonLink
                href={aboutContent.cta.href}
                variant="ghost"
                showArrow
              >
                {aboutContent.cta.label}
              </ButtonLink>

              <Link
                href={aboutContent.secondaryLink.href}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-clay"
              >
                <span>{aboutContent.secondaryLink.label}</span>
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
