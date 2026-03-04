/*
 * AMORA XPERIENCE — About Section
 * Design: Elegant split layout — editorial text left, cinematic image right
 * Background: Ivory #FFF9F4
 */

import { useRef, useEffect } from "react";
import { Shield, Heart, Star, Eye } from "lucide-react";

const ABOUT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-about-dkWvEPRDkdnHyEx5jFVcQq.webp";

const pillars = [
  { icon: Shield, label: "Privacy & Discretion" },
  { icon: Eye, label: "Attention to Detail" },
  { icon: Heart, label: "Emotional Intelligence" },
  { icon: Star, label: "Professional Execution" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-up").forEach((el) => {
              el.classList.add("visible");
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: "#FFF9F4" }} ref={sectionRef}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Column */}
          <div>
            <div className="fade-up">
              <span className="section-label">Our Story</span>
              <div className="gold-divider-left" />
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl font-600 leading-tight text-[#1A1A1A] mt-2 fade-up fade-up-delay-1">
              More Than Moments —
              <br />
              <em className="font-playfair font-400 italic" style={{ color: "#9B1B3A" }}>
                A Complete Love Ecosystem.
              </em>
            </h2>

            <div className="gold-divider-left fade-up fade-up-delay-2" />

            <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mt-4 fade-up fade-up-delay-2">
              Amora Xperience was born from a singular belief: that love deserves to be celebrated
              with the same care, craft, and intention that defines the world's finest luxury brands.
              We integrate transport, planning, décor, wellness, travel, and community into one
              seamless romantic experience.
            </p>
            <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mt-4 fade-up fade-up-delay-3">
              From the moment you reach out to us, every detail is handled with the precision of
              a world-class concierge and the warmth of a trusted confidant. We don't just plan
              events — we craft memories that endure for a lifetime.
            </p>

            {/* Quote */}
            <div className="mt-8 pl-6 border-l-2 border-[#E7C37A] fade-up fade-up-delay-3">
              <p className="font-great-vibes text-2xl" style={{ color: "#9B1B3A" }}>
                "Every love story is beautiful, but yours should be extraordinary."
              </p>
            </div>

            {/* Pillars */}
            <div className="grid grid-cols-2 gap-4 mt-10 fade-up fade-up-delay-4">
              {pillars.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#F8E6EB" }}
                  >
                    <Icon size={15} style={{ color: "#9B1B3A" }} />
                  </div>
                  <span className="font-poppins text-xs font-500 text-[#1A1A1A] tracking-wide">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 fade-up fade-up-delay-5">
              <button
                className="btn-amora-primary"
                onClick={() => document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span>Discover Our Services</span>
              </button>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative fade-up fade-up-delay-2">
            {/* Decorative gold frame */}
            <div
              className="absolute -top-4 -right-4 w-full h-full border border-[#E7C37A]/40 rounded-none z-0"
              style={{ transform: "translate(12px, 12px)" }}
            />
            <div className="relative z-10 img-zoom-container">
              <img
                src={ABOUT_IMAGE}
                alt="Romantic candlelit rooftop dinner"
                className="w-full object-cover"
                style={{ height: "580px" }}
              />
            </div>
            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -left-6 z-20 px-8 py-6 shadow-2xl"
              style={{ background: "#9B1B3A" }}
            >
              <div className="font-playfair text-4xl font-700 text-white">500+</div>
              <div className="font-poppins text-xs font-400 text-white/80 tracking-widest uppercase mt-1">
                Love Stories Created
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
