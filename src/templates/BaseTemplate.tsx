import type { ReactNode } from "react";

import { cn } from "@/utils/Helpers";

type BaseTemplateProps = {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function BaseTemplate({
  header,
  footer,
  children,
  className,
}: BaseTemplateProps) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      {header}
      <main className={cn("flex flex-1 flex-col", className)}>{children}</main>
      {footer}
    </div>
  );
}
