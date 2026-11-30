import { designSystemContent } from "@/content/designSystem";
import { cn } from "@/utils/Helpers";

export function SpacingAndRadius() {
  return (
    <section
      aria-labelledby="ds-spacing-heading"
      className="flex flex-col gap-6"
    >
      <h2 id="ds-spacing-heading" className="type-eyebrow text-stone">
        {designSystemContent.sections.spacing}
      </h2>

      <div className="flex flex-wrap items-end gap-6">
        {designSystemContent.spacingScale.map((space) => (
          <div key={space.label} className="flex flex-col items-center gap-2">
            <div className={cn("bg-clay", space.sizeClass)} />
            <span className="text-xs text-stone">{space.label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-6">
        {designSystemContent.radiusScale.map((radius) => (
          <div key={radius.label} className="flex flex-col items-center gap-2">
            <div
              className={cn(
                "h-16 w-24 border border-line bg-sand",
                radius.radiusClass,
              )}
            />
            <span className="text-xs text-stone">{radius.label}</span>
          </div>
        ))}
      </div>

      <p className="type-caption text-stone">{designSystemContent.gridNote}</p>
    </section>
  );
}
