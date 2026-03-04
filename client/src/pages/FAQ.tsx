/*
 * AMORA XPERIENCE — FAQ Page
 * Frequently asked questions about services, membership, and experiences
 */

import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    category: "Services & Experiences",
    questions: [
      {
        q: "What services does Amora Xperience offer?",
        a: "We offer seven core services: Luxury Mobility & Transport, Experience Planning & Destination Management, Events & Décor, Media & Lifestyle, Wellness & Therapy, Membership & Community, and our future vision — Amora City. Each service is designed with meticulous attention to detail and emotional intelligence.",
      },
      {
        q: "How far in advance should I book an experience?",
        a: "We recommend booking at least 2-3 months in advance for most experiences. However, our concierge team can accommodate rush requests depending on availability. For major events like destination weddings, 6-12 months advance notice is ideal.",
      },
      {
        q: "Do you offer customization?",
        a: "Absolutely. Every experience is bespoke and tailored to your unique vision, preferences, and budget. Our team works closely with you to understand your story and create something truly personal.",
      },
      {
        q: "What is your cancellation policy?",
        a: "Our cancellation policy varies by service. Generally, cancellations made 30+ days in advance receive a full refund. For cancellations within 30 days, a 50% fee applies. We encourage our clients to discuss specific terms with their concierge manager.",
      },
    ],
  },
  {
    category: "Membership",
    questions: [
      {
        q: "What are the membership tiers?",
        a: "We offer three tiers: Gold ($299/month) for entry-level access, Platinum ($599/month) for our most popular tier with enhanced benefits, and Diamond ($1,200/month) for our most exclusive members. Each tier includes progressive benefits, discounts, and exclusive access.",
      },
      {
        q: "What's included in membership?",
        a: "All memberships include priority booking, service discounts (10-30%), access to member events, a dedicated concierge line, and birthday experience upgrades. Platinum and Diamond tiers include additional benefits like personal concierge managers, complimentary annual experiences, and Love Academy access.",
      },
      {
        q: "Can I upgrade or downgrade my membership?",
        a: "Yes. You can upgrade or downgrade your membership at any time. Changes take effect on your next billing cycle. Our concierge team can help you find the tier that best suits your needs.",
      },
      {
        q: "Is membership required to use your services?",
        a: "No. Non-members can book services directly. However, membership offers significant savings and exclusive benefits, making it worthwhile for frequent users.",
      },
    ],
  },
  {
    category: "Pricing & Payment",
    questions: [
      {
        q: "How is pricing determined?",
        a: "Pricing varies by service complexity, duration, location, and customization level. We provide transparent quotes after discussing your vision. Our concierge team works within your budget to create the best possible experience.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards, bank transfers, and digital payment methods. For large bookings, we offer flexible payment plans. Discuss options with your concierge manager.",
      },
      {
        q: "Are there hidden fees?",
        a: "No. We believe in complete transparency. Your quote includes all costs. Any additional expenses are discussed and approved in advance.",
      },
      {
        q: "Do you offer group discounts?",
        a: "Yes. For corporate events, large groups, and multiple bookings, we offer customized group rates. Contact our team to discuss your specific needs.",
      },
    ],
  },
  {
    category: "Love Academy & Wellness",
    questions: [
      {
        q: "What is the Love Academy?",
        a: "The Love Academy is our comprehensive wellness and therapy program. It includes relationship coaching, pre-marital counseling, couples retreats, and intimacy workshops — all led by licensed therapists and coaches.",
      },
      {
        q: "Are your therapists licensed?",
        a: "Yes. All our therapists, coaches, and wellness experts are fully licensed and credentialed. We maintain the highest professional standards.",
      },
      {
        q: "How long are therapy sessions?",
        a: "Standard sessions are 60 minutes. We also offer extended 90-minute sessions for deeper work. Retreat programs typically span 3-5 days with multiple sessions and activities.",
      },
      {
        q: "Is everything confidential?",
        a: "Absolutely. All client information and session details are kept strictly confidential in accordance with professional ethics standards and privacy laws.",
      },
    ],
  },
  {
    category: "Amora Foundation",
    questions: [
      {
        q: "What is the Amora Foundation?",
        a: "The Amora Foundation is our social impact initiative dedicated to ensuring that transformative romantic experiences are accessible to all, regardless of circumstance. We support underprivileged families, partner with CSR initiatives, and build community programs.",
      },
      {
        q: "How can I support the Foundation?",
        a: "You can support the Foundation through membership (all members contribute), direct donations, volunteering, or corporate partnerships. Contact our team to learn more about opportunities.",
      },
      {
        q: "What impact has the Foundation made?",
        a: "To date, we've supported 1,200+ families, partnered with 45 CSR organizations, and reached 18 countries. We've created meaningful experiences for families who might not otherwise have access to them.",
      },
    ],
  },
  {
    category: "Logistics & Travel",
    questions: [
      {
        q: "Do you handle international travel arrangements?",
        a: "Yes. Our team coordinates all travel logistics including flights, visas, accommodations, ground transportation, and local experiences. We have partnerships worldwide to ensure seamless travel.",
      },
      {
        q: "What if something goes wrong during my experience?",
        a: "Our concierge team is available 24/7 to handle any issues. We have contingency plans for most scenarios and will work quickly to resolve any problems and ensure your experience remains exceptional.",
      },
      {
        q: "Do you provide travel insurance?",
        a: "We recommend travel insurance and can help you arrange it. For certain packages, travel insurance is included. Discuss with your concierge manager.",
      },
    ],
  },
];

export default function FAQPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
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

  const toggleExpanded = (id: string) => {
    setExpanded(expanded === id ? null : id);
  };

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
            Questions?
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Find answers to common questions about our services, membership, and experiences.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container max-w-3xl">
          {faqs.map((section, sectionIdx) => (
            <div key={section.category} className={`mb-16 fade-up fade-up-delay-${Math.min(sectionIdx + 1, 6)}`}>
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-8">{section.category}</h2>

              <div className="space-y-4">
                {section.questions.map((item, itemIdx) => {
                  const itemId = `${sectionIdx}-${itemIdx}`;
                  const isExpanded = expanded === itemId;

                  return (
                    <div
                      key={itemId}
                      className="border border-[#E0D8D0] transition-all duration-300"
                      style={{
                        background: isExpanded ? "#F8E6EB" : "#fff",
                      }}
                    >
                      <button
                        onClick={() => toggleExpanded(itemId)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F8E6EB] transition-colors duration-300"
                      >
                        <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] flex-1">
                          {item.q}
                        </h3>
                        <ChevronDown
                          size={20}
                          style={{ color: "#9B1B3A" }}
                          className={`flex-shrink-0 ml-4 transition-transform duration-300 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="px-6 pb-6 border-t border-[#E7C37A]">
                          <p className="font-poppins font-300 text-[#2C2C2C] leading-relaxed text-base">
                            {item.a}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 lg:py-28 text-center"
        style={{ background: "#1A1A1A" }}
      >
        <div className="container">
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Our concierge team is here to help. Reach out anytime.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/contact"}
          >
            <span>Contact Our Team</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
