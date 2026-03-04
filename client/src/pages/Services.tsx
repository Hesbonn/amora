/*
 * AMORA XPERIENCE — Services Detail Page
 * Comprehensive breakdown of all 7 service pillars with deep-dive content
 * Feature: Dynamic filtering by category
 */

import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Car, MapPin, Flower2, Tv, Heart, Crown, Building2, CheckCircle, ArrowRight, Filter } from "lucide-react";

const TRANSPORT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-transport-CpCNUtSco3RcUHTVktXWiL.webp";
const EVENTS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-events-dQeZTjHFC5DTWvkRFziAWR.webp";
const WELLNESS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp";

const services = [
  {
    number: "01",
    icon: Car,
    title: "Luxury Mobility & Transport",
    tagline: "Elite Vehicles for Extraordinary Arrivals",
    category: "Transport",
    priceRange: "$200-$5,000",
    description:
      "Every journey begins the moment you step into one of our meticulously maintained luxury vehicles. From iconic Rolls Royces to private helicopters and yachts, we curate transportation that elevates the entire experience.",
    image: TRANSPORT_IMAGE,
    features: [
      "Rolls Royce & Bentley fleet with professional chauffeurs",
      "Vintage classic cars for themed occasions",
      "Private helicopter tours with champagne service",
      "Luxury yacht cruises with gourmet catering",
      "Private jet charter coordination",
      "Airport concierge and VIP lounge access",
      "24/7 on-call transportation services",
      "Customized route planning and timing",
    ],
    pricing: "Starting from $200/hour",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Experience Planning & Destination Management",
    tagline: "Your Dream Destination, Flawlessly Executed",
    category: "Planning",
    priceRange: "Custom",
    description:
      "We transform your romantic vision into reality. Whether it's a surprise proposal in Paris or a destination honeymoon in the Maldives, our expert planners orchestrate every detail with precision and grace.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=80",
    features: [
      "Bespoke proposal planning with surprise coordination",
      "Honeymoon destination curation and booking",
      "Anniversary celebration arrangements",
      "Engagement party planning and execution",
      "Destination wedding coordination",
      "Travel logistics and visa assistance",
      "Private resort and villa negotiations",
      "Local guide and experience recommendations",
    ],
    pricing: "Custom quotes based on scope",
  },
  {
    number: "03",
    icon: Flower2,
    title: "Events, Décor & Celebration",
    tagline: "Transforming Spaces Into Emotional Landscapes",
    category: "Events",
    priceRange: "$5,000-$50,000+",
    description:
      "From intimate candlelit dinners to grand wedding celebrations, our creative team designs immersive environments that reflect the essence of your love story. Every floral arrangement, every light, every detail tells your story.",
    image: EVENTS_IMAGE,
    features: [
      "Full-scale wedding planning and coordination",
      "Luxury floral installations and arrangements",
      "Garden gazebo and outdoor venue setup",
      "Private cinema and screening room design",
      "Live musician and entertainment booking",
      "Catering and menu curation",
      "Lighting and ambiance design",
      "Post-event coordination and cleanup",
    ],
    pricing: "Starting from $5,000",
  },
  {
    number: "04",
    icon: Tv,
    title: "Media, Lifestyle & Digital",
    tagline: "Capturing and Sharing Your Love Story",
    category: "Media",
    priceRange: "$1,000-$10,000",
    description:
      "Amora Media brings your romantic narrative to the world. Through our TV channel, podcast, magazine, and digital app, we celebrate love stories while offering curated gifting, subscription services, and exclusive content.",
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=1000&q=80",
    features: [
      "Amora TV documentary-style love story production",
      "Professional photography and videography",
      "Podcast interview and feature opportunities",
      "Magazine feature and editorial coverage",
      "Luxury gifting concierge service",
      "Curated subscription box service",
      "Flower delivery and arrangement service",
      "AmoraXperience mobile app access",
    ],
    pricing: "Varies by service",
  },
  {
    number: "05",
    icon: Heart,
    title: "Wellness, Therapy & Human Connection",
    tagline: "Nurturing Love Through Intentional Wellness",
    category: "Wellness",
    priceRange: "$150-$5,000",
    description:
      "Love is built intentionally. Our licensed therapists, coaches, and wellness experts guide couples through transformative experiences designed to deepen connection, heal wounds, and build lasting intimacy.",
    image: WELLNESS_IMAGE,
    features: [
      "Licensed relationship coaching and counseling",
      "Pre-marital and marriage counseling",
      "Intimacy and connection workshops",
      "Couples wellness retreats (multi-day immersions)",
      "Mindfulness and meditation sessions",
      "Yoga and movement classes",
      "Private chef culinary experiences",
      "Spa and rejuvenation treatments",
    ],
    pricing: "Starting from $150/session",
  },
  {
    number: "06",
    icon: Crown,
    title: "Membership & Community",
    tagline: "An Exclusive Circle of Love Advocates",
    category: "Membership",
    priceRange: "$299-$1,200/month",
    description:
      "Join an elite community of discerning individuals who believe love deserves the finest. Our tiered membership system offers progressive benefits, exclusive access, and a network of like-minded romantics.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1000&q=80",
    features: [
      "Three exclusive membership tiers (Gold, Platinum, Diamond)",
      "Priority booking and advance reservations",
      "Percentage discounts across all services",
      "Exclusive gala and event invitations",
      "Personal concierge manager (Platinum+)",
      "Complimentary annual experiences",
      "Love Academy membership inclusion",
      "Amora Foundation partnership opportunities",
    ],
    pricing: "$299–$1,200/month",
  },
  {
    number: "07",
    icon: Building2,
    title: "Future Vision: Amora City",
    tagline: "A Destination Dedicated Entirely to Love",
    category: "Vision",
    priceRange: "TBA",
    description:
      "Amora City represents our ultimate vision — a purpose-built destination where love is celebrated in every corner. Themed villas, romantic chapels, a love museum, and festivals dedicated to human connection.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&q=80",
    features: [
      "Luxury themed villa accommodations",
      "Private wedding and renewal chapels",
      "Interactive love museum and exhibits",
      "Annual romantic festivals and celebrations",
      "Wellness retreat centers",
      "Fine dining and culinary experiences",
      "Spa and rejuvenation facilities",
      "Exclusive member-only residences",
    ],
    pricing: "Founding member opportunities available",
  },
];

const categories = ["All", "Transport", "Planning", "Events", "Media", "Wellness", "Membership", "Vision"];

export default function ServicesPage() {
  const [filter, setFilter] = useState("All");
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

  const filtered = filter === "All" ? services : services.filter((s) => s.category === filter);

  return (
    <div className="min-h-screen" style={{ background: "#FFF9F4" }}>
      <Navbar />

      {/* Page Hero */}
      <section
        className="relative py-24 lg:py-32 flex items-center justify-center"
        style={{
          backgroundImage: `url(${TRANSPORT_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.75)" }} />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="font-great-vibes text-4xl" style={{ color: "#E7C37A" }}>
            Our Expertise
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Seven Pillars of Excellence
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Each service pillar is designed with meticulous attention to detail and emotional intelligence.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 lg:py-16" style={{ background: "#FFF9F4" }}>
        <div className="container">
          <div className="flex items-center justify-center gap-3 mb-8 fade-up">
            <Filter size={18} style={{ color: "#9B1B3A" }} />
            <span className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60">
              Filter by Category
            </span>
          </div>
          <div className="flex flex-wrap gap-3 justify-center fade-up">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-poppins text-[11px] font-500 tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-300 ${
                  filter === cat
                    ? "text-white"
                    : "text-[#1A1A1A] hover:text-white"
                }`}
                style={{
                  background: filter === cat ? "#9B1B3A" : "transparent",
                  border: filter === cat ? "1px solid #9B1B3A" : "1px solid #E0D8D0",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-center font-poppins font-300 text-[#2C2C2C]/50 text-xs mt-6">
            Showing {filtered.length} of {services.length} services
          </p>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          {filtered.length > 0 ? (
            filtered.map((service, i) => {
              const Icon = service.icon;
              return (
                <div key={service.number} className={`mb-24 lg:mb-32 last:mb-0 fade-up fade-up-delay-${Math.min(i + 1, 6)}`}>
                  <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                    {/* Image */}
                    <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                      <div className="img-zoom-container">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full object-cover"
                          style={{ height: "520px" }}
                        />
                      </div>
                      <div
                        className="absolute -bottom-6 -left-6 z-20 px-8 py-6 shadow-2xl"
                        style={{ background: "#9B1B3A" }}
                      >
                        <div className="font-playfair text-3xl font-700 text-white">{service.number}</div>
                        <div className="font-poppins text-xs font-400 text-white/80 tracking-widest uppercase mt-1">
                          Service Pillar
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 flex items-center justify-center"
                          style={{ background: "rgba(155,27,58,0.15)", border: "1px solid rgba(155,27,58,0.3)" }}
                        >
                          <Icon size={18} style={{ color: "#9B1B3A" }} />
                        </div>
                        <span className="font-poppins text-[9px] font-500 tracking-[0.2em] uppercase" style={{ color: "#E7C37A" }}>
                          {service.number}
                        </span>
                      </div>

                      <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] leading-tight mb-2">
                        {service.title}
                      </h2>
                      <p className="font-great-vibes text-2xl mb-6" style={{ color: "#9B1B3A" }}>
                        {service.tagline}
                      </p>

                      <div className="gold-divider-left mb-6" />

                      {/* Category & Price Badge */}
                      <div className="flex gap-4 mb-6 flex-wrap">
                        <div
                          className="px-3 py-1.5 text-[9px] font-400 tracking-wide"
                          style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                        >
                          {service.category}
                        </div>
                        <div
                          className="px-3 py-1.5 text-[9px] font-400 tracking-wide"
                          style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                        >
                          {service.priceRange}
                        </div>
                      </div>

                      <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mb-8">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="mb-8">
                        <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] mb-4">What's Included</h3>
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#E7C37A" }} />
                              <span className="font-poppins font-300 text-[#2C2C2C] text-sm">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Pricing */}
                      <div className="mb-8 pb-8 border-b border-[#E0D8D0]">
                        <div className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 mb-2">
                          Pricing
                        </div>
                        <div className="font-playfair text-2xl font-600" style={{ color: "#9B1B3A" }}>
                          {service.pricing}
                        </div>
                      </div>

                      {/* CTA */}
                      <button
                        className="btn-amora-primary"
                        onClick={() => window.location.href = "/contact"}
                      >
                        <span>Inquire About This Service</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-20">
              <p className="font-poppins font-300 text-[#2C2C2C]/60 text-lg">
                No services found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 lg:py-28 text-center"
        style={{ background: "#1A1A1A" }}
      >
        <div className="container">
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mb-4">
            Ready to Begin?
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Our concierge team is standing by to discuss your vision and craft the perfect experience.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/contact"}
          >
            <span>Speak to Our Concierge</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
