/*
 * AMORA XPERIENCE — Testimonials Section
 * Design: Elegant carousel on blush rose background
 * Includes couple stories, corporate clients, retreat attendees
 */

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Amora Xperience transformed our anniversary into a memory we will carry forever. The sunset yacht dinner was beyond anything we could have imagined — every detail was perfect.",
    name: "Sophia & James Laurent",
    role: "Anniversary Couple",
    location: "Dubai, UAE",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop&q=80",
  },
  {
    quote: "The helicopter proposal package was flawlessly executed. My partner was completely surprised, and the team had thought of every detail — from the roses to the photographer hidden nearby.",
    name: "Marcus & Priya Okonkwo",
    role: "Engagement Story",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80",
  },
  {
    quote: "We booked Amora for our corporate retreat and the team delivered an experience that genuinely strengthened our leadership team's bonds. Exceptional professionalism and creativity.",
    name: "Victoria Chen",
    role: "CEO, Lumina Group",
    location: "Singapore",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&q=80",
  },
  {
    quote: "The Love Academy retreat saved our marriage. The therapists were compassionate, skilled, and truly invested in our wellbeing. We left renewed, reconnected, and deeply grateful.",
    name: "David & Amara Mensah",
    role: "Retreat Attendees",
    location: "Accra, Ghana",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80",
  },
  {
    quote: "Our destination honeymoon in the Maldives was curated to absolute perfection. From the overwater villa to the private beach dinner — Amora made our dream a reality.",
    name: "Isabella & Luca Romano",
    role: "Honeymoon Couple",
    location: "Milan, Italy",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [current]);

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const t = testimonials[current];

  return (
    <section className="py-24 lg:py-32" style={{ background: "#F8E6EB" }} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">Love Stories</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
            Voices of Our Community
          </h2>
        </div>

        {/* Carousel */}
        <div className="max-w-3xl mx-auto fade-up fade-up-delay-1">
          <div
            className="relative text-center px-8 py-12"
            style={{ background: "#FFF9F4", border: "1px solid rgba(231,195,122,0.3)" }}
          >
            {/* Quote icon */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2">
              <div
                className="w-10 h-10 flex items-center justify-center"
                style={{ background: "#9B1B3A" }}
              >
                <Quote size={16} style={{ color: "#FFF9F4" }} />
              </div>
            </div>

            {/* Testimonial content */}
            <div
              key={current}
              style={{
                opacity: isAnimating ? 0 : 1,
                transform: isAnimating ? "translateY(10px)" : "translateY(0)",
                transition: "opacity 0.4s ease, transform 0.4s ease",
              }}
            >
              <p className="font-playfair text-lg lg:text-xl font-400 italic text-[#1A1A1A] leading-relaxed mb-8">
                "{t.quote}"
              </p>

              <div className="flex items-center justify-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                  style={{ border: "2px solid #E7C37A" }}
                />
                <div className="text-left">
                  <div className="font-playfair text-base font-600 text-[#1A1A1A]">{t.name}</div>
                  <div className="font-poppins text-xs font-400 text-[#2C2C2C]/60">
                    {t.role} · {t.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white"
                style={{ border: "1px solid #E7C37A", color: "#9B1B3A" }}
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="transition-all duration-300"
                    style={{
                      width: i === current ? "24px" : "6px",
                      height: "6px",
                      background: i === current ? "#9B1B3A" : "#E7C37A",
                      borderRadius: "3px",
                    }}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="w-9 h-9 flex items-center justify-center transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white"
                style={{ border: "1px solid #E7C37A", color: "#9B1B3A" }}
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
