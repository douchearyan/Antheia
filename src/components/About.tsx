import { AnimatedContainer } from "./AnimatedContainer";
import { CheckCircle2 } from "lucide-react";

const HIGHLIGHTS = [
  "Personalised treatment plans tailored to Indian skin",
  "US-FDA cleared, cutting-edge technology",
  "Expert dermatologists with M.D. qualifications",
  "100% safety record across all procedures",
];

export function About() {
  return (
    <section id="about" className="py-28 bg-white relative overflow-hidden">
      {/* Decorative soft blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-amber-100/40 blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl flex flex-col lg:flex-row items-center gap-16 relative z-10">

        {/* Image mosaic */}
        <AnimatedContainer className="flex-1 w-full" delay={0.1}>
          <div className="relative w-full max-w-lg mx-auto lg:mx-0">
            {/* Large image */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&auto=format&fit=crop&q=80"
                alt="Antheia Aesthetics Clinic"
                className="w-full h-full object-cover "
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
            </div>

            {/* Floating mini-card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 flex flex-col items-center gap-1 border border-border w-40">
              <span className="text-4xl font-black text-primary">5K+</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider text-center">
                Happy Patients
              </span>
            </div>

            {/* Small stacked image */}
            <div className="absolute -top-8 -left-8 w-28 h-28 rounded-2xl overflow-hidden shadow-lg border-2 border-white hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&auto=format&fit=crop&q=80"
                alt="Clinic Detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </AnimatedContainer>

        {/* Text content */}
        <AnimatedContainer className="flex-1 space-y-7" delay={0.2}>
          <div>
            <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-3">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-[1.1]">
              Where Science Meets{" "}
              <span className="text-primary">Artistry</span>
            </h2>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            At Antheia Aesthetics, Dehradun, we blend science and artistry to redefine beauty. Our expert team delivers cutting-edge skin &amp; laser treatments, personalised anti-aging therapies, advanced hair growth solutions, and effective slimming treatments.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            With a commitment to excellence, we bring you transformative aesthetic experiences that go beyond the surface — embracing your natural beauty with 100% safety.
          </p>

          {/* Highlights list */}
          <ul className="space-y-3">
            {HIGHLIGHTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-base">{point}</span>
              </li>
            ))}
          </ul>

          {/* Stats row */}
          <div className="flex gap-8 pt-2">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-primary">100%</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">
                Safety Record
              </span>
            </div>
            <div className="w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-4xl font-black text-primary">US-FDA</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">
                Cleared Tech
              </span>
            </div>
            <div className="w-px bg-border" />
            <div className="flex flex-col">
              <span className="text-4xl font-black text-primary">50+</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">
                Treatments
              </span>
            </div>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}
