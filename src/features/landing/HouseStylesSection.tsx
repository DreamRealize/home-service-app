import { Container } from "@/components/Container";
import { StyleAccordion } from "@/components/ui/StyleAccordion";
import { houseStylesContent } from "@/content/houseStyles";

export function HouseStylesSection() {
  return (
    <section
      id={houseStylesContent.id}
      aria-labelledby="house-styles-heading"
      className="scroll-mt-24 bg-ink py-20 text-paper sm:py-24 lg:py-32"
    >
      <Container className="flex flex-col gap-12 lg:gap-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
          <h2
            id="house-styles-heading"
            className="font-display text-[2.75rem] leading-[1.02] font-normal tracking-[-0.02em] text-paper sm:text-[3.5rem] xl:text-[4.5rem]"
          >
            {houseStylesContent.heading.line1}{" "}
            <br />
            {houseStylesContent.heading.line2}
          </h2>

          <p className="max-w-[380px] text-base leading-[1.6] text-sage">
            {houseStylesContent.description}
          </p>
        </div>

        <StyleAccordion
          items={houseStylesContent.items}
          ariaLabel={houseStylesContent.accordionLabel}
        />
      </Container>
    </section>
  );
}
