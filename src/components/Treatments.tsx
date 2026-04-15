"use client";

import { Sparkles, Zap, Activity, Droplet, Sliders, ArrowRight } from "lucide-react";
import { AnimatedContainer } from "./AnimatedContainer";
import Link from "next/link";
import { categoriesList } from "@/data/treatments";

type GradientConfig = { from: string; to: string; icon: string };

const CATEGORY_STYLES: Record<string, GradientConfig> = {
  skin:        { from: "#fef3c7", to: "#fde68a", icon: "#d97706" },
  laser:       { from: "#dbeafe", to: "#bfdbfe", icon: "#2563eb" },
  "anti-aging": { from: "#fce7f3", to: "#fbcfe8", icon: "#be185d" },
  hair:        { from: "#d1fae5", to: "#a7f3d0", icon: "#059669" },
  slimming:    { from: "#ede9fe", to: "#ddd6fe", icon: "#7c3aed" },
};

const iconMap: Record<string, React.ElementType> = {
  skin:        Sparkles,
  laser:       Zap,
  "anti-aging": Activity,
  hair:        Droplet,
  slimming:    Sliders,
};

export function Treatments() {
  return (
    <section id="treatments" className="py-28 relative overflow-hidden" style={{ background: "var(--muted)" }}>
      {/* Soft top/bottom fades */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl relative z-10">
        <AnimatedContainer className="text-center mb-20 max-w-2xl mx-auto">
          <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-3">
            What We Offer
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-[1.1]">
            Treatments Tailored <br className="hidden md:block"/>
            <span className="text-primary">Just For You</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Elevate your skincare routine with specialised treatments designed to address a wide range of concerns safely and effectively.
          </p>
        </AnimatedContainer>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((treatment, i) => {
            const Icon = iconMap[treatment.id] || Sparkles;
            const styles = CATEGORY_STYLES[treatment.id] || {
              from: "#f5efe9",
              to: "#ecddd3",
              icon: "#b87c5a",
            };

            return (
              <AnimatedContainer key={treatment.id} delay={i * 0.08}>
                <Link href={`/treatments/${treatment.id}`} className="block h-full">
                  <div className="group h-full bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-border flex flex-col items-start gap-5 hover:-translate-y-1">
                    {/* Icon background with per-category gradient */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-1 group-hover:scale-110 transition-transform duration-300 shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${styles.from}, ${styles.to})`,
                      }}
                    >
                      <Icon size={26} style={{ color: styles.icon }} strokeWidth={1.8} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {treatment.name}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm line-clamp-3">
                        {treatment.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-primary text-sm font-semibold">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </AnimatedContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
