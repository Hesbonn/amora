/*
 * AMORA XPERIENCE — Featured Signature Experiences Section
 * Design: Luxury showcase grid on ivory background
 * Cards: Image, description, starting price, Book Now CTA
 */

import { useRef, useEffect } from "react";
import { Star, ArrowRight } from "lucide-react";

const experiences = [
  {
    title: "Sunset Yacht Dinner",
    description: "An intimate candlelit dinner aboard a private luxury yacht as the sun melts into the horizon. Champagne, gourmet cuisine, and the open sea.",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
    tag: "Most Popular",
  },
  {
    title: "Helicopter Proposal Package",
    description: "A breathtaking aerial journey culminating in a perfectly orchestrated proposal at a private scenic location with roses, champagne, and a photographer.",
    price: "$3,500",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80",
    tag: "Signature",
  },
  {
    title: "Royal Red Anniversary Setup",
    description: "Transform any space into a luxurious romantic sanctuary with deep red roses, candelabras, silk draping, and a private chef experience.",
    price: "$800",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    tag: "Bestseller",
  },
  {
    title: "Private Chef Romantic Night",
    description: "A world-class private chef crafts a bespoke tasting menu in the comfort of your chosen venue. Wine pairing, live music, and floral décor included.",
    price: "$650",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    tag: "Exclusive",
  },
  {
    title: "Destination Honeymoon Escape",
    description: "A fully curated honeymoon journey to your dream destination — from overwater villas to private island retreats, every detail handled for you.",
    price: "$8,000",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=600&q=80",
    tag: "Premium",
  },
];

export default function ExperiencesSection() {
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
    <section id="experiences" className="py-24 lg:py-32" style={{ background: "#FFF9F4" }} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">Curated for You</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
            Signature Experiences
          </h2>
          <p className="font-poppins font-300 text-[#2C2C2C]/70 text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Each experience is meticulously crafted to create moments that transcend the ordinary.
          </p>
        </div>

        {/* Grid: 2 large + 3 smaller */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {experiences.slice(0, 2).map((exp, i) => (
            <ExperienceCardLarge key={exp.title} exp={exp} delay={i + 1} />
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {experiences.slice(2).map((exp, i) => (
            <ExperienceCard key={exp.title} exp={exp} delay={i + 3} />
          ))}
        </div>

        <div className="text-center mt-12 fade-up">
          <button
            className="btn-amora-outline-dark"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            View All Experiences
          </button>
        </div>
      </div>
    </section>
  );
}

function ExperienceCardLarge({ exp, delay }: { exp: typeof experiences[0]; delay: number }) {
  return (
    <div
      className={`amora-card group cursor-pointer relative overflow-hidden fade-up fade-up-delay-${Math.min(delay, 6)}`}
      style={{ height: "460px" }}
    >
      <div className="img-zoom-container absolute inset-0">
        <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Tag */}
      <div className="absolute top-4 left-4">
        <span
          className="font-poppins text-[9px] font-500 tracking-[0.15em] uppercase px-3 py-1.5"
          style={{ background: "#9B1B3A", color: "#FFF9F4" }}
        >
          {exp.tag}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} fill="#E7C37A" style={{ color: "#E7C37A" }} />
          ))}
        </div>
        <h3 className="font-playfair text-2xl font-600 text-white">{exp.title}</h3>
        <p className="font-poppins font-300 text-white/70 text-sm leading-relaxed mt-2 mb-4">
          {exp.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="font-poppins text-[9px] font-400 text-white/50 tracking-widest uppercase">Starting From</span>
            <div className="font-playfair text-xl font-600" style={{ color: "#E7C37A" }}>{exp.price}</div>
          </div>
          <button
            className="btn-amora-primary text-xs py-2.5 px-5"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function ExperienceCard({ exp, delay }: { exp: typeof experiences[0]; delay: number }) {
  return (
    <div
      className={`amora-card group cursor-pointer fade-up fade-up-delay-${Math.min(delay, 6)}`}
      style={{ background: "#fff", border: "1px solid #F0E8E0" }}
    >
      <div className="img-zoom-container h-48 overflow-hidden">
        <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span
            className="font-poppins text-[9px] font-500 tracking-[0.15em] uppercase px-2.5 py-1"
            style={{ background: "#F8E6EB", color: "#9B1B3A" }}
          >
            {exp.tag}
          </span>
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={9} fill="#E7C37A" style={{ color: "#E7C37A" }} />
            ))}
          </div>
        </div>
        <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] mt-2">{exp.title}</h3>
        <p className="font-poppins font-300 text-[#2C2C2C]/70 text-xs leading-relaxed mt-2 mb-4">
          {exp.description}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-[#F0E8E0]">
          <div>
            <span className="font-poppins text-[9px] font-400 text-[#2C2C2C]/50 tracking-widest uppercase">Starting From</span>
            <div className="font-playfair text-lg font-600" style={{ color: "#9B1B3A" }}>{exp.price}</div>
          </div>
          <button
            className="flex items-center gap-1.5 text-[#9B1B3A] hover:text-[#7a1530] transition-colors"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span className="font-poppins text-[10px] font-500 tracking-[0.12em] uppercase">Book Now</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
