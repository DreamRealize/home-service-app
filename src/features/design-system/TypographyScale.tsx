import { designSystemContent } from "@/content/designSystem";
import { cn } from "@/utils/Helpers";

export function TypographyScale() {
  return (
    <section
      aria-labelledby="ds-typography-heading"
      className="flex flex-col gap-6"
    >
      <h2 id="ds-typography-heading" className="type-eyebrow text-stone">
        {designSystemContent.sections.typography}
      </h2>
      <div className="flex flex-col gap-6">
        {designSystemContent.typography.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-3 border-b border-line pb-4 lg:flex-row lg:items-center lg:gap-8"
          >
            <span className="type-caption shrink-0 text-stone lg:w-[260px]">
              {item.label}
            </span>
            <p className={cn("text-ink", item.className)}>{item.sample}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
