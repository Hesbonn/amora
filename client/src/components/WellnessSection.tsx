/*
 * AMORA XPERIENCE — Wellness & Love Academy Section
 * Design: Split layout with wellness image and editorial text
 * Background: Ivory #FFF9F4
 */

import { useRef, useEffect } from "react";
import { Heart, Users, BookOpen, Leaf } from "lucide-react";

const WELLNESS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp";

const programs = [
  { icon: Heart, title: "Relationship Coaching", desc: "Licensed coaches guide couples toward deeper understanding, communication, and lasting connection." },
  { icon: BookOpen, title: "Pre-Marital Counseling", desc: "Prepare for a lifetime together with structured sessions that build a strong foundation." },
  { icon: Users, title: "Couple Retreats", desc: "Immersive multi-day retreats in serene destinations designed to renew and deepen your bond." },
  { icon: Leaf, title: "Intimacy & Wellness Sessions", desc: "Holistic sessions combining mindfulness, yoga, and culinary experiences for total wellbeing." },
];

export default function WellnessSection() {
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
    <section id="wellness" className="py-24 lg:py-32" style={{ background: "#FFF9F4" }} ref={sectionRef}>
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1 fade-up">
            <div className="img-zoom-container">
              <img
                src={WELLNESS_IMAGE}
                alt="Luxury couples spa retreat"
                className="w-full object-cover"
                style={{ height: "560px" }}
              />
            </div>
            {/* Floating quote */}
            <div
              className="absolute -bottom-6 -right-6 z-20 px-8 py-6 shadow-2xl max-w-xs"
              style={{ background: "#FFF9F4", border: "1px solid #E7C37A" }}
            >
              <p className="font-great-vibes text-2xl leading-snug" style={{ color: "#9B1B3A" }}>
                "Love is built intentionally."
              </p>
              <div className="gold-divider-left mt-3 mb-0" style={{ marginBottom: 0 }} />
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <div className="fade-up">
              <span className="section-label">Love Academy</span>
              <div className="gold-divider-left" />
            </div>
            <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] leading-tight mt-2 fade-up fade-up-delay-1">
              Love Is Built
              <br />
              <em className="font-playfair font-400 italic" style={{ color: "#9B1B3A" }}>
                Intentionally.
              </em>
            </h2>
            <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mt-5 fade-up fade-up-delay-2">
              The Amora Love Academy is a sanctuary for couples who believe that a great relationship
              is not found — it is cultivated. Our licensed therapists, coaches, and wellness experts
              work alongside you to strengthen every dimension of your connection.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-5 fade-up fade-up-delay-3">
              {programs.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "#F8E6EB" }}
                  >
                    <Icon size={16} style={{ color: "#9B1B3A" }} />
                  </div>
                  <div>
                    <h4 className="font-playfair text-base font-600 text-[#1A1A1A]">{title}</h4>
                    <p className="font-poppins font-300 text-[#2C2C2C]/70 text-xs leading-relaxed mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 fade-up fade-up-delay-4">
              <button
                className="btn-amora-primary"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <span>Enter Love Academy</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
