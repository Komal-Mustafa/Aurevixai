"use client";

import React, { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
  className?: string;
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
  label,
  className,
}: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, end, {
        duration: duration / 1000,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, end, duration, count]);

  return (
    <div ref={ref} className={cn("flex flex-col items-center text-center", className)}>
      <div className="flex items-baseline justify-center">
        <motion.span className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-burgundy dark:text-gold">
          {rounded}
        </motion.span>
        {suffix && (
          <span className="font-heading text-3xl md:text-4xl font-bold text-burgundy dark:text-gold ml-1">
            {suffix}
          </span>
        )}
      </div>
      <span className="mt-2 text-sm md:text-base font-medium text-gray-600 dark:text-cream/80">
        {label}
      </span>
    </div>
  );
}
