import type { ComponentProps } from "react";

import { cn } from "@/utils/Helpers";

export type ContainerProps = ComponentProps<"div">;

export function Container({ className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-site px-5 sm:px-10 lg:px-20", className)}
      {...props}
    />
  );
}
