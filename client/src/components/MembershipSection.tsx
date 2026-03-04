/*
 * AMORA XPERIENCE — Membership Tiers Section
 * Design: Elegant pricing table on deep charcoal background
 * Tiers: Gold, Platinum, Diamond
 */

import { useRef, useEffect } from "react";
import { Check, Crown } from "lucide-react";

const tiers = [
  {
    name: "Gold",
    tagline: "The Beginning of Elegance",
    price: "$299",
    period: "/ month",
    color: "#E7C37A",
    featured: false,
    benefits: [
      "Priority booking (48-hour advance)",
      "10% discount on all services",
      "Monthly curated gift box",
      "Access to member events",
      "Dedicated concierge line",
      "Birthday experience upgrade",
    ],
  },
  {
    name: "Platinum",
    tagline: "Where Luxury Becomes Ritual",
    price: "$599",
    period: "/ month",
    color: "#C0C0C0",
    featured: true,
    benefits: [
      "Priority booking (24-hour advance)",
      "20% discount on all services",
      "Quarterly luxury gift box",
      "Exclusive gala invitations",
      "Personal concierge manager",
      "Complimentary annual experience",
      "Love Academy session included",
      "VIP airport lounge access",
    ],
  },
  {
    name: "Diamond",
    tagline: "The Pinnacle of Amora",
    price: "$1,200",
    period: "/ month",
    color: "#B9F2FF",
    featured: false,
    benefits: [
      "Instant priority booking",
      "30% discount on all services",
      "Monthly bespoke gift curation",
      "Private gala & retreat access",
      "Dedicated 24/7 concierge team",
      "Two complimentary experiences/year",
      "Full Love Academy membership",
      "Private jet & yacht access",
      "Amora City founding member status",
    ],
  },
];

export default function MembershipSection() {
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
    <section id="membership" className="py-24 lg:py-32" style={{ background: "#1A1A1A" }} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">Exclusive Access</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mt-2">
            Membership Tiers
          </h2>
          <p className="font-poppins font-300 text-white/60 text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Join an exclusive community of discerning individuals who believe love deserves the finest.
          </p>
        </div>

        {/* Tiers */}
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative fade-up fade-up-delay-${i + 1} transition-all duration-400 ${
                tier.featured ? "scale-105 md:-mt-4 md:mb-4" : ""
              }`}
              style={{
                background: tier.featured ? "#2C2C2C" : "#232323",
                border: `1px solid ${tier.featured ? tier.color : "rgba(255,255,255,0.08)"}`,
              }}
            >
              {tier.featured && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 font-poppins text-[9px] font-600 tracking-[0.2em] uppercase"
                  style={{ background: "#9B1B3A", color: "#FFF9F4" }}
                >
                  Most Popular
                </div>
              )}

              <div className="p-8">
                {/* Tier header */}
                <div className="flex items-center gap-3 mb-2">
                  <Crown size={18} style={{ color: tier.color }} />
                  <span className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase" style={{ color: tier.color }}>
                    {tier.name}
                  </span>
                </div>
                <h3 className="font-playfair text-2xl font-600 text-white">{tier.tagline}</h3>

                {/* Price */}
                <div className="mt-6 mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-baseline gap-1">
                    <span className="font-playfair text-4xl font-700" style={{ color: tier.color }}>
                      {tier.price}
                    </span>
                    <span className="font-poppins text-sm font-300 text-white/50">{tier.period}</span>
                  </div>
                </div>

                {/* Benefits */}
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: tier.color }} />
                      <span className="font-poppins font-300 text-white/70 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className="w-full py-3.5 font-poppins text-[11px] font-500 tracking-[0.15em] uppercase transition-all duration-300"
                  style={{
                    background: tier.featured ? "#9B1B3A" : "transparent",
                    color: tier.featured ? "#FFF9F4" : tier.color,
                    border: `1px solid ${tier.featured ? "#9B1B3A" : tier.color}`,
                  }}
                  onMouseEnter={(e) => {
                    if (!tier.featured) {
                      (e.target as HTMLButtonElement).style.background = tier.color;
                      (e.target as HTMLButtonElement).style.color = "#1A1A1A";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!tier.featured) {
                      (e.target as HTMLButtonElement).style.background = "transparent";
                      (e.target as HTMLButtonElement).style.color = tier.color;
                    }
                  }}
                  onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Join {tier.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center font-poppins font-300 text-white/40 text-xs mt-8 fade-up">
          All memberships include access to the Amora Foundation community initiatives.
        </p>
      </div>
    </section>
  );
}
