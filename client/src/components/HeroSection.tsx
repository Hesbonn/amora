/*
 * AMORA XPERIENCE — Hero Section
 * Design: Full-screen cinematic luxury image with sequential text reveal
 * Background: AI-generated yacht sunset couple image
 * Text: White on dark overlay, Great Vibes tagline, Playfair headline
 */

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const HERO_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-hero-mn3uka6ffeYkGvVCSyfGee.webp";

export default function HeroSection() {
  const taglineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const delays = [
      { ref: taglineRef, delay: 300 },
      { ref: headlineRef, delay: 700 },
      { ref: subRef, delay: 1100 },
      { ref: ctaRef, delay: 1500 },
    ];
    delays.forEach(({ ref, delay }) => {
      setTimeout(() => {
        if (ref.current) {
          ref.current.style.opacity = "1";
          ref.current.style.transform = "translateY(0)";
        }
      }, delay);
    });
  }, []);

  const scrollToServices = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Great Vibes tagline */}
        <div
          ref={taglineRef}
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <span className="font-great-vibes text-4xl md:text-5xl" style={{ color: "#E7C37A" }}>
            Where Love Becomes Legend
          </span>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mt-4 mb-6" />

        {/* Main headline */}
        <div
          ref={headlineRef}
          style={{
            opacity: 0,
            transform: "translateY(25px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-700 text-white leading-tight tracking-tight">
            Elevating Love Into
            <br />
            <em className="font-playfair font-400 italic" style={{ color: "#F8E6EB" }}>
              Unforgettable Experiences.
            </em>
          </h1>
        </div>

        {/* Subheadline */}
        <div
          ref={subRef}
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <p className="font-poppins font-300 text-base md:text-lg text-white/80 mt-6 max-w-2xl mx-auto leading-relaxed tracking-wide">
            Luxury mobility, curated romance, wellness, and timeless celebrations —
            all in one refined ecosystem.
          </p>
        </div>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <button
            className="btn-amora-primary"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>Plan My Experience</span>
          </button>
          <button
            className="btn-amora-outline"
            onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore Services
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-poppins text-[9px] tracking-[0.2em] uppercase">Discover</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  );
}
