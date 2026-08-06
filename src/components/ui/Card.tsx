"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface CardProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
  href?: string;
}

export default function Card({
  icon,
  title,
  description,
  className,
  children,
  href,
}: CardProps) {
  const content = (
    <div className={cn(
      "relative h-full bg-white/70 dark:bg-burgundy-dark/40 backdrop-blur-md border border-gray-100 dark:border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden transition-all duration-300",
      "hover:shadow-xl hover:shadow-burgundy/5 dark:hover:shadow-black/30",
      className
    )}>
      {/* Gold Accent Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold/40 via-gold to-gold/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
      
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-burgundy/5 dark:bg-white/5 flex items-center justify-center text-burgundy dark:text-gold mb-6">
          {icon}
        </div>
      )}
      
      <h3 className="font-heading text-xl font-bold text-dark-text dark:text-white mb-3">
        {title}
      </h3>
      
      {description && (
        <p className="text-gray-600 dark:text-cream/70 text-sm leading-relaxed mb-4">
          {description}
        </p>
      )}
      
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full group">
        <motion.div
          whileHover={{ y: -5 }}
          className="h-full"
        >
          {content}
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="h-full group"
    >
      {content}
    </motion.div>
  );
}
