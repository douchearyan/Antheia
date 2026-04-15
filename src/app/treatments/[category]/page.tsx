import { treatmentsData, categoriesList } from "@/data/treatments";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Sparkles, Zap, Activity, Droplet, Sliders, ChevronRight, PhoneCall, CheckCircle2 } from "lucide-react";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import type { Metadata } from "next";

/* ── Static metadata per category ── */
const CATEGORY_META: Record<string, {
  tagline: string;
  heroImage: string;
  color: { from: string; to: string; accent: string; badge: string; badgeText: string };
  icon: React.ElementType;
  benefits: string[];
}> = {
  skin: {
    tagline: "Luminous results, clinically proven.",
    heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1800&auto=format&fit=crop&q=85",
    color: { from: "#fef3c7", to: "#fde68a", accent: "#d97706", badge: "bg-amber-100", badgeText: "text-amber-700" },
    icon: Sparkles,
    benefits: ["Personalised for Indian skin tones", "Zero downtime options available", "US-FDA cleared technology"],
  },
  laser: {
    tagline: "Precision targeting, permanent results.",
    heroImage: "https://images.unsplash.com/photo-1616394584738-fc6e612e71c9?w=1800&auto=format&fit=crop&q=85",
    color: { from: "#dbeafe", to: "#bfdbfe", accent: "#2563eb", badge: "bg-blue-100", badgeText: "text-blue-700" },
    icon: Zap,
    benefits: ["Latest diode & Nd:YAG lasers", "Safe for all skin types", "Long-lasting hair reduction"],
  },
  "anti-aging": {
    tagline: "Turn back time, naturally.",
    heroImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1800&auto=format&fit=crop&q=85",
    color: { from: "#fce7f3", to: "#fbcfe8", accent: "#be185d", badge: "bg-rose-100", badgeText: "text-rose-700" },
    icon: Activity,
    benefits: ["Expert-administered injectables", "Natural-looking results", "Minimal recovery time"],
  },
  hair: {
    tagline: "Restore, revitalise, regrow.",
    heroImage: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1800&auto=format&fit=crop&q=85",
    color: { from: "#d1fae5", to: "#a7f3d0", accent: "#059669", badge: "bg-emerald-100", badgeText: "text-emerald-700" },
    icon: Droplet,
    benefits: ["PRP & growth factor therapy", "Non-surgical scalp solutions", "Visible results from session 3"],
  },
  slimming: {
    tagline: "Sculpt your confidence.",
    heroImage: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1800&auto=format&fit=crop&q=85",
    color: { from: "#ede9fe", to: "#ddd6fe", accent: "#7c3aed", badge: "bg-violet-100", badgeText: "text-violet-700" },
    icon: Sliders,
    benefits: ["Non-invasive fat reduction", "Customised body contouring plans", "No surgery, no downtime"],
  },
};

const DEFAULT_META = {
  tagline: "Advanced care, beautiful results.",
  heroImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1800&auto=format&fit=crop&q=85",
  color: { from: "#f5efe9", to: "#ecddd3", accent: "#b87c5a", badge: "bg-amber-100", badgeText: "text-amber-700" },
  icon: Sparkles,
  benefits: ["Expert dermatologist care", "US-FDA cleared technology", "100% safety record"],
};

export function generateStaticParams() {
  return categoriesList.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = treatmentsData[category];
  if (!data) return {};
  return {
    title: `${data.name} | Antheia Aesthetics Dehradun`,
    description: data.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = treatmentsData[category];
  if (!data) notFound();

  const meta = CATEGORY_META[category] ?? DEFAULT_META;
  const Icon = meta.icon;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>

      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden bg-foreground">
        {/* BG image */}
        <img
          src={meta.heroImage}
          alt={data.name}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/80 to-foreground/70" />
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
          style={{ background: meta.color.accent }}
        />

        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl pt-32 pb-16">
          {/* Breadcrumb */}
          <Link
            href="/#treatments"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> All Treatments
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              {/* Icon + badge */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${meta.color.from}, ${meta.color.to})` }}
                >
                  <Icon className="w-6 h-6" style={{ color: meta.color.accent }} strokeWidth={1.8} />
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${meta.color.badge} ${meta.color.badgeText}`}
                >
                  {data.treatments.length} Treatments
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-[1.05] mb-4">
                {data.name}
              </h1>
              <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
                {meta.tagline}
              </p>
            </div>

            {/* Benefit chips */}
            <ul className="flex flex-col gap-2 shrink-0">
              {meta.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-white/70 text-sm">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: meta.color.accent }} />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Description strip */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <p className="text-white/55 leading-relaxed max-w-3xl text-base">
              {data.description}
            </p>
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block col-span-1">
            <div className="sticky top-24 flex flex-col gap-4">
              {/* Category nav */}
              <div className="bg-white rounded-2xl border border-border p-4 shadow-sm">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 px-2">
                  All Categories
                </p>
                <nav className="flex flex-col gap-0.5">
                  {categoriesList.map((cat) => {
                    const CatIcon = CATEGORY_META[cat.id]?.icon ?? Sparkles;
                    const isActive = cat.id === category;
                    return (
                      <Link
                        key={cat.id}
                        href={`/treatments/${cat.id}`}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? "text-white shadow-sm"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        style={isActive ? { background: meta.color.accent } : {}}
                      >
                        <CatIcon className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                        <span className="flex-1">{cat.name}</span>
                        {isActive && <ChevronRight className="w-3 h-3 opacity-70" />}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Book CTA card */}
              <div
                className="rounded-2xl p-5 text-white"
                style={{ background: `linear-gradient(135deg, ${meta.color.accent}, #1a0f0a)` }}
              >
                <p className="font-bold text-sm mb-1">Ready to begin?</p>
                <p className="text-white/70 text-xs mb-4 leading-relaxed">
                  Book a free consultation with our expert dermatologists.
                </p>
                <Link
                  href="/#contact"
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all"
                >
                  <PhoneCall className="w-4 h-4" /> Book Consultation
                </Link>
              </div>
            </div>
          </aside>

          {/* ── Treatment Cards ── */}
          <div className="col-span-1 lg:col-span-3">
            {/* Mobile category scroller */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-4 mb-6" style={{ scrollbarWidth: "none" }}>
              {categoriesList.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/treatments/${cat.id}`}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    cat.id === category
                      ? "text-white shadow-md"
                      : "bg-muted text-muted-foreground hover:bg-border"
                  }`}
                  style={cat.id === category ? { background: meta.color.accent } : {}}
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* Count + heading */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-foreground">
                  {data.name}
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  {data.treatments.length} treatments available
                </p>
              </div>
              <Link
                href="/#contact"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-white px-5 py-2.5 rounded-full shadow-md hover:opacity-90 transition-all"
                style={{ background: meta.color.accent }}
              >
                <PhoneCall className="w-4 h-4" /> Book Now
              </Link>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              {data.treatments.map((tmt, idx) => (
                <AnimatedContainer key={tmt.id} delay={idx * 0.05}>
                  <div className="group relative bg-white rounded-2xl p-6 border border-border shadow-sm hover:shadow-xl hover:shadow-black/8 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                    {/* Number badge */}
                    <div
                      className="absolute top-5 right-5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black opacity-60"
                      style={{
                        background: `linear-gradient(135deg, ${meta.color.from}, ${meta.color.to})`,
                        color: meta.color.accent,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    {/* Icon dot */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${meta.color.from}, ${meta.color.to})` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: meta.color.accent }} strokeWidth={1.8} />
                    </div>

                    <h3 className="text-base md:text-lg font-bold text-foreground mb-2 leading-snug pr-8">
                      {tmt.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                      {tmt.description}
                    </p>

                    {/* Book link */}
                    <Link
                      href="/#contact"
                      className="mt-4 inline-flex items-center gap-1 text-xs font-bold transition-all"
                      style={{ color: meta.color.accent }}
                    >
                      Book this treatment
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </AnimatedContainer>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-10 lg:hidden">
              <Link
                href="/#contact"
                className="flex items-center justify-center gap-2 w-full text-white font-bold py-4 rounded-2xl shadow-lg hover:opacity-90 transition-all"
                style={{ background: meta.color.accent }}
              >
                <PhoneCall className="w-5 h-5" /> Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Cross-links strip ── */}
      <div className="border-t border-border bg-white py-10 md:py-14">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">
            Explore Other Treatments
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {categoriesList
              .filter((c) => c.id !== category)
              .map((cat) => {
                const CatMeta = CATEGORY_META[cat.id] ?? DEFAULT_META;
                const CatIcon = CatMeta.icon;
                return (
                  <Link
                    key={cat.id}
                    href={`/treatments/${cat.id}`}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-border bg-muted hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all text-center group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ background: `linear-gradient(135deg, ${CatMeta.color.from}, ${CatMeta.color.to})` }}
                    >
                      <CatIcon className="w-5 h-5" style={{ color: CatMeta.color.accent }} strokeWidth={1.8} />
                    </div>
                    <span className="text-xs font-semibold text-foreground leading-tight">{cat.name}</span>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
