"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { categoriesList } from "@/data/treatments";

const NAV_LINKS = [
  { name: "Home", href: "/#home" },
  { name: "About Us", href: "/#about" },
  { name: "Blog", href: "/blog" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileTreatmentsOpen, setIsMobileTreatmentsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setIsMobileMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-border py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between gap-4">

          {/* ── Logo ── */}
          <Link
            href="/#home"
            className={cn(
              "text-2xl font-black tracking-tighter shrink-0 transition-colors",
              isScrolled ? "text-foreground" : "text-white"
            )}
          >
            Antheia<span className="text-primary">.</span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/#home"
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary",
                isScrolled ? "text-muted-foreground" : "text-white/80 hover:bg-white/10"
              )}
            >
              Home
            </Link>

            {/* Treatments dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary",
                  isScrolled ? "text-muted-foreground" : "text-white/80 hover:bg-white/10",
                  isDropdownOpen && "text-primary"
                )}
              >
                Treatments
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200 opacity-70",
                    isDropdownOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-border p-1.5 overflow-hidden"
                  >
                    {categoriesList.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/treatments/${cat.id}`}
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-primary rounded-xl transition-colors font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.slice(1).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary",
                  isScrolled ? "text-muted-foreground" : "text-white/80 hover:bg-white/10"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden md:flex shrink-0">
            <Link
              href="/#contact"
              className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5"
            >
              Book Consultation
            </Link>
          </div>

          {/* ── Mobile Toggle ── */}
          <button
            className={cn(
              "md:hidden p-2 rounded-xl transition-all",
              isScrolled
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
            )}
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Nav ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col px-5 py-5 gap-1">
              {/* Home */}
              <Link
                href="/#home"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
              >
                Home
              </Link>

              {/* Treatments accordion */}
              <div>
                <button
                  onClick={() => setIsMobileTreatmentsOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
                >
                  Treatments
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      isMobileTreatmentsOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {isMobileTreatmentsOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-4 mt-1"
                    >
                      <div className="border-l-2 border-primary/20 pl-3 flex flex-col gap-0.5 pb-2">
                        {categoriesList.map((cat) => (
                          <Link
                            key={cat.id}
                            href={`/treatments/${cat.id}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="px-3 py-2.5 text-sm text-muted-foreground hover:text-primary rounded-lg hover:bg-muted transition-colors font-medium"
                          >
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Other links */}
              {NAV_LINKS.slice(1).map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile CTA */}
              <div className="mt-3 pt-3 border-t border-border">
                <Link
                  href="/#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full bg-primary text-white text-center px-6 py-3.5 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
                >
                  Book Consultation
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
