"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

import { cn } from "@/utils/Helpers";

export type ServiceHoverItem = {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly surfaceClassName?: string;
};

export type ServiceHoverModalProps = {
  items: readonly ServiceHoverItem[];
  active: boolean;
  index: number;
  cursorLabel: string;
  className?: string;
};

const MODAL_SPRING = { stiffness: 165, damping: 24, mass: 0.7 };
const CURSOR_SPRING = { stiffness: 290, damping: 26, mass: 0.45 };
const LABEL_SPRING = { stiffness: 370, damping: 28, mass: 0.35 };
const SCALE_EASE = [0.76, 0, 0.24, 1] as const;

export function ServiceHoverModal({
  items,
  active,
  index,
  cursorLabel,
  className,
}: ServiceHoverModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const modalX = useSpring(rawX, MODAL_SPRING);
  const modalY = useSpring(rawY, MODAL_SPRING);
  const cursorX = useSpring(rawX, CURSOR_SPRING);
  const cursorY = useSpring(rawY, CURSOR_SPRING);
  const labelX = useSpring(rawX, LABEL_SPRING);
  const labelY = useSpring(rawY, LABEL_SPRING);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        return;
      }
      rawX.set(event.clientX);
      rawY.set(event.clientY);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [rawX, rawY]);

  const clampedIndex = Math.max(0, Math.min(index, Math.max(items.length - 1, 0)));
  const scaleAnimate = active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 };
  const scaleTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: active ? 0.38 : 0.3, ease: SCALE_EASE };

  return (
    <div
      aria-hidden="true"
      data-testid="service-hover-modal"
      data-active={active ? "true" : "false"}
      data-index={clampedIndex}
      className={cn("pointer-events-none fixed inset-0 z-40 hidden lg:block", className)}
    >
      {/* Kartu pratinjau sketsa arsitektural mengambang */}
      <motion.div
        style={{
          x: prefersReducedMotion ? rawX : modalX,
          y: prefersReducedMotion ? rawY : modalY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={scaleAnimate}
        transition={scaleTransition}
        className="fixed top-0 left-0 -mt-[142px] -ml-[190px] h-[284px] w-[380px] overflow-hidden rounded-[22px] border border-line bg-paper shadow-[0_32px_70px_-24px_rgba(15,25,21,0.34)] will-change-transform"
      >
        <motion.div
          data-testid="service-hover-slider"
          animate={{ y: `${clampedIndex * -100}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.45, ease: SCALE_EASE }
          }
          className="relative h-full w-full"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "relative flex h-full w-full flex-col justify-between p-3",
                item.surfaceClassName ?? "bg-paper",
              )}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-line/80 bg-paper">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="380px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-pill border border-line/80 bg-paper/92 px-3 py-1 backdrop-blur-sm">
                  <span className="text-[0.6875rem] font-bold tracking-[0.12em] uppercase text-forest">
                    {item.caption}
                  </span>
                  <span className="size-1.5 rounded-full bg-clay" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Latar kursor melingkar mengikuti pointer */}
      <motion.div
        style={{
          x: prefersReducedMotion ? rawX : cursorX,
          y: prefersReducedMotion ? rawY : cursorY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={scaleAnimate}
        transition={scaleTransition}
        className="fixed top-0 left-0 -mt-[38px] -ml-[38px] size-[76px] rounded-full bg-clay shadow-[0_14px_30px_-8px_rgba(15,25,21,0.35)] ring-4 ring-paper/45 will-change-transform"
      />

      {/* Label "Lihat" dengan jeda pegas terpisah untuk efek kedalaman */}
      <motion.div
        style={{
          x: prefersReducedMotion ? rawX : labelX,
          y: prefersReducedMotion ? rawY : labelY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={scaleAnimate}
        transition={scaleTransition}
        className="fixed top-0 left-0 -mt-[38px] -ml-[38px] flex size-[76px] items-center justify-center gap-0.5 text-xs font-bold tracking-[0.08em] uppercase text-paper will-change-transform"
      >
        <span>{cursorLabel}</span>
        <ArrowUpRight className="size-3.5 shrink-0" />
      </motion.div>
    </div>
  );
}
