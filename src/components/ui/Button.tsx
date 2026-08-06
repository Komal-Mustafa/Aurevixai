"use client";

import React from "react";
import Link from "next/link";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "gold" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  loading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-burgundy text-white hover:bg-burgundy-dark dark:bg-white dark:text-burgundy-dark dark:hover:bg-cream",
  secondary: "bg-gray-100 text-burgundy-dark hover:bg-gray-200 dark:bg-white/10 dark:text-cream dark:hover:bg-white/20",
  gold: "bg-gold text-burgundy-dark hover:brightness-110",
  ghost: "bg-transparent text-burgundy dark:text-cream hover:bg-burgundy/5 dark:hover:bg-white/5",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-burgundy dark:focus:ring-gold disabled:opacity-60 disabled:cursor-not-allowed",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const MotionComponent = motion.button;

  const content = (
    <>
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses} aria-disabled={disabled || loading}>
        {content}
      </Link>
    );
  }

  return (
    <MotionComponent
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={baseClasses}
      disabled={disabled || loading}
      {...(props as any)}
    >
      {content}
    </MotionComponent>
  );
}
