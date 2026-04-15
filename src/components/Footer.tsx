import Link from "next/link";
import { MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      {/* Top gradient accent */}
      <div className="h-1 bg-gradient-to-r from-primary via-amber-400 to-primary" />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-1">
            <div>
              <span className="font-black text-2xl tracking-tighter text-white">
                Antheia<span className="text-primary">.</span>
              </span>
              <p className="mt-3 text-sm text-white/55 leading-relaxed max-w-xs">
                Dermatologist &amp; Hair &amp; Skin Clinic in Dehradun. Blending science and artistry to redefine your natural beauty.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all"
              >
                {/* Instagram icon SVG */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=918218922258"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#25D366] hover:text-white transition-all"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Visit */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">Visit Us</h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-white/55 text-sm">
                <MapPin className="text-primary shrink-0 mt-0.5" size={16} />
                <span>Shop no. 4, 2nd floor, MJ Tower, Rajpur Rd, Dehradun - 248001</span>
              </li>
              <li className="flex items-center gap-3 text-white/55 text-sm">
                <Phone className="text-primary shrink-0" size={16} />
                <a href="tel:+916364857600" className="hover:text-primary transition-colors">
                  +91 63648 57600
                </a>
              </li>
            </ul>
          </div>

          {/* Treatments */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">Treatments</h3>
            <ul className="flex flex-col gap-2">
              {[
                "Skin & Medifacials",
                "Laser Hair Removal",
                "Anti-Aging & Botox",
                "Hair Restoration",
                "Slimming & Contouring",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#treatments"
                    className="text-sm text-white/55 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-white text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              {["Home", "About Us", "Blog", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/55 hover:text-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/35">
            &copy; {new Date().getFullYear()} Antheia Aesthetics. All rights reserved.
          </p>
          <p className="text-sm text-white/35">Designed for Beauty &amp; Wellness</p>
        </div>
      </div>
    </footer>
  );
}
