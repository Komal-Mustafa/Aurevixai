"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); // Hide after 2 seconds for demo purposes
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-burgundy-dark text-white"
        >
          <div className="relative flex items-center justify-center">
            {/* Pulsing Outer Circle */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute w-32 h-32 rounded-full border border-gold/30"
            />
            
            {/* Pulsing Inner Circle */}
            <motion.div
              animate={{
                scale: [0.8, 1.5, 0.8],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute w-24 h-24 rounded-full bg-gold/10"
            />

            {/* Core Logo Dot */}
            <div className="w-4 h-4 rounded-full bg-gold relative z-10 shadow-[0_0_15px_rgba(201,162,39,0.8)]" />
          </div>

          {/* Shimmer Text */}
          <div className="mt-8 relative overflow-hidden">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-heading font-bold text-3xl tracking-[0.2em] text-cream/30"
            >
              AUREVIX
            </motion.h1>
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent opacity-70 mix-blend-overlay"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
