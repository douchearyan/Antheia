"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatedContainer } from "./AnimatedContainer";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1800&auto=format&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=200&auto=format&fit=crop&q=60",
    title: "Premium Clinic Ambiance",
    subtitle: "Designed for comfort and elegance",
    tag: "Our Space",
  },
  {
    src: "https://images.unsplash.com/photo-1713085085470-fba013d67e65?q=80&w=1800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    thumb: "https://images.unsplash.com/photo-1713085085470-fba013d67e65?q=80&w=200&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "State-of-the-art Technology",
    subtitle: "US-FDA cleared equipment",
    tag: "Technology",
  },
  {
    src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=200&auto=format&fit=crop&q=60",
    title: "Comfortable Treatment Rooms",
    subtitle: "Your serenity is our priority",
    tag: "Comfort",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1800&auto=format&fit=crop&q=85",
    thumb: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200&auto=format&fit=crop&q=60",
    title: "Expert Aesthetic Care",
    subtitle: "Trusted by 5,000+ patients",
    tag: "Expert Care",
  },
];

const AUTOPLAY_MS = 4500;

export function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = SLIDES.length;

  const goTo = useCallback((idx: number) => {
    setCurrent((idx + total) % total);
    setProgress(0);
  }, [total]);

  const prev = () => goTo(current - 1);
  const next = useCallback(() => goTo(current + 1), [current, goTo]);

  // Auto-play + progress bar
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
    if (!isPlaying) return;

    setProgress(0);
    const startTime = Date.now();

    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min((elapsed / AUTOPLAY_MS) * 100, 100));
    }, 50);

    timerRef.current = setTimeout(() => {
      next();
    }, AUTOPLAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [current, isPlaying, next]);

  return (
    <section className="bg-[#0f0a07] py-0 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-16 md:py-24">

        {/* Section header */}
        <AnimatedContainer className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-3">
              Our Space
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-[1.1]">
              A Glimpse Inside <span className="text-primary">Antheia</span>
            </h2>
          </div>
          {/* Play/Pause + counter */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-white/40 text-sm font-mono">
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              onClick={() => setIsPlaying((v) => !v)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          </div>
        </AnimatedContainer>

        {/* Main slide */}
        <AnimatedContainer delay={0.1} className="relative">
          <div
            className="relative w-full overflow-hidden rounded-2xl md:rounded-[2rem] shadow-2xl shadow-black/50"
            style={{ aspectRatio: "16/7" }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-opacity duration-700"
                style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? "auto" : "none" }}
              >
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                />
                {/* Dark gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

                {/* Slide content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 lg:p-14">
                  <span className="inline-block bg-primary/90 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 md:mb-4">
                    {slide.tag}
                  </span>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-white/65 text-sm md:text-base font-medium">{slide.subtitle}</p>
                </div>
              </div>
            ))}

            {/* Arrow buttons – overlaid */}
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 hidden md:flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/30 backdrop-blur-sm border border-white/20 hidden md:flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          {/* Progress bars */}
          <div className="flex gap-1.5 mt-4">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className="relative flex-1 h-0.5 rounded-full bg-white/15 overflow-hidden"
              >
                <div
                  className="absolute left-0 top-0 h-full bg-primary rounded-full transition-none"
                  style={{
                    width: i === current ? `${progress}%` : i < current ? "100%" : "0%",
                    transition: i === current ? "none" : "width 0.3s ease",
                  }}
                />
              </button>
            ))}
          </div>
        </AnimatedContainer>

        {/* Thumbnail strip */}
        <AnimatedContainer delay={0.2} className="mt-5 grid grid-cols-4 gap-2 md:gap-3">
          {SLIDES.map((slide, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={slide.title}
              className={`relative overflow-hidden rounded-xl aspect-video transition-all duration-300 ${
                i === current
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-[#0f0a07] opacity-100"
                  : "opacity-40 hover:opacity-70"
              }`}
            >
              <img
                src={slide.thumb}
                alt={slide.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-1.5 left-2 right-2 text-white text-[10px] font-bold leading-tight hidden sm:block truncate">
                {slide.title}
              </span>
            </button>
          ))}
        </AnimatedContainer>
      </div>
    </section>
  );
}
