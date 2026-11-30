"use client";

import { MoveHorizontal } from "lucide-react";
import { motion, type MotionValue } from "motion/react";
import Image from "next/image";
import type { ReactNode } from "react";

import { useSideBySideSlider } from "@/hooks/useSideBySideSlider";
import { cn } from "@/utils/Helpers";

export type SideBySideSlideProps = {
  firstImage: string;
  secondImage: string;
  firstAlt: string;
  secondAlt: string;
  firstLabel?: string;
  secondLabel?: string;
  initialPosition?: number;
  progress?: MotionValue<number>;
  preload?: boolean;
  sizes?: string;
  ariaLabel?: string;
  className?: string;
  imageClassName?: string;
  labelClassName?: string;
  handleClassName?: string;
  children?: ReactNode;
};

const LABEL_BASE_CLASS =
  "pointer-events-none absolute top-4 z-20 rounded-pill border border-paper/20 bg-ink/55 px-3.5 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-md";

export function SideBySideSlide({
  firstImage,
  secondImage,
  firstAlt,
  secondAlt,
  firstLabel,
  secondLabel,
  initialPosition = 50,
  progress,
  preload = false,
  sizes = "100vw",
  ariaLabel = "Bandingkan sketsa konsep dan hasil terbangun",
  className,
  imageClassName,
  labelClassName,
  handleClassName,
  children,
}: SideBySideSlideProps) {
  const {
    containerRef,
    isControlled,
    position,
    clipPath,
    dividerLeft,
    dividerOpacity,
    firstLabelOpacity,
    secondLabelOpacity,
    onPointerDown,
    onPointerMove,
    onPointerEnd,
    onKeyDown,
  } = useSideBySideSlider(initialPosition, progress);

  const sharedImageClass = cn(
    "pointer-events-none object-cover object-center",
    imageClassName,
  );

  return (
    <div
      ref={containerRef}
      onPointerDown={isControlled ? undefined : onPointerDown}
      onPointerMove={isControlled ? undefined : onPointerMove}
      onPointerUp={isControlled ? undefined : onPointerEnd}
      onPointerCancel={isControlled ? undefined : onPointerEnd}
      className={cn(
        "relative overflow-hidden",
        !isControlled && "touch-pan-y select-none",
        className,
      )}
    >
      <Image
        src={secondImage}
        alt={secondAlt}
        fill
        preload={preload}
        sizes={sizes}
        draggable={false}
        className={sharedImageClass}
      />

      <motion.div
        style={{ clipPath }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={firstImage}
          alt={firstAlt}
          fill
          preload={preload}
          sizes={sizes}
          draggable={false}
          className={sharedImageClass}
        />
      </motion.div>

      <motion.div
        aria-hidden
        style={{
          left: dividerLeft,
          opacity: isControlled ? dividerOpacity : 1,
        }}
        className="pointer-events-none absolute inset-y-0 z-20 w-[1.5px] -translate-x-1/2 bg-paper/90 shadow-[0_0_18px_rgba(15,25,21,0.6)]"
      />

      {!isControlled ? (
        <motion.div
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          onKeyDown={onKeyDown}
          style={{ left: dividerLeft }}
          className={cn(
            "absolute top-1/2 z-30 flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-pill border border-paper/80 bg-ink/65 text-paper shadow-[0_8px_24px_rgba(15,25,21,0.45)] backdrop-blur-md transition-transform duration-200 hover:scale-105 focus-visible:scale-105",
            handleClassName,
          )}
        >
          <MoveHorizontal aria-hidden className="size-4" />
        </motion.div>
      ) : null}

      {firstLabel ? (
        <motion.span
          style={{ opacity: firstLabelOpacity }}
          className={cn(LABEL_BASE_CLASS, "left-4 sm:left-8", labelClassName)}
        >
          {firstLabel}
        </motion.span>
      ) : null}

      {secondLabel ? (
        <motion.span
          style={{ opacity: secondLabelOpacity }}
          className={cn(LABEL_BASE_CLASS, "right-4 sm:right-8", labelClassName)}
        >
          {secondLabel}
        </motion.span>
      ) : null}

      {children}
    </div>
  );
}
