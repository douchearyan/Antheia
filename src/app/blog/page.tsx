"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, ChevronRight } from "lucide-react";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { blogPosts } from "@/data/blogs";

const ALL_CATEGORIES = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  "Skin Care":  { bg: "bg-amber-100",  text: "text-amber-700"  },
  "Hair Care":  { bg: "bg-emerald-100", text: "text-emerald-700" },
  "Anti-Aging": { bg: "bg-rose-100",    text: "text-rose-700"   },
  "Weight Loss":{ bg: "bg-violet-100",  text: "text-violet-700" },
};

function CategoryBadge({ category }: { category: string }) {
  const c = CATEGORY_COLORS[category] ?? { bg: "bg-muted", text: "text-muted-foreground" };
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${c.bg} ${c.text}`}>
      {category}
    </span>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>

      {/* ── Hero Banner ── */}
      <div className="relative bg-foreground overflow-hidden">
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-[80px] translate-y-1/2" />

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl pt-32 pb-20 relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-4">
              Antheia Journal
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[1.05] mb-5">
              Blog &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-primary">
                Insights
              </span>
            </h1>
            <p className="text-lg text-white/60 leading-relaxed">
              Expert guides, treatment breakdowns, and wellness tips — curated by our team of dermatologists.
            </p>
          </div>
        </div>
      </div>

      {/* ── Category Tabs ── */}
      <div className="sticky top-[0px] z-40 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="flex items-center gap-2 overflow-x-auto py-3" style={{ scrollbarWidth: "none" }}>
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:bg-border hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl py-14 md:py-20">

        {/* ── Featured Post ── */}
        {featured && (
          <AnimatedContainer className="mb-14 md:mb-20">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-white rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-2xl hover:shadow-primary/8 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-72 lg:h-full min-h-[280px] overflow-hidden">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/20 lg:to-white/0" />
                <div className="absolute top-5 left-5">
                  <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                    Featured
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-6 lg:py-10 lg:pr-10">
                <div className="flex items-center gap-3 mb-4">
                  <CategoryBadge category={featured.category} />
                  <span className="text-muted-foreground text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {featured.readTime} min read
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-foreground leading-tight mb-4 group-hover:text-primary transition-colors">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-muted">
                  <span className="text-xs text-muted-foreground font-medium">{formatDate(featured.date)}</span>
                  <div className="inline-flex items-center gap-1.5 text-primary text-sm font-bold group-hover:gap-2.5 transition-all">
                    Read Article <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          </AnimatedContainer>
        )}

        {/* ── Posts Grid ── */}
        {rest.length > 0 && (
          <>
            <AnimatedContainer className="mb-8">
              <h2 className="text-xl font-bold text-foreground">
                {activeCategory === "All" ? "All Articles" : activeCategory}
                <span className="ml-2 text-sm font-medium text-muted-foreground">({rest.length})</span>
              </h2>
            </AnimatedContainer>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post, i) => (
                <AnimatedContainer key={post.id} delay={i * 0.06}>
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/8 hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Cover */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <CategoryBadge category={post.category} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-5">
                      <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {post.readTime} min read
                        </span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{formatDate(post.date)}</span>
                      </div>

                      <h3 className="text-base font-bold text-foreground leading-snug line-clamp-3 group-hover:text-primary transition-colors flex-1 mb-4">
                        {post.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-5">
                        {post.excerpt}
                      </p>

                      <div className="mt-auto flex items-center text-primary text-sm font-bold gap-1 group-hover:gap-2 transition-all">
                        Read Full Article
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </a>
                </AnimatedContainer>
              ))}
            </div>
          </>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-muted-foreground text-lg">No articles in this category yet.</p>
          </div>
        )}
      </div>

      {/* ── CTA Banner ── */}
      <div className="bg-foreground mt-4 py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/60 mb-8 text-lg">
            Book a free consultation with our expert dermatologists in Dehradun.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-base hover:bg-primary-dark transition-all shadow-lg hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            Book Consultation <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
