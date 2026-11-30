"use client";

import {
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useRef,
  useState,
} from "react";

const SPRING_CONFIG = { stiffness: 340, damping: 34, mass: 0.4 } as const;
const INTERACTIVE_SELECTOR =
  "a, button, input, select, textarea, [role='button']";

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR))
  );
}

export function useSideBySideSlider(
  initialPosition = 50,
  externalProgress?: MotionValue<number>,
) {
  const initial = clampPercent(initialPosition);
  const isControlled = externalProgress !== undefined;
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const lastReportedRef = useRef(Math.round(initial));

  const [position, setPosition] = useState(Math.round(initial));
  const prefersReducedMotion = useReducedMotion();

  const rawPosition = useMotionValue(initial);
  const springPosition = useSpring(rawPosition, SPRING_CONFIG);
  const internalPosition = prefersReducedMotion ? rawPosition : springPosition;
  const activePosition = externalProgress ?? internalPosition;

  const clipPath = useTransform(
    activePosition,
    (value) => `inset(0 ${100 - value}% 0 0)`,
  );
  const dividerLeft = useTransform(activePosition, (value) => `${value}%`);
  const dividerOpacity = useTransform(
    activePosition,
    [0, 1.5, 98.5, 100],
    [0, 1, 1, 0],
  );
  const firstLabelOpacity = useTransform(activePosition, [6, 16], [0, 1]);
  const secondLabelOpacity = useTransform(activePosition, [84, 94], [1, 0]);

  const setSliderPosition = useCallback(
    (next: number) => {
      const clamped = clampPercent(next);
      rawPosition.set(clamped);

      const rounded = Math.round(clamped);
      if (rounded !== lastReportedRef.current) {
        lastReportedRef.current = rounded;
        setPosition(rounded);
      }
    },
    [rawPosition],
  );

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) {
        return;
      }
      setSliderPosition(((clientX - rect.left) / rect.width) * 100);
    },
    [setSliderPosition],
  );

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isControlled || isInteractiveTarget(event.target)) {
      return;
    }
    isDraggingRef.current = true;
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isControlled) {
      return;
    }
    if (event.pointerType === "mouse" || isDraggingRef.current) {
      updateFromClientX(event.clientX);
    }
  };

  const onPointerEnd = () => {
    isDraggingRef.current = false;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (isControlled) {
      return;
    }
    const step = event.shiftKey ? 15 : 5;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSliderPosition(rawPosition.get() - step);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSliderPosition(rawPosition.get() + step);
    } else if (event.key === "Home") {
      event.preventDefault();
      setSliderPosition(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setSliderPosition(100);
    }
  };

  return {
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
  };
}
