import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/utils/Helpers";

const tagVariants = cva(
  "inline-flex w-fit items-center rounded-pill px-4 py-2 text-[0.8125rem] leading-none font-semibold",
  {
    variants: {
      variant: {
        sand: "bg-sand text-ink",
        outline: "border border-line bg-transparent text-ink",
        forest: "bg-forest text-paper",
      },
    },
    defaultVariants: {
      variant: "sand",
    },
  },
);

export type TagProps = ComponentProps<"span"> & VariantProps<typeof tagVariants>;

export function Tag({ className, variant, ...props }: TagProps) {
  return <span className={cn(tagVariants({ variant }), className)} {...props} />;
}
