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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-pill focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>
      {header}
      <main id="main-content" className={cn("flex flex-1 flex-col", className)}>
        {children}
      </main>
      {footer}
    </div>
  );
}
