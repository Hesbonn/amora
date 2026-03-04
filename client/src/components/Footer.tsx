/*
 * AMORA XPERIENCE — Footer Component
 * Design: Dark charcoal background with subtle gold accents
 * Structure: Logo + tagline | Organized quick links sections | Contact info
 */

import { Phone, Mail, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith("/")) {
      window.location.href = href;
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const exploreLinks = [
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
  ];

  const communityLinks = [
    { label: "About Us", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Amora Foundation", href: "#foundation" },
  ];

  const membershipLinks = [
    { label: "Membership Tiers", href: "/membership" },
    { label: "Love Academy", href: "#wellness" },
    { label: "Exclusive Events", href: "#membership" },
    { label: "VIP Benefits", href: "/membership" },
  ];

  const supportLinks = [
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "#" },
  ];

  return (
    <footer style={{ background: "#1A1A1A" }}>
      {/* Top border */}
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, #E7C37A, transparent)" }} />

      <div className="container py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div>
            <div className="mb-6">
              <span className="font-playfair text-3xl font-700 text-white block">Amora</span>
              <span
                className="font-poppins text-[9px] font-500 tracking-[0.3em] uppercase block mt-0.5"
                style={{ color: "#E7C37A" }}
              >
                Xperience
              </span>
            </div>
            <div className="h-px w-12 mb-6" style={{ background: "#E7C37A" }} />
            <p className="font-poppins font-300 text-white/60 text-xs leading-relaxed mb-6">
              A world-class luxury romantic lifestyle brand dedicated to elevating love into unforgettable, timeless experiences.
            </p>
            <p className="font-great-vibes text-lg" style={{ color: "#E7C37A" }}>
              Where Love Becomes Legend
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: Instagram, href: "#" },
                { icon: Facebook, href: "#" },
                { icon: Youtube, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:bg-[#9B1B3A]"
                  style={{ border: "1px solid rgba(231,195,122,0.3)", color: "rgba(255,255,255,0.5)" }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h4
              className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase mb-5"
              style={{ color: "#E7C37A" }}
            >
              Explore
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-poppins font-300 text-sm text-white/60 hover:text-white transition-colors relative group text-left"
                  >
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-[#E7C37A] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Column */}
          <div>
            <h4
              className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase mb-5"
              style={{ color: "#E7C37A" }}
            >
              Community
            </h4>
            <ul className="space-y-3">
              {communityLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-poppins font-300 text-sm text-white/60 hover:text-white transition-colors relative group text-left"
                  >
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-[#E7C37A] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Membership Column */}
          <div>
            <h4
              className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase mb-5"
              style={{ color: "#E7C37A" }}
            >
              Membership
            </h4>
            <ul className="space-y-3">
              {membershipLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-poppins font-300 text-sm text-white/60 hover:text-white transition-colors relative group text-left"
                  >
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-[#E7C37A] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact Column */}
          <div>
            <h4
              className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase mb-5"
              style={{ color: "#E7C37A" }}
            >
              Support
            </h4>
            <ul className="space-y-3 mb-8">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-poppins font-300 text-sm text-white/60 hover:text-white transition-colors relative group text-left"
                  >
                    <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-px bg-[#E7C37A] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Quick Contact */}
            <div>
              <h4
                className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase mb-3"
                style={{ color: "#E7C37A" }}
              >
                Contact
              </h4>
              <div className="space-y-2">
                <a
                  href="tel:+18002667297"
                  className="flex items-center gap-2 font-poppins font-300 text-xs text-white/60 hover:text-white transition-colors"
                >
                  <Phone size={12} style={{ color: "#E7C37A" }} />
                  <span>+1 (800) AMORA-XP</span>
                </a>
                <a
                  href="mailto:concierge@amoraxperience.com"
                  className="flex items-center gap-2 font-poppins font-300 text-xs text-white/60 hover:text-white transition-colors"
                >
                  <Mail size={12} style={{ color: "#E7C37A" }} />
                  <span>Concierge</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-poppins font-300 text-white/30 text-xs">
            © {new Date().getFullYear()} Amora Xperience. All rights reserved.
          </p>
          <div className="flex gap-6 flex-wrap justify-center">
            {[
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Policy", href: "#" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="font-poppins font-300 text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
