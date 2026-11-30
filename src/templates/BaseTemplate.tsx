import type { ReactNode } from "react";

import { cn } from "@/utils/Helpers";

export function BaseTemplate({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <main className={cn("flex flex-1 flex-col", className)}>{children}</main>;
}
