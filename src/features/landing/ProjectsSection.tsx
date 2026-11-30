"use client";

import { motion, useReducedMotion } from "motion/react";

import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectsContent } from "@/content/projects";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id={projectsContent.id}
      aria-labelledby="projects-heading"
      className="bg-paper py-20 sm:py-24 lg:py-32"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
        >
          <div className="flex flex-col gap-5">
            <p className="inline-flex items-center gap-2 text-[0.8125rem] font-bold uppercase tracking-[0.192em] text-clay">
              <span aria-hidden className="size-2 rounded-full bg-clay" />
              <span>{projectsContent.eyebrow}</span>
            </p>

            <h2
              id="projects-heading"
              className="max-w-[760px] font-display text-[2.5rem] leading-[1.05] font-normal tracking-[-0.015em] text-ink sm:text-[3.25rem] lg:text-[4rem]"
            >
              {projectsContent.heading}
            </h2>
          </div>

          <ButtonLink
            href={projectsContent.cta.href}
            variant="ghost"
            showArrow
            className="shrink-0"
          >
            {projectsContent.cta.label}
          </ButtonLink>
        </motion.div>

        <div className="flex flex-col gap-10 lg:gap-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
            {projectsContent.featuredRow.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                size="featured"
                delay={index * 0.08}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {projectsContent.secondaryRow.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                size="standard"
                delay={index * 0.08}
                className={index === 2 ? "md:col-span-2 lg:col-span-1" : undefined}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
