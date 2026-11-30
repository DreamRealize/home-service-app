import type { ComponentProps } from "react";

import { cn } from "@/utils/Helpers";

export type SectionProps = ComponentProps<"section">;

export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("py-20 lg:py-32", className)} {...props} />;
}
