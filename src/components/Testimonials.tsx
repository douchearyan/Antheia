"use client";

import { AnimatedContainer } from "./AnimatedContainer";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Priya S.",
    service: "Laser Hair Removal",
    feedback:
      "The level of care and professionalism at Antheia is unmatched. I saw results from my very first session, and the staff made sure I was completely comfortable throughout the entire process.",
    rating: 5,
    avatar: "P",
    gradient: "from-amber-400 to-orange-500",
  },
  {
    name: "Rahul M.",
    service: "PRP Hair Treatment",
    feedback:
      "I was struggling with severe hair fall for years. The personalised PRP treatment plan they designed for me not only stopped the fall but I'm seeing genuine regrowth. Truly life-changing.",
    rating: 5,
    avatar: "R",
    gradient: "from-primary to-primary-dark",
  },
  {
    name: "Anjali K.",
    service: "Medifacial & Chemical Peels",
    feedback:
      "Antheia Aesthetics feels more like a premium wellness retreat than a clinic. My skin has never looked more radiant. The doctors here really know what works for Indian skin types.",
    rating: 5,
    avatar: "A",
    gradient: "from-rose-400 to-pink-600",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: "var(--muted)" }}>
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(184,124,90,0.12) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <AnimatedContainer className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-3">
            Real Patients. Real Results.
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight leading-[1.1]">
            Stories of{" "}
            <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hear directly from patients whose lives and confidence we've helped transform.
          </p>
        </AnimatedContainer>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <AnimatedContainer key={i} delay={i * 0.12}>
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-border h-full flex flex-col relative group hover:shadow-xl hover:shadow-primary/8 hover:-translate-y-1 transition-all duration-300">
                {/* Large decorative quote */}
                <div className="absolute top-6 right-7 text-7xl font-serif text-border leading-none select-none group-hover:text-primary/10 transition-colors">
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/80 leading-relaxed mb-8 flex-grow text-base relative z-10">
                  "{t.feedback}"
                </p>

                {/* Author */}
                <div className="mt-auto flex items-center gap-4 pt-6 border-t border-muted">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-black text-lg shadow-inner shrink-0`}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{t.name}</h4>
                    <span className="text-sm font-medium text-primary">{t.service}</span>
                  </div>
                </div>
              </div>
            </AnimatedContainer>
          ))}
        </div>

        {/* Google rating badge */}
        <AnimatedContainer delay={0.4} className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-sm border border-border">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="w-px h-6 bg-border" />
            <span className="text-foreground font-bold">4.9 / 5</span>
            <span className="text-muted-foreground text-sm">on Google Reviews</span>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}
