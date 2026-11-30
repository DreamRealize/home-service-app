import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { designSystemContent } from "@/content/designSystem";

export function ComponentShowcase() {
  return (
    <section
      aria-labelledby="ds-components-heading"
      className="flex flex-col gap-6"
    >
      <h2 id="ds-components-heading" className="type-eyebrow text-stone">
        {designSystemContent.sections.components}
      </h2>
      <div className="flex flex-wrap items-center gap-6">
        <Button variant="primary">
          {designSystemContent.components.primaryButton}
        </Button>
        <Button variant="ghost">
          {designSystemContent.components.ghostButton}
        </Button>
        <Tag>{designSystemContent.components.tag}</Tag>
      </div>
    </section>
  );
}
