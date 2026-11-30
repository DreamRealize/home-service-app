"use client";

import { Compass, Layers, ShieldCheck, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Container } from "@/components/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  type StatItem,
  type StatPillarIcon,
  statsContent,
} from "@/content/stats";
import { cn } from "@/utils/Helpers";

const PILLAR_STYLES: Record<
  StatPillarIcon,
  { icon: typeof Compass; className: string }
> = {
  precision: { icon: Compass, className: "bg-forest/8 text-forest" },
  integrated: { icon: Layers, className: "bg-clay/10 text-clay" },
  warranty: { icon: ShieldCheck, className: "bg-moss/15 text-forest" },
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

type StatCellProps = {
  item: StatItem;
  delay: number;
  reduceMotion: boolean;
  className?: string;
};

function StatCell({ item, delay, reduceMotion, className }: StatCellProps) {
  const isFeatured = Boolean(item.featured);

  const cardContent = (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-3",
        isFeatured && "rounded-md bg-forest px-7 py-7 sm:px-8",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-end gap-1">
          <AnimatedCounter
            value={item.value}
            className={cn(
              "font-display leading-[0.9] font-normal",
              isFeatured
                ? "text-[3.75rem] text-paper sm:text-[4.5rem]"
                : "text-[3.5rem] text-ink sm:text-[4rem]",
            )}
          />
          {item.suffix ? (
            <span
              className={cn(
                "font-display text-[2rem] leading-none font-normal",
                isFeatured ? "text-clay-soft" : "text-clay",
              )}
            >
              {item.suffix}
            </span>
          ) : null}
        </div>

        <span
          className={cn(
            "text-xs font-bold tracking-[0.125em]",
            isFeatured ? "text-[#9fb5a7]" : "text-stone",
          )}
        >
          {item.index}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h3
          className={cn(
            "text-base font-bold",
            isFeatured ? "text-paper" : "text-ink",
          )}
        >
          {item.title}
        </h3>
        <p
          className={cn(
            "text-sm leading-[1.5]",
            isFeatured ? "text-[#c9d6cd]" : "text-stone",
          )}
        >
          {item.description}
        </p>
      </div>
    </div>
  );

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
    >
      {cardContent}
    </motion.article>
  );
}

export function StatsSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [first, second, third, fourth] = statsContent.items;

  return (
    <section
      id={statsContent.id}
      aria-labelledby="stats-heading"
      className="border-y border-line bg-paper py-14 sm:py-16 lg:py-[72px]"
    >
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-16">
        <div className="flex flex-col justify-between gap-7 lg:w-[380px] lg:shrink-0">
          <div className="flex flex-col gap-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.167em] text-clay">
              <span aria-hidden className="size-2 rounded-full bg-clay" />
              <span>{statsContent.eyebrow}</span>
            </p>

            <h2
              id="stats-heading"
              className="font-display text-[2.25rem] leading-[1.05] font-normal tracking-[-0.015em] text-ink sm:text-[2.5rem]"
            >
              {statsContent.heading}
            </h2>

            <ul
              aria-label="Nilai utama Arkadia"
              className="flex flex-wrap gap-2 pt-1"
            >
              {statsContent.pillars.map((pillar) => {
                const { icon: Icon, className } = PILLAR_STYLES[pillar.id];
                return (
                  <li
                    key={pillar.id}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-semibold",
                      className,
                    )}
                  >
                    <Icon aria-hidden className="size-3.5 shrink-0" />
                    <span>{pillar.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-pill bg-sand px-4 py-2.5">
            <Star
              aria-hidden
              className="size-4 shrink-0 fill-clay text-clay"
            />
            <span className="text-sm font-bold text-ink">
              {statsContent.rating.score}
            </span>
            <span className="text-[0.8125rem] text-stone">
              {statsContent.rating.caption}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="grid grid-cols-1 border-y border-line sm:grid-cols-2">
            <StatCell
              item={first}
              delay={0}
              reduceMotion={prefersReducedMotion}
              className="py-3 sm:py-2 sm:pr-4"
            />
            <StatCell
              item={second}
              delay={0.08}
              reduceMotion={prefersReducedMotion}
              className="border-t border-line py-7 sm:border-t-0 sm:border-l sm:p-7"
            />
          </div>

          <div className="grid grid-cols-1 border-b border-line sm:grid-cols-2">
            <StatCell
              item={third}
              delay={0.14}
              reduceMotion={prefersReducedMotion}
              className="py-7 sm:py-7 sm:pr-7 sm:pl-0"
            />
            <StatCell
              item={fourth}
              delay={0.2}
              reduceMotion={prefersReducedMotion}
              className="border-t border-line py-7 sm:border-t-0 sm:border-l sm:p-7"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
