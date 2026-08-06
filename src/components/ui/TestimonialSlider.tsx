"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Aurevix AI fundamentally transformed our data infrastructure. Their AI Strategy consulting gave us a clear roadmap that we executed flawlessly.",
    author: "Elena Rodriguez",
    role: "CEO",
    company: "NexGen Logistics",
  },
  {
    id: 2,
    quote: "The Business Intelligence solution provided by Aurevix reduced our operational costs by 24% in just two quarters. A truly premium service.",
    author: "Marcus Chen",
    role: "CTO",
    company: "FinTech Global",
  },
  {
    id: 3,
    quote: "Unparalleled expertise in AI Automation. They understood our complex workflows and built a system that feels like magic.",
    author: "Sarah Jenkins",
    role: "VP of Operations",
    company: "HealthCore Systems",
  },
  {
    id: 4,
    quote: "When it comes to Decision Intelligence, Aurevix AI is in a league of its own. They turn ambiguity into actionable strategy.",
    author: "David O'Connor",
    role: "Managing Director",
    company: "Vanguard Retail",
  },
  {
    id: 5,
    quote: "The best consulting investment we've made this decade. Aurevix doesn't just talk about AI; they deliver measurable business impact.",
    author: "Aisha Patel",
    role: "Chief Innovation Officer",
    company: "Stellar Manufacturing",
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <div className="overflow-hidden relative min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 md:p-12 bg-white/50 dark:bg-burgundy-dark/50 backdrop-blur-sm rounded-3xl border border-gray-100 dark:border-white/10"
          >
            <Quote className="w-12 h-12 text-gold opacity-50 mb-6" />
            <p className="text-xl md:text-2xl font-medium text-dark-text dark:text-white leading-relaxed mb-8 max-w-3xl">
              "{TESTIMONIALS[currentIndex].quote}"
            </p>
            <div>
              <p className="font-heading font-bold text-burgundy dark:text-gold text-lg">
                {TESTIMONIALS[currentIndex].author}
              </p>
              <p className="text-gray-600 dark:text-cream/70 text-sm">
                {TESTIMONIALS[currentIndex].role}, {TESTIMONIALS[currentIndex].company}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Dots Navigation */}
      <div className="flex justify-center gap-3 mt-8">
        {TESTIMONIALS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={cn(
              "w-2.5 h-2.5 rounded-full transition-all duration-300",
              idx === currentIndex
                ? "bg-gold w-8"
                : "bg-gray-300 dark:bg-white/20 hover:bg-gold/50"
            )}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
