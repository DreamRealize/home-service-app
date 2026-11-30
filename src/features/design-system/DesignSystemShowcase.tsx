import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { designSystemContent } from "@/content/designSystem";

import { ColorPalette } from "./ColorPalette";
import { ComponentShowcase } from "./ComponentShowcase";
import { SpacingAndRadius } from "./SpacingAndRadius";
import { TypographyScale } from "./TypographyScale";

export function DesignSystemShowcase() {
  return (
    <main className="bg-paper">
      <Section className="py-16 lg:py-20">
        <Container className="flex flex-col gap-16">
          <header className="flex flex-col gap-3">
            <p className="type-eyebrow text-clay">
              {designSystemContent.eyebrow}
            </p>
            <h1 className="type-h1 text-ink">{designSystemContent.title}</h1>
          </header>

          <ColorPalette />
          <TypographyScale />
          <SpacingAndRadius />
          <ComponentShowcase />
        </Container>
      </Section>
    </main>
  );
}
