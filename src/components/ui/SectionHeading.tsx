"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn(
        "flex flex-col gap-4 mb-12",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {label && (
        <motion.div variants={itemVariants} className="flex flex-col gap-2">
          <span className="text-gold font-semibold tracking-wider uppercase text-sm">
            {label}
          </span>
          <div className={cn("h-0.5 bg-gold/50", align === "center" ? "w-12 mx-auto" : "w-12")} />
        </motion.div>
      )}
      
      <motion.h2 
        variants={itemVariants}
        className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark-text dark:text-white"
      >
        {title}
      </motion.h2>
      
      {description && (
        <motion.p 
          variants={itemVariants}
          className="text-gray-600 dark:text-cream/80 text-lg md:text-xl max-w-2xl leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
