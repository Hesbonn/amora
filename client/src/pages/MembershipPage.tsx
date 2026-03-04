/*
 * AMORA XPERIENCE — Membership Detail Page
 * Comprehensive membership information and tier comparison
 * Feature: Interactive side-by-side comparison tool
 */

import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Check, Crown, Heart, Zap, ChevronDown, ChevronUp } from "lucide-react";

const tiers = [
  {
    name: "Gold",
    tagline: "The Beginning of Elegance",
    price: "$299",
    period: "/ month",
    color: "#E7C37A",
    icon: Heart,
    featured: false,
    description: "Perfect for those beginning their Amora journey. Experience the foundation of luxury service.",
    benefits: [
      "Priority booking (48-hour advance)",
      "10% discount on all services",
      "Monthly curated gift box",
      "Access to member events",
      "Dedicated concierge line",
      "Birthday experience upgrade",
      "Exclusive member newsletter",
      "Community forum access",
    ],
    cta: "Start with Gold",
  },
  {
    name: "Platinum",
    tagline: "Where Luxury Becomes Ritual",
    price: "$599",
    period: "/ month",
    color: "#C0C0C0",
    icon: Crown,
    featured: true,
    description: "Our most popular tier. Designed for those who demand excellence in every experience.",
    benefits: [
      "Priority booking (24-hour advance)",
      "20% discount on all services",
      "Quarterly luxury gift box",
      "Exclusive gala invitations",
      "Personal concierge manager",
      "Complimentary annual experience",
      "Love Academy session included",
      "VIP airport lounge access",
      "Priority customer support",
      "Exclusive member retreats",
    ],
    cta: "Join Platinum",
  },
  {
    name: "Diamond",
    tagline: "The Pinnacle of Amora",
    price: "$1,200",
    period: "/ month",
    color: "#B9F2FF",
    icon: Zap,
    featured: false,
    description: "Our most exclusive tier. For those who accept nothing less than perfection.",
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
      "Personal lifestyle manager",
      "Custom experience design",
      "VIP worldwide network access",
    ],
    cta: "Become Diamond",
  },
];

const comparisonFeatures = [
  { feature: "Booking Priority", gold: "48 hours", platinum: "24 hours", diamond: "Instant", category: "Booking" },
  { feature: "Service Discount", gold: "10%", platinum: "20%", diamond: "30%", category: "Pricing" },
  { feature: "Gift Box", gold: "Monthly", platinum: "Quarterly", diamond: "Monthly (Bespoke)", category: "Perks" },
  { feature: "Concierge Manager", gold: "Shared", platinum: "Personal", diamond: "Dedicated Team", category: "Support" },
  { feature: "Complimentary Experiences", gold: "Birthday only", platinum: "1 annual", diamond: "2 annual", category: "Benefits" },
  { feature: "Love Academy", gold: "Paid access", platinum: "1 session", diamond: "Full membership", category: "Wellness" },
  { feature: "VIP Events", gold: "Limited", platinum: "Exclusive", diamond: "Private", category: "Events" },
  { feature: "24/7 Support", gold: "No", platinum: "Yes", diamond: "Yes", category: "Support" },
  { feature: "Airport Lounge", gold: "No", platinum: "Yes", diamond: "Yes", category: "Travel" },
  { feature: "Jet/Yacht Access", gold: "No", platinum: "No", diamond: "Yes", category: "Luxury" },
];

const categories = ["All", "Booking", "Pricing", "Perks", "Support", "Benefits", "Wellness", "Events", "Travel", "Luxury"];

export default function MembershipPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedTiers, setSelectedTiers] = useState<string[]>(["Platinum", "Diamond"]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState("All");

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

  const toggleTierSelection = (tierName: string) => {
    setSelectedTiers((prev) =>
      prev.includes(tierName)
        ? prev.filter((t) => t !== tierName)
        : [...prev, tierName]
    );
  };

  const filteredComparison = filterCategory === "All"
    ? comparisonFeatures
    : comparisonFeatures.filter((f) => f.category === filterCategory);

  return (
    <div className="min-h-screen" style={{ background: "#FFF9F4" }}>
      <Navbar />

      {/* Page Hero */}
      <section
        className="relative py-24 lg:py-32 flex items-center justify-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1000&q=80)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.75)" }} />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="font-great-vibes text-4xl" style={{ color: "#E7C37A" }}>
            Exclusive Access
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Membership Tiers
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Join an exclusive community of discerning individuals who believe love deserves the finest.
          </p>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 items-start mb-24">
            {tiers.map((tier, i) => {
              const Icon = tier.icon;
              return (
                <div
                  key={tier.name}
                  className={`relative fade-up fade-up-delay-${i + 1} transition-all duration-400 cursor-pointer ${
                    tier.featured ? "scale-105 md:-mt-4 md:mb-4" : ""
                  }`}
                  style={{
                    background: tier.featured ? "#2C2C2C" : "#232323",
                    border: `1px solid ${tier.featured ? tier.color : "rgba(255,255,255,0.08)"}`,
                  }}
                  onClick={() => toggleTierSelection(tier.name)}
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
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <Icon size={20} style={{ color: tier.color }} />
                      <span className="font-poppins text-[10px] font-500 tracking-[0.2em] uppercase" style={{ color: tier.color }}>
                        {tier.name}
                      </span>
                      {selectedTiers.includes(tier.name) && (
                        <div className="ml-auto">
                          <Check size={16} style={{ color: "#E7C37A" }} />
                        </div>
                      )}
                    </div>

                    <h3 className="font-playfair text-2xl font-600 text-white mb-2">{tier.tagline}</h3>
                    <p className="font-poppins font-300 text-white/50 text-xs leading-relaxed mb-6">
                      {tier.description}
                    </p>

                    {/* Price */}
                    <div className="mb-6 pb-6 border-b border-white/10">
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
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = "/contact";
                      }}
                    >
                      {tier.cta}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Comparison Tool */}
          <div className="fade-up mb-24">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl font-600 text-[#1A1A1A] mb-4">
                Compare Tiers
              </h2>
              <p className="font-poppins font-300 text-[#2C2C2C]/60 text-base max-w-2xl mx-auto">
                Click on any tier card above to add/remove it from the comparison. Use the filters below to explore specific categories.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`font-poppins text-[10px] font-500 tracking-[0.15em] uppercase px-4 py-2 transition-all duration-300 ${
                    filterCategory === cat
                      ? "text-white"
                      : "text-[#1A1A1A] hover:text-white"
                  }`}
                  style={{
                    background: filterCategory === cat ? "#9B1B3A" : "transparent",
                    border: filterCategory === cat ? "1px solid #9B1B3A" : "1px solid #E0D8D0",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Comparison Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#F8E6EB", border: "1px solid #E7C37A" }}>
                    <th className="px-6 py-4 text-left font-playfair text-base font-600 text-[#1A1A1A]">
                      Feature
                    </th>
                    {selectedTiers.includes("Gold") && (
                      <th className="px-6 py-4 text-center font-playfair text-base font-600" style={{ color: "#E7C37A" }}>
                        Gold
                      </th>
                    )}
                    {selectedTiers.includes("Platinum") && (
                      <th className="px-6 py-4 text-center font-playfair text-base font-600" style={{ color: "#C0C0C0" }}>
                        Platinum
                      </th>
                    )}
                    {selectedTiers.includes("Diamond") && (
                      <th className="px-6 py-4 text-center font-playfair text-base font-600" style={{ color: "#B9F2FF" }}>
                        Diamond
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filteredComparison.map((row, i) => (
                    <tr
                      key={row.feature}
                      style={{
                        background: i % 2 === 0 ? "#fff" : "#FFF9F4",
                        border: "1px solid #F0E8E0",
                      }}
                    >
                      <td className="px-6 py-4 font-poppins font-500 text-[#1A1A1A]">{row.feature}</td>
                      {selectedTiers.includes("Gold") && (
                        <td className="px-6 py-4 text-center font-poppins font-300 text-[#2C2C2C]">{row.gold}</td>
                      )}
                      {selectedTiers.includes("Platinum") && (
                        <td className="px-6 py-4 text-center font-poppins font-300 text-[#2C2C2C]">{row.platinum}</td>
                      )}
                      {selectedTiers.includes("Diamond") && (
                        <td className="px-6 py-4 text-center font-poppins font-300 text-[#2C2C2C]">{row.diamond}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedTiers.length === 0 && (
              <div className="text-center py-12">
                <p className="font-poppins font-300 text-[#2C2C2C]/60 text-base">
                  Select at least one tier to view the comparison table.
                </p>
              </div>
            )}
          </div>

          {/* FAQ */}
          <div className="fade-up">
            <h2 className="font-playfair text-3xl font-600 text-[#1A1A1A] mb-8 text-center">
              Membership FAQs
            </h2>

            <div className="space-y-4 max-w-3xl mx-auto">
              {[
                {
                  q: "Can I change my membership tier?",
                  a: "Yes, you can upgrade or downgrade at any time. Changes take effect on your next billing cycle.",
                },
                {
                  q: "Is there a long-term commitment?",
                  a: "No. All memberships are month-to-month with no long-term contracts. Cancel anytime.",
                },
                {
                  q: "What if I'm not satisfied?",
                  a: "We offer a 30-day satisfaction guarantee. If you're not happy, we'll work with you to make it right.",
                },
                {
                  q: "Do discounts stack with other offers?",
                  a: "Membership discounts are our primary offer. Special promotions may apply seasonally.",
                },
              ].map(({ q, a }, idx) => (
                <div
                  key={q}
                  className="border border-[#E0D8D0] transition-all duration-300"
                  style={{
                    background: expandedCategory === q ? "#F8E6EB" : "#fff",
                  }}
                >
                  <button
                    onClick={() => setExpandedCategory(expandedCategory === q ? null : q)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F8E6EB] transition-colors duration-300"
                  >
                    <h4 className="font-playfair text-base font-600 text-[#1A1A1A] flex-1">
                      {q}
                    </h4>
                    {expandedCategory === q ? (
                      <ChevronUp size={20} style={{ color: "#9B1B3A" }} />
                    ) : (
                      <ChevronDown size={20} style={{ color: "#9B1B3A" }} />
                    )}
                  </button>

                  {expandedCategory === q && (
                    <div className="px-6 pb-6 border-t border-[#E7C37A]">
                      <p className="font-poppins font-300 text-[#2C2C2C] leading-relaxed text-sm">
                        {a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 lg:py-28 text-center mt-24"
        style={{ background: "#1A1A1A" }}
      >
        <div className="container">
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mb-4">
            Ready to Join?
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Choose your tier and start experiencing the Amora difference today.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/contact"}
          >
            <span>Get Started Now</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
