"use client";

import { motion, useReducedMotion } from "motion/react";

import { Container } from "@/components/Container";
import { StyleAccordion } from "@/components/ui/StyleAccordion";
import { houseStylesContent } from "@/content/houseStyles";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function HouseStylesSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id={houseStylesContent.id}
      aria-labelledby="house-styles-heading"
      className="bg-ink py-20 text-paper sm:py-24 lg:py-32"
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
            <p className="inline-flex items-center gap-2 text-[0.8125rem] font-bold uppercase tracking-[0.192em] text-clay-soft">
              <span aria-hidden className="size-2 rounded-full bg-clay-soft" />
              <span>{houseStylesContent.eyebrow}</span>
            </p>

            <h2
              id="house-styles-heading"
              className="font-display text-[2.75rem] leading-[1.02] font-normal tracking-[-0.02em] text-paper sm:text-[3.5rem] xl:text-[4.5rem]"
            >
              {houseStylesContent.heading.line1}{" "}
              <br />
              {houseStylesContent.heading.line2}
            </h2>
          </div>

          <p className="max-w-[380px] text-base leading-[1.6] text-sage">
            {houseStylesContent.description}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
        >
          <StyleAccordion
            items={houseStylesContent.items}
            ariaLabel={houseStylesContent.accordionLabel}
          />
        </motion.div>
      </Container>
    </section>
  );
}
