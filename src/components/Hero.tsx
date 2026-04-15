"use client";

import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { AnimatedContainer } from "./AnimatedContainer";
import Link from "next/link";
import { motion } from "framer-motion";

const STATS = [
  { value: "50+", label: "Treatments" },
  { value: "5000+", label: "Happy Patients" },
  { value: "US-FDA", label: "Cleared Tech" },
  { value: "M.D.", label: "Expert Care" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden"
    >
      {/* Background image layer */}
      <div className="absolute inset-0 -z-30">
        <img
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&auto=format&fit=crop&q=80"
          alt="Luxury aesthetic clinic"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Rich overlay */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#1a0f0a]/85 via-[#2d1810]/75 to-[#1a0f0a]/80" />

      {/* Animated ambient glows */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], x: [0, 40, 0], y: [0, 25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.25, 1], x: [0, -50, 0], y: [0, -35, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-15%] right-[-10%] w-[700px] h-[700px] rounded-full bg-amber-800/20 blur-[140px] -z-10"
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10 max-w-5xl">
        <div className="flex flex-col items-center text-center">

          {/* Badge */}
          <AnimatedContainer delay={0.05}>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-amber-200 text-sm font-semibold mb-8 backdrop-blur-sm">
              <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>Dehradun's Premier Skin &amp; Hair Clinic</span>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse" />
            </div>
          </AnimatedContainer>

          {/* Heading */}
          <AnimatedContainer delay={0.15}>
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter text-white leading-[1.05] mb-6">
              Refine your{" "}
              <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-primary-light to-amber-400">
                natural aesthetic
              </span>
            </h1>
          </AnimatedContainer>

          {/* Subtitle */}
          <AnimatedContainer delay={0.25}>
            <p className="text-lg md:text-xl text-white/75 max-w-2xl mb-10 leading-relaxed font-light">
              We seamlessly combine advanced medical expertise with artistry to offer personalised treatments for skin, hair, and body contouring.
            </p>
          </AnimatedContainer>

          {/* CTAs */}
          <AnimatedContainer
            delay={0.35}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/#treatments"
              className="w-full sm:w-auto bg-primary text-white px-9 py-4 rounded-full font-bold text-lg hover:bg-primary-light transition-all shadow-lg hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
            >
              Explore Treatments
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/#contact"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm text-white border border-white/30 px-9 py-4 rounded-full font-bold text-lg hover:bg-white/20 hover:border-white/50 transition-all flex items-center justify-center"
            >
              Book a Consultation
            </Link>
          </AnimatedContainer>

          {/* Trust badge */}
          <AnimatedContainer delay={0.45} className="mt-8">
            <div className="inline-flex items-center gap-2 text-white/55 text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>US-FDA Cleared Technology &bull; 100% Safety Record &bull; Expert Dermatologists</span>
            </div>
          </AnimatedContainer>

          {/* Stats row */}
          <AnimatedContainer
            delay={0.55}
            className="mt-16 pt-10 border-t border-white/15 w-full max-w-3xl grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1">
                <span className="text-3xl md:text-4xl font-black text-amber-300 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </AnimatedContainer>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
      </motion.div>
    </section>
  );
}
