"use client";

import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus("loading");
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <footer className="bg-burgundy-dark relative overflow-hidden text-cream py-16 md:py-24 border-t border-white/10">
      {/* Subtle Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-1 group w-fit">
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                AUREVIX AI
              </span>
              <span className="w-2 h-2 rounded-full bg-gold inline-block mt-1"></span>
            </Link>
            <p className="text-gold font-medium text-sm tracking-wide uppercase">
              Where AI Meets Business Strategy
            </p>
            <p className="text-cream/70 text-sm leading-relaxed mt-2 max-w-xs">
              We deliver premium AI consulting, automation, and decision intelligence solutions for forward-thinking enterprises globally.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-heading text-lg font-semibold text-white relative w-fit">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-cream/70 mt-2">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link href="/solutions" className="hover:text-gold transition-colors">Solutions</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col gap-6">
            <h4 className="font-heading text-lg font-semibold text-white relative w-fit">
              Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-cream/70 mt-2">
              <li><Link href="/services#ai-strategy" className="hover:text-gold transition-colors">AI Strategy</Link></li>
              <li><Link href="/services#business-intelligence" className="hover:text-gold transition-colors">Business Intelligence</Link></li>
              <li><Link href="/services#ai-automation" className="hover:text-gold transition-colors">AI Automation</Link></li>
              <li><Link href="/services#decision-intelligence" className="hover:text-gold transition-colors">Decision Intelligence</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="font-heading text-lg font-semibold text-white relative w-fit">
              Connect
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-gold"></span>
            </h4>
            <div className="flex flex-col gap-2 text-sm text-cream/70 mt-2">
              <p>Email: <a href="mailto:hello@aurevix.ai" className="hover:text-gold transition-colors">hello@aurevix.ai</a></p>
              <p>Location: Global Presence</p>
            </div>
            
            <div className="mt-4">
              <p className="text-sm text-white mb-3 font-medium">Subscribe to our newsletter</p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-md py-2.5 px-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="absolute right-1 top-1 bottom-1 bg-gold hover:bg-gold/90 text-burgundy-dark px-4 rounded text-xs font-semibold transition-colors disabled:opacity-70"
                  >
                    {status === "loading" ? "..." : "Subscribe"}
                  </button>
                </div>
                {status === "success" && <p className="text-green-400 text-xs">Subscribed successfully!</p>}
                {status === "error" && <p className="text-red-400 text-xs">Failed to subscribe.</p>}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-cream/50">
          <p>© 2026 Aurevix AI. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-cream transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
