"use client";

import { AnimatedContainer } from "./AnimatedContainer";
import { Send, MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="bg-white relative">
      {/* Top gradient accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-amber-400 to-primary" />

      {/* ── Form + Info ── */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl pt-28 pb-20">
        <AnimatedContainer className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-3">
            Reach Out
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-5 tracking-tight leading-[1.1]">
            Begin Your{" "}
            <span className="text-primary">Aesthetic Journey</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ready to meet your best self? Schedule a free consultation with our expert dermatologists today.
          </p>
        </AnimatedContainer>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Contact Form */}
          <AnimatedContainer delay={0.1}>
            <div className="bg-muted p-7 md:p-10 rounded-[2rem] border border-border shadow-sm">
              <h3 className="text-xl font-bold text-foreground mb-1">Send a Message</h3>
              <p className="text-muted-foreground text-sm mb-7">We typically respond within a few hours.</p>
              <form className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all placeholder:text-muted-foreground/50"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-foreground mb-1.5">
                    Service of Interest
                  </label>
                  <select
                    id="service"
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="skin">Skin &amp; Medifacials</option>
                    <option value="laser">Laser Treatments</option>
                    <option value="hair">Hair Restoration</option>
                    <option value="aging">Anti-Aging Therapies</option>
                    <option value="slimming">Slimming &amp; Contouring</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-1.5">
                    Message{" "}
                    <span className="text-muted-foreground font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full bg-white border border-border rounded-xl px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none placeholder:text-muted-foreground/50"
                    placeholder="Tell us about your concerns..."
                  />
                </div>
                <button
                  type="button"
                  className="mt-1 w-full bg-primary text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-dark transition-all shadow-md hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5 text-sm"
                >
                  Request Consultation <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </AnimatedContainer>

          {/* Clinic Info */}
          <AnimatedContainer delay={0.2} className="flex flex-col gap-6">
            <h3 className="text-xl font-bold text-foreground">Clinic Information</h3>

            {/* Info cards */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: MapPin,
                  label: "Location",
                  value: "Shop no. 4, 2nd floor, MJ Tower, Rajpur Rd, Dehradun – 248001",
                  sub: "Landmark: St. Joseph Academy",
                  color: "bg-amber-50 text-amber-600",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+91 63648 57600",
                  href: "tel:+916364857600",
                  color: "bg-blue-50 text-blue-600",
                },
                {
                  icon: Clock,
                  label: "Clinic Hours",
                  value: "10:30 AM – 7:30 PM",
                  sub: "Open All 7 Days",
                  color: "bg-emerald-50 text-emerald-600",
                },
              ].map(({ icon: Icon, label, value, sub, href, color }) => (
                <div key={label} className="flex items-start gap-4 bg-muted rounded-2xl p-4 border border-border">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="font-semibold text-foreground hover:text-primary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-foreground">{value}</p>
                    )}
                    {sub && <p className="text-sm text-primary font-medium mt-0.5">{sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://api.whatsapp.com/send?phone=918218922258"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 bg-[#25D366]/10 hover:bg-[#25D366]/18 border border-[#25D366]/30 rounded-2xl px-5 py-4 transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#25D366] flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-foreground text-sm">Chat on WhatsApp</p>
                <p className="text-xs text-muted-foreground">Quick responses, any time</p>
              </div>
            </a>
          </AnimatedContainer>
        </div>
      </div>

      {/* ── Map Section ── */}
      <div className="bg-foreground">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl py-12 md:py-16">
          <AnimatedContainer>
            {/* Header strip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-primary font-bold tracking-widest uppercase text-xs block mb-1">
                  Find Us
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white">
                  Antheia Aesthetics, Dehradun
                </h3>
                <p className="text-white/50 text-sm mt-1">
                  Shop no. 4, MJ Tower, Rajpur Rd — Near St. Joseph Academy
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="https://maps.google.com/?q=Antheia+Aesthetics+Dehradun"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all"
                >
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
                <a
                  href="tel:+916364857600"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-all"
                >
                  <Phone className="w-4 h-4" /> Call Us
                </a>
              </div>
            </div>

            {/* Map frame */}
            <div
              className="w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
              style={{ height: "420px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.918667554522!2d78.04019297621458!3d30.324209505234907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929285078ce01%3A0xcdafae0afb313dd3!2sAntheia%20Aesthetics%20-%20Skin%2C%20Laser%2C%20Hair%20Clinic%20in%20Dehradun!5e0!3m2!1sen!2sin!4v1704207164998!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Antheia Aesthetics on Google Maps"
              />
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  );
}
