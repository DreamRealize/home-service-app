import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/utils/Helpers";

const buttonVariants = cva(
  "group inline-flex w-fit cursor-pointer items-center justify-center gap-2.5 rounded-pill px-7 py-4 text-[0.9375rem] leading-none font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-clay text-white [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[#b55526]",
        ghost:
          "border border-ink bg-transparent text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-ink/5",
        ghostLight:
          "border border-paper/80 bg-transparent text-paper backdrop-blur-[2px] [@media(hover:hover)_and_(pointer:fine)]:hover:border-paper [@media(hover:hover)_and_(pointer:fine)]:hover:bg-paper/10",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants> & {
  showArrow?: boolean;
};

function shouldShowArrow(
  variant: ButtonVariantProps["variant"],
  showArrow?: boolean,
): boolean {
  return showArrow ?? (variant === undefined || variant === "primary");
}

function ButtonContent({
  children,
  hasArrow,
}: {
  children: ReactNode;
  hasArrow: boolean;
}) {
  return (
    <>
      <span>{children}</span>
      {hasArrow ? (
        <ArrowUpRight
          aria-hidden
          className="size-[18px] shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      ) : null}
    </>
  );
}

export type ButtonProps = ComponentProps<"button"> & ButtonVariantProps;

export function Button({
  className,
  variant,
  showArrow,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const hasArrow = shouldShowArrow(variant, showArrow);

  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    >
      <ButtonContent hasArrow={hasArrow}>{children}</ButtonContent>
    </button>
  );
}

export type ButtonLinkProps = ComponentProps<typeof Link> & ButtonVariantProps;

export function ButtonLink({
  className,
  variant,
  showArrow,
  children,
  ...props
}: ButtonLinkProps) {
  const hasArrow = shouldShowArrow(variant, showArrow);

  return (
    <Link className={cn(buttonVariants({ variant }), className)} {...props}>
      <ButtonContent hasArrow={hasArrow}>{children}</ButtonContent>
    </Link>
  );
}
