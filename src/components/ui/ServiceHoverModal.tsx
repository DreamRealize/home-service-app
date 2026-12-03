"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";

import { cn } from "@/utils/Helpers";

export type ServiceHoverItem = {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly surfaceClassName?: string;
};

export type ServiceHoverModalProps = {
  items: readonly ServiceHoverItem[];
  active: boolean;
  index: number;
  className?: string;
};

const MODAL_SPRING = { stiffness: 240, damping: 28, mass: 0.5 };
const EASE_OUT_QUART = [0.23, 1, 0.32, 1] as const;
const SLIDE_EASE = [0.65, 0, 0.35, 1] as const;

export function ServiceHoverModal({
  items,
  active,
  index,
  className,
}: ServiceHoverModalProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const modalX = useSpring(rawX, MODAL_SPRING);
  const modalY = useSpring(rawY, MODAL_SPRING);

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
  const modalAnimate = active
    ? { scale: 1, opacity: 1 }
    : { scale: 0.92, opacity: 0 };
  const modalTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: active ? 0.24 : 0.15, ease: EASE_OUT_QUART };

  return (
    <div
      aria-hidden="true"
      data-testid="service-hover-modal"
      data-active={active ? "true" : "false"}
      data-index={clampedIndex}
      className={cn(
        "pointer-events-none fixed inset-0 z-40 hidden lg:block",
        className,
      )}
    >
      <motion.div
        style={{
          x: prefersReducedMotion ? rawX : modalX,
          y: prefersReducedMotion ? rawY : modalY,
        }}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={modalAnimate}
        transition={modalTransition}
        className="fixed top-0 left-0 -mt-[148px] ml-8 h-[276px] w-[368px] overflow-hidden rounded-[20px] border border-line bg-paper shadow-[0_28px_60px_-24px_rgba(15,25,21,0.28)] will-change-transform"
      >
        <motion.div
          data-testid="service-hover-slider"
          animate={{ y: `${clampedIndex * -100}%` }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.34, ease: SLIDE_EASE }
          }
          className="relative h-full w-full"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "relative flex h-full w-full p-2.5",
                item.surfaceClassName ?? "bg-paper",
              )}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[12px] border border-line/80 bg-paper">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="368px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
