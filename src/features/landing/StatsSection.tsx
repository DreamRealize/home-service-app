import { Container } from "@/components/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { type StatItem, statsContent } from "@/content/stats";
import { cn } from "@/utils/Helpers";

type StatCellProps = {
  item: StatItem;
  className?: string;
};

function StatCell({ item, className }: StatCellProps) {
  const isFeatured = Boolean(item.featured);

  return (
    <article className={className}>
      <div
        className={cn(
          "flex h-full flex-col justify-between gap-4",
          isFeatured && "rounded-md bg-forest px-7 py-7 sm:px-8",
        )}
      >
        <div className="flex items-end gap-1">
          <AnimatedCounter
            value={item.value}
            className={cn(
              "font-display leading-[0.9] font-normal",
              isFeatured
                ? "text-[3.75rem] text-paper sm:text-[4.5rem]"
                : "text-[3.5rem] text-ink sm:text-[4rem]",
            )}
          />
          {item.suffix ? (
            <span
              className={cn(
                "font-display text-[2rem] leading-none font-normal",
                isFeatured ? "text-clay-soft" : "text-clay",
              )}
            >
              {item.suffix}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-1">
          <h3
            className={cn(
              "text-base font-bold",
              isFeatured ? "text-paper" : "text-ink",
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              "text-sm leading-[1.55]",
              isFeatured ? "text-sage" : "text-stone",
            )}
          >
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}

export function StatsSection() {
  const [first, second, third, fourth] = statsContent.items;

  return (
    <section
      id={statsContent.id}
      aria-labelledby="stats-heading"
      className="scroll-mt-24 border-y border-line bg-paper py-16 sm:py-20 lg:py-24"
    >
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-16">
        <div className="flex flex-col justify-between gap-6 lg:w-[360px] lg:shrink-0">
          <h2
            id="stats-heading"
            className="font-display text-[2.375rem] leading-[1.06] font-normal tracking-[-0.015em] text-ink sm:text-[2.75rem]"
          >
            {statsContent.heading}
          </h2>

          <p className="max-w-[34ch] text-base leading-[1.65] text-stone">
            {statsContent.lead}
          </p>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="grid grid-cols-1 border-y border-line sm:grid-cols-2">
            <StatCell item={first} className="py-3 sm:py-2 sm:pr-4" />
            <StatCell
              item={second}
              className="border-t border-line py-7 sm:border-t-0 sm:border-l sm:p-7"
            />
          </div>

          <div className="grid grid-cols-1 border-b border-line sm:grid-cols-2">
            <StatCell
              item={third}
              className="py-7 sm:py-7 sm:pr-7 sm:pl-0"
            />
            <StatCell
              item={fourth}
              className="border-t border-line py-7 sm:border-t-0 sm:border-l sm:p-7"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
