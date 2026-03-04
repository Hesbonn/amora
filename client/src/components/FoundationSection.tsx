/*
 * AMORA XPERIENCE — Amora Foundation / Social Impact Section
 * Design: Full-width parallax image with overlay content
 * Background: Dark overlay on a warm photography image
 */

import { useRef, useEffect } from "react";
import { Heart, Users, Handshake, Globe } from "lucide-react";

const initiatives = [
  { icon: Heart, title: "Family Restoration Projects", desc: "Rebuilding bonds and creating healing experiences for families in need." },
  { icon: Users, title: "Underprivileged Family Experiences", desc: "Gifting curated romantic and family experiences to those who deserve them most." },
  { icon: Handshake, title: "CSR Partnerships", desc: "Collaborating with corporations to fund meaningful social impact programs." },
  { icon: Globe, title: "Community Love Initiatives", desc: "Spreading the Amora philosophy of intentional love across communities worldwide." },
];

export default function FoundationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".fade-up").forEach((el) => el.classList.add("visible"));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="foundation"
      className="py-24 lg:py-32 relative"
      style={{
        backgroundImage: "url(https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&q=80)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
      ref={sectionRef}
    >
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.88)" }} />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="fade-up">
              <span className="section-label">Amora Foundation</span>
              <div className="gold-divider-left" />
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white leading-tight mt-2 fade-up fade-up-delay-1">
              Love Beyond
              <br />
              <em className="font-playfair font-400 italic" style={{ color: "#E7C37A" }}>
                Walls.
              </em>
            </h2>
            <p className="font-poppins font-300 text-white/70 leading-[1.9] text-base mt-5 fade-up fade-up-delay-2">
              The Amora Foundation is our commitment to ensuring that the transformative power of
              love is not a privilege reserved for the few. We believe every family deserves moments
              of joy, connection, and healing — regardless of circumstance.
            </p>
            <p className="font-poppins font-300 text-white/70 leading-[1.9] text-base mt-4 fade-up fade-up-delay-3">
              Through strategic partnerships, community programs, and the generosity of our members,
              we are building a world where love is truly accessible to all.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 fade-up fade-up-delay-3">
              {[
                { value: "1,200+", label: "Families Supported" },
                { value: "45", label: "CSR Partners" },
                { value: "18", label: "Countries Reached" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-playfair text-3xl font-700" style={{ color: "#E7C37A" }}>{value}</div>
                  <div className="font-poppins text-[10px] font-400 text-white/50 tracking-widest uppercase mt-1">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 fade-up fade-up-delay-4">
              <button
                className="btn-amora-outline"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Support the Foundation
              </button>
            </div>
          </div>

          {/* Initiatives */}
          <div className="grid sm:grid-cols-2 gap-5 fade-up fade-up-delay-2">
            {initiatives.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 transition-all duration-300 hover:border-[#E7C37A]/50"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-4"
                  style={{ background: "rgba(155,27,58,0.3)", border: "1px solid rgba(155,27,58,0.5)" }}
                >
                  <Icon size={16} style={{ color: "#E7C37A" }} />
                </div>
                <h4 className="font-playfair text-base font-600 text-white mb-2">{title}</h4>
                <p className="font-poppins font-300 text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
