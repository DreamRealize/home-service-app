"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import type { ProjectCornerStyle, ProjectItem } from "@/content/projects";
import { cn } from "@/utils/Helpers";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CORNER_RADIUS_CLASSES: Record<ProjectCornerStyle, string> = {
  "arch-tl":
    "rounded-tl-[120px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[24px] sm:rounded-tl-[160px] lg:rounded-tl-[200px]",
  "arch-bl":
    "rounded-tl-[24px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[120px] sm:rounded-bl-[160px] lg:rounded-bl-[200px]",
  rounded: "rounded-[24px]",
};

export type ProjectCardProps = {
  project: ProjectItem;
  size?: "featured" | "standard";
  delay?: number;
  className?: string;
};

export function ProjectCard({
  project,
  size = "standard",
  delay = 0,
  className,
}: ProjectCardProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isFeatured = size === "featured";

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      className={cn("w-full", className)}
    >
      <Link
        href={project.href}
        aria-label={`${project.title} — ${project.meta}`}
        className="group flex flex-col gap-4 focus-visible:outline-none"
      >
        <div
          className={cn(
            "relative w-full overflow-hidden bg-sand transition-shadow duration-300 group-focus-visible:ring-2 group-focus-visible:ring-clay group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-paper",
            CORNER_RADIUS_CLASSES[project.cornerStyle],
            isFeatured
              ? "h-[360px] sm:h-[440px] lg:h-[520px]"
              : "h-[340px] sm:h-[400px] lg:h-[460px]",
          )}
        >
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={
              isFeatured
                ? "(max-width: 768px) 94vw, 50vw"
                : "(max-width: 768px) 94vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.035]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-5 inline-flex size-10 translate-y-1 items-center justify-center rounded-full bg-paper/90 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.75rem] leading-[1.15] font-normal text-ink transition-colors duration-200 group-hover:text-clay sm:text-[2rem]">
            {project.title}
          </h3>
          <p className="shrink-0 text-sm text-stone">{project.meta}</p>
        </div>
      </Link>
    </motion.article>
  );
}
