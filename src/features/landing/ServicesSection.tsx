"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import {
  type ServiceHoverItem,
  ServiceHoverModal,
} from "@/components/ui/ServiceHoverModal";
import {
  type ServiceItem,
  type ServiceTone,
  servicesContent,
} from "@/content/services";
import { cn } from "@/utils/Helpers";

const TONE_SURFACE: Record<ServiceTone, string> = {
  paper: "bg-paper",
  sand: "bg-sand",
  muted: "bg-paper-muted",
  forest: "bg-forest",
};

const PREVIEW_ITEMS: readonly ServiceHoverItem[] = servicesContent.items.map(
  (item) => ({
    id: item.id,
    src: item.sketch.src,
    alt: item.sketch.alt,
    surfaceClassName: TONE_SURFACE[item.tone],
  }),
);

type ServiceRowProps = {
  item: ServiceItem;
  idx: number;
  isDimmed: boolean;
  onActivate: (idx: number) => void;
  onDeactivate: () => void;
};

function ServiceRow({
  item,
  idx,
  isDimmed,
  onActivate,
  onDeactivate,
}: ServiceRowProps) {
  return (
    <li className="border-b border-line first:border-t">
      <Link
        href={item.href}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") {
            onActivate(idx);
          }
        }}
        onPointerLeave={onDeactivate}
        onFocus={() => onActivate(idx)}
        onBlur={onDeactivate}
        className={cn(
          "group flex flex-col gap-5 py-8 transition-[opacity,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-5 lg:py-12 [@media(hover:hover)_and_(pointer:fine)]:lg:hover:bg-paper/75",
          isDimmed && "lg:opacity-45",
        )}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-baseline lg:gap-8">
          <span className="text-xs font-bold tracking-[0.16em] text-clay lg:w-10 lg:shrink-0">
            {item.index}
          </span>

          <div className="flex flex-col gap-2 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:lg:group-hover:-translate-x-1.5">
            <h3 className="font-display text-[2rem] leading-[1.06] font-normal tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-forest sm:text-[2.625rem] lg:text-[3.375rem]">
              {item.title}
            </h3>
            <p className="max-w-[52ch] text-sm leading-[1.6] text-stone sm:text-[0.9375rem]">
              {item.summary}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] lg:shrink-0 lg:justify-end lg:gap-6 [@media(hover:hover)_and_(pointer:fine)]:lg:group-hover:translate-x-1.5">
          <div className="flex flex-col gap-1 lg:items-end lg:text-right">
            <span className="text-sm font-semibold text-ink">
              {item.category}
            </span>
            <span className="text-xs tracking-[0.04em] text-stone">
              {item.deliverable}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-forest transition-colors duration-200 group-hover:border-clay group-hover:bg-clay group-hover:text-paper"
          >
            <ArrowUpRight className="size-4 shrink-0" />
          </span>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-line bg-paper lg:hidden">
          <Image
            src={item.sketch.src}
            alt={item.sketch.alt}
            fill
            unoptimized
            sizes="(max-width: 1024px) 92vw, 368px"
            className="object-cover object-center"
          />
        </div>
      </Link>
    </li>
  );
}

export function ServicesSection() {
  const [modal, setModal] = useState({ active: false, index: 0 });

  const handleActivate = (idx: number) => {
    setModal({ active: true, index: idx });
  };

  const handleDeactivate = () => {
    setModal((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id={servicesContent.id}
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 border-t border-line bg-sand/35 py-20 sm:py-24 lg:py-32"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2
              id="services-heading"
              className="font-display text-[2.5rem] leading-[1.04] font-normal tracking-[-0.02em] text-ink sm:text-[3.25rem] xl:text-[3.75rem]"
            >
              {servicesContent.heading.lead}{" "}
              <span className="italic text-forest">
                {servicesContent.heading.accent}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-[44ch] text-base leading-[1.68] text-ink/80">
              {servicesContent.description}
            </p>
            <ButtonLink
              href={servicesContent.cta.href}
              variant="ghost"
              showArrow
            >
              {servicesContent.cta.label}
            </ButtonLink>
          </div>
        </div>

        <ul
          aria-label={servicesContent.listLabel}
          onPointerLeave={handleDeactivate}
          className="flex flex-col"
        >
          {servicesContent.items.map((item, idx) => (
            <ServiceRow
              key={item.id}
              item={item}
              idx={idx}
              isDimmed={modal.active && modal.index !== idx}
              onActivate={handleActivate}
              onDeactivate={handleDeactivate}
            />
          ))}
        </ul>
      </Container>

      <ServiceHoverModal
        items={PREVIEW_ITEMS}
        active={modal.active}
        index={modal.index}
      />
    </section>
  );
}
