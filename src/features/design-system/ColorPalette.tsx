import { designSystemContent } from "@/content/designSystem";
import { cn } from "@/utils/Helpers";

export function ColorPalette() {
  return (
    <section aria-labelledby="ds-color-heading" className="flex flex-col gap-6">
      <h2 id="ds-color-heading" className="type-eyebrow text-stone">
        {designSystemContent.sections.color}
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {designSystemContent.colors.map((swatch) => (
          <div
            key={swatch.name}
            className={cn(
              "flex h-30 flex-col justify-end gap-0.5 rounded-swatch border border-line p-4",
              swatch.surfaceClass,
              swatch.textClass,
            )}
          >
            <span className="text-[0.8125rem] font-bold">{swatch.name}</span>
            <span className="text-xs opacity-90">{swatch.hex}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
