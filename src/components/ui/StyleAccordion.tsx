"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Tag } from "@/components/ui/Tag";
import { cn } from "@/utils/Helpers";

const EASE_OUT_QUART = [0.23, 1, 0.32, 1] as const;

export type StyleAccordionItem = {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly description: string;
  readonly badge?: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly image: {
    readonly src: string;
    readonly alt: string;
  };
};

export type StyleAccordionProps = {
  items: readonly StyleAccordionItem[];
  defaultActiveId?: string;
  ariaLabel: string;
  className?: string;
};

type StylePanelProps = {
  item: StyleAccordionItem;
  isActive: boolean;
  reduceMotion: boolean;
  onSelect: (id: string) => void;
};

function StylePanel({
  item,
  isActive,
  reduceMotion,
  onSelect,
}: StylePanelProps) {
  return (
    <article
      data-active={isActive ? "true" : "false"}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onSelect(item.id);
        }
      }}
      className={cn(
        "group relative isolate flex overflow-hidden rounded-[24px] bg-forest/40",
        "transition-[flex-grow,height] duration-[420ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
        isActive
          ? "h-[430px] flex-col justify-between p-6 sm:h-[480px] sm:p-7 lg:h-full lg:flex-[3.4]"
          : "h-[88px] flex-row items-center justify-between px-5 py-4 sm:h-[96px] lg:h-full lg:min-w-0 lg:flex-1 lg:flex-col lg:items-stretch lg:justify-between lg:p-5",
      )}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes={
          isActive
            ? "(max-width: 1024px) 94vw, 520px"
            : "(max-width: 1024px) 94vw, 220px"
        }
        className={cn(
          "object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
          isActive
            ? "scale-[1.02]"
            : "scale-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]",
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          isActive
            ? "bg-linear-to-t from-ink/92 via-ink/35 to-ink/30"
            : "bg-linear-to-t from-ink/85 via-ink/40 to-ink/45 [@media(hover:hover)_and_(pointer:fine)]:group-hover:via-ink/25",
        )}
      />

      <button
        type="button"
        aria-expanded={isActive}
        aria-label={`Tampilkan detail gaya ${item.title}`}
        onClick={() => onSelect(item.id)}
        className="absolute inset-0 z-10 cursor-pointer rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-clay"
      />

      <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2">
        <span className="font-display text-[1.625rem] leading-none font-normal text-paper">
          {item.index}
        </span>

        {isActive && item.badge ? (
          <Tag variant="sand">{item.badge}</Tag>
        ) : null}
      </div>

      <div className="pointer-events-none relative z-10 flex flex-col">
        <h3
          className={cn(
            "font-display font-normal text-paper",
            isActive
              ? "text-[2.125rem] leading-[1.04] sm:text-[2.625rem]"
              : "truncate text-xl leading-[1.2]",
          )}
        >
          {item.title}
        </h3>

        {isActive ? (
          <motion.div
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_QUART }}
            className="mt-2.5 flex flex-col gap-3.5"
          >
            <p className="max-w-[38ch] text-[0.9375rem] leading-[1.55] text-sage">
              {item.description}
            </p>
            <Link
              href={item.href}
              className="group/explore pointer-events-auto relative z-20 inline-flex w-fit items-center gap-2 text-sm font-semibold text-clay-soft transition-colors duration-150 hover:text-paper"
            >
              <span>{item.ctaLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover/explore:translate-x-0.5 motion-safe:group-hover/explore:-translate-y-0.5"
              />
            </Link>
          </motion.div>
        ) : null}
      </div>
    </article>
  );
}

export function StyleAccordion({
  items,
  defaultActiveId,
  ariaLabel,
  className,
}: StyleAccordionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState<string>(
    defaultActiveId ?? items[0]?.id ?? "",
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn(
        "flex flex-col gap-3 lg:h-[580px] lg:flex-row",
        className,
      )}
    >
      {items.map((item) => (
        <StylePanel
          key={item.id}
          item={item}
          isActive={item.id === activeId}
          reduceMotion={prefersReducedMotion}
          onSelect={setActiveId}
        />
      ))}
    </div>
  );
}
