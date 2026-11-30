"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Tag } from "@/components/ui/Tag";
import { cn } from "@/utils/Helpers";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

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
        "group relative isolate flex overflow-hidden rounded-[28px] border border-paper/10 bg-forest/40",
        "transition-[flex-grow,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        isActive
          ? "h-[440px] flex-col justify-between p-5 sm:h-[490px] sm:p-6 lg:h-full lg:flex-[3.4]"
          : "h-[92px] flex-row items-center justify-between p-4 sm:h-[104px] lg:h-full lg:min-w-0 lg:flex-1 lg:flex-col lg:items-stretch lg:justify-between",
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
          "object-cover object-center transition-transform duration-700 ease-out motion-reduce:transition-none",
          isActive ? "scale-[1.03]" : "scale-100 group-hover:scale-105",
        )}
      />

      {/* Lapisan gradien halus agar nomor dan panel kaca selalu kontras */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          isActive
            ? "bg-gradient-to-b from-ink/45 via-ink/10 to-ink/50"
            : "bg-gradient-to-b from-ink/55 via-ink/25 to-ink/60 group-hover:via-ink/15",
        )}
      />

      <button
        type="button"
        aria-expanded={isActive}
        aria-label={`Tampilkan detail gaya ${item.title}`}
        onClick={() => onSelect(item.id)}
        className="absolute inset-0 z-10 cursor-pointer rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-clay"
      />

      <div className="pointer-events-none relative z-10 flex items-center justify-between gap-2">
        <span className="font-display text-[1.75rem] leading-none font-normal text-paper">
          {item.index}
        </span>

        {isActive && item.badge ? (
          <Tag variant="sand" className="shadow-sm">
            {item.badge}
          </Tag>
        ) : null}
      </div>

      <div
        className={cn(
          "pointer-events-none relative z-10 rounded-[20px] border border-paper/12 bg-ink/70 backdrop-blur-md",
          isActive
            ? "w-full p-5"
            : "w-auto px-4 py-2.5 lg:w-full lg:p-3",
        )}
      >
        <h3
          className={cn(
            "font-display font-normal text-paper",
            isActive
              ? "text-[2rem] leading-[1.06] sm:text-[2.5rem]"
              : "truncate text-xl leading-[1.2]",
          )}
        >
          {item.title}
        </h3>

        {isActive ? (
          <motion.div
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
            className="mt-2 flex flex-col gap-3.5"
          >
            <p className="text-[0.9375rem] leading-[1.55] text-sage">
              {item.description}
            </p>
            <Link
              href={item.href}
              className="group/explore pointer-events-auto relative z-20 inline-flex w-fit items-center gap-2 text-sm font-semibold text-clay-soft transition-colors duration-200 hover:text-paper"
            >
              <span>{item.ctaLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-200 group-hover/explore:translate-x-0.5 group-hover/explore:-translate-y-0.5"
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
