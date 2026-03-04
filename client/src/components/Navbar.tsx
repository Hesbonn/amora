/*
 * AMORA XPERIENCE — Navbar Component
 * Design: Sticky transparent navbar that transitions to ivory on scroll
 * Typography: Poppins 500, 11px, letter-spacing 0.15em uppercase
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Membership", href: "/membership" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/")) {
      window.location.href = href;
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "navbar-scrolled" : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex flex-col leading-none"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <span
              className="font-playfair text-2xl font-bold tracking-wide"
              style={{ color: scrolled ? "#9B1B3A" : "#FFF9F4" }}
            >
              Amora
            </span>
            <span
              className="font-poppins text-[9px] font-500 tracking-[0.25em] uppercase"
              style={{ color: scrolled ? "#E7C37A" : "rgba(231,195,122,0.85)" }}
            >
              Xperience
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`font-poppins text-[11px] font-500 tracking-[0.15em] uppercase transition-all duration-300 relative group ${
                  scrolled ? "text-[#1A1A1A]" : "text-white/90"
                } hover:text-[#E7C37A]`}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E7C37A] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+1234567890"
              className={`hidden md:flex items-center gap-2 font-poppins text-[11px] font-500 tracking-[0.12em] uppercase transition-colors duration-300 ${
                scrolled ? "text-[#9B1B3A]" : "text-white/90"
              } hover:text-[#E7C37A]`}
            >
              <Phone size={13} />
              <span>Concierge</span>
            </a>
            <button
              onClick={() => handleNavClick("/contact")}
              className="hidden md:block btn-amora-primary text-xs py-2.5 px-5"
              style={{ background: scrolled ? "#9B1B3A" : "rgba(155,27,58,0.85)" }}
            >
              <span>Plan My Experience</span>
            </button>
            <button
              className="lg:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X size={22} style={{ color: scrolled ? "#1A1A1A" : "#FFF9F4" }} />
              ) : (
                <Menu size={22} style={{ color: scrolled ? "#1A1A1A" : "#FFF9F4" }} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-400 overflow-hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "rgba(255,249,244,0.98)", backdropFilter: "blur(10px)" }}
      >
        <div className="container py-6 flex flex-col gap-4 border-t border-[#E7C37A]/30">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="font-poppins text-[11px] font-500 tracking-[0.18em] uppercase text-[#1A1A1A] hover:text-[#9B1B3A] transition-colors text-left py-2"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("/contact")}
            className="btn-amora-primary mt-2 self-start text-xs"
          >
            <span>Plan My Experience</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
