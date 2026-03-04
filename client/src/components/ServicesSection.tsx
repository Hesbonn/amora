/*
 * AMORA XPERIENCE — Services / 7 Pillars Section
 * Design: Premium card grid with imagery, dark charcoal background
 * Cards: Portrait orientation, image top, content bottom
 */

import { useRef, useEffect } from "react";
import { Car, MapPin, Flower2, Tv, Heart, Crown, Building2, ArrowRight } from "lucide-react";

const TRANSPORT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-transport-CpCNUtSco3RcUHTVktXWiL.webp";
const EVENTS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-events-dQeZTjHFC5DTWvkRFziAWR.webp";
const WELLNESS_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp";

const services = [
  {
    number: "01",
    icon: Car,
    title: "Luxury Mobility & Transport",
    description:
      "Elite chauffeured vehicles, vintage classics, helicopters, private jets, and yachts designed to elevate every arrival.",
    highlights: ["Rolls Royce & Bentley", "Helicopter Tours", "Yacht Cruises", "Private Jets"],
    cta: "Explore Luxury Transport",
    image: TRANSPORT_IMAGE,
    href: "#contact",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Experience Planning & Destination Management",
    description:
      "Curated dates, engagements, proposals, anniversaries, honeymoons, and destination celebrations executed flawlessly.",
    highlights: ["Proposals", "Honeymoons", "Anniversaries", "Destination Events"],
    cta: "Plan My Moment",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    href: "#contact",
  },
  {
    number: "03",
    icon: Flower2,
    title: "Events, Décor & Celebration",
    description:
      "From candlelight rooms to large-scale weddings and corporate retreats — artistic transformation of space into emotion.",
    highlights: ["Floral Installations", "Garden Gazebos", "Private Cinema", "Live Musicians"],
    cta: "View Event Services",
    image: EVENTS_IMAGE,
    href: "#contact",
  },
  {
    number: "04",
    icon: Tv,
    title: "Media, Lifestyle & Digital",
    description:
      "Amora TV, podcast, magazine, luxury gifting concierge, subscription boxes, flower delivery, and the AmoraXperience app.",
    highlights: ["Amora TV", "Luxury Gifting", "Subscription Boxes", "Amora App"],
    cta: "Discover Lifestyle",
    image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&q=80",
    href: "#contact",
  },
  {
    number: "05",
    icon: Heart,
    title: "Wellness, Therapy & Human Connection",
    description:
      "Licensed relationship coaching, marriage counseling, intimacy workshops, wellness retreats, mindfulness, yoga, and culinary experiences.",
    highlights: ["Relationship Coaching", "Couple Retreats", "Intimacy Workshops", "Mindfulness"],
    cta: "Explore Wellness",
    image: WELLNESS_IMAGE,
    href: "#wellness",
  },
  {
    number: "06",
    icon: Crown,
    title: "Membership & Community",
    description:
      "Exclusive Gold, Platinum, and Diamond membership tiers offering upgrades, priority booking, and private gala invitations.",
    highlights: ["Gold Tier", "Platinum Tier", "Diamond Tier", "Amora Foundation"],
    cta: "Join Membership",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    href: "#membership",
  },
  {
    number: "07",
    icon: Building2,
    title: "Future Vision: Amora City",
    description:
      "A purpose-built destination dedicated entirely to love and family — themed villas, chapels, love museum, and romantic festivals.",
    highlights: ["Themed Villas", "Love Museum", "Romantic Festivals", "Family Chapels"],
    cta: "Discover the Vision",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    href: "#contact",
  },
];

export default function ServicesSection() {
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
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 lg:py-32" style={{ background: "#1A1A1A" }} ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">What We Offer</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mt-2">
            Our Core Divisions
          </h2>
          <p className="font-poppins font-300 text-white/60 text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Seven pillars of excellence, each crafted to deliver an unparalleled romantic experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, i) => (
            <ServiceCard key={service.number} service={service} delay={i} />
          ))}
        </div>

        {/* 7th card — full width */}
        <div className="mt-6">
          <ServiceCardWide service={services[6]} />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, delay }: { service: typeof services[0]; delay: number }) {
  const { icon: Icon } = service;
  return (
    <div
      className={`amora-card group cursor-pointer fade-up fade-up-delay-${Math.min(delay + 1, 6)}`}
      style={{ background: "#2C2C2C" }}
      onClick={() => document.querySelector(service.href)?.scrollIntoView({ behavior: "smooth" })}
    >
      {/* Image */}
      <div className="img-zoom-container h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-9 h-9 flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: "rgba(155,27,58,0.2)", border: "1px solid rgba(155,27,58,0.4)" }}
          >
            <Icon size={15} style={{ color: "#E7C37A" }} />
          </div>
          <div>
            <span className="font-poppins text-[9px] font-500 tracking-[0.2em] uppercase" style={{ color: "#E7C37A" }}>
              {service.number}
            </span>
            <h3 className="font-playfair text-lg font-600 text-white leading-snug mt-0.5">
              {service.title}
            </h3>
          </div>
        </div>

        <p className="font-poppins font-300 text-white/60 text-sm leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {service.highlights.map((h) => (
            <span
              key={h}
              className="font-poppins text-[10px] font-400 tracking-wide px-2.5 py-1"
              style={{ background: "rgba(231,195,122,0.1)", color: "#E7C37A", border: "1px solid rgba(231,195,122,0.2)" }}
            >
              {h}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#9B1B3A] group-hover:text-[#E7C37A] transition-colors">
          <span className="font-poppins text-[11px] font-500 tracking-[0.12em] uppercase">
            {service.cta}
          </span>
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
}

function ServiceCardWide({ service }: { service: typeof services[0] }) {
  const { icon: Icon } = service;
  return (
    <div
      className="amora-card group cursor-pointer fade-up grid md:grid-cols-2 overflow-hidden"
      style={{ background: "#2C2C2C" }}
      onClick={() => document.querySelector(service.href)?.scrollIntoView({ behavior: "smooth" })}
    >
      <div className="img-zoom-container h-64 md:h-auto overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-8 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(155,27,58,0.2)", border: "1px solid rgba(155,27,58,0.4)" }}
          >
            <Icon size={15} style={{ color: "#E7C37A" }} />
          </div>
          <span className="font-poppins text-[9px] font-500 tracking-[0.2em] uppercase" style={{ color: "#E7C37A" }}>
            {service.number} — Future Vision
          </span>
        </div>
        <h3 className="font-playfair text-2xl lg:text-3xl font-600 text-white leading-snug">
          {service.title}
        </h3>
        <p className="font-poppins font-300 text-white/60 text-sm leading-relaxed mt-4 mb-6">
          {service.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {service.highlights.map((h) => (
            <span
              key={h}
              className="font-poppins text-[10px] font-400 tracking-wide px-2.5 py-1"
              style={{ background: "rgba(231,195,122,0.1)", color: "#E7C37A", border: "1px solid rgba(231,195,122,0.2)" }}
            >
              {h}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[#9B1B3A] group-hover:text-[#E7C37A] transition-colors">
          <span className="font-poppins text-[11px] font-500 tracking-[0.12em] uppercase">
            {service.cta}
          </span>
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
}
