/*
 * AMORA XPERIENCE — Testimonials Detail Page
 * Comprehensive testimonials and success stories
 */

import { useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Amora Xperience transformed our anniversary into a memory we will carry forever. The sunset yacht dinner was beyond anything we could have imagined — every detail was perfect.",
    name: "Sophia & James Laurent",
    role: "Anniversary Couple",
    location: "Dubai, UAE",
    rating: 5,
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&q=80",
  },
  {
    quote: "The helicopter proposal package was flawlessly executed. My partner was completely surprised, and the team had thought of every detail — from the roses to the photographer hidden nearby.",
    name: "Marcus & Priya Okonkwo",
    role: "Engagement Story",
    location: "London, UK",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&q=80",
  },
  {
    quote: "We booked Amora for our corporate retreat and the team delivered an experience that genuinely strengthened our leadership team's bonds. Exceptional professionalism and creativity.",
    name: "Victoria Chen",
    role: "CEO, Lumina Group",
    location: "Singapore",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&h=120&fit=crop&q=80",
  },
  {
    quote: "The Love Academy retreat saved our marriage. The therapists were compassionate, skilled, and truly invested in our wellbeing. We left renewed, reconnected, and deeply grateful.",
    name: "David & Amara Mensah",
    role: "Retreat Attendees",
    location: "Accra, Ghana",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&q=80",
  },
  {
    quote: "Our destination honeymoon in the Maldives was curated to absolute perfection. From the overwater villa to the private beach dinner — Amora made our dream a reality.",
    name: "Isabella & Luca Romano",
    role: "Honeymoon Couple",
    location: "Milan, Italy",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&q=80",
  },
  {
    quote: "Working with Amora's team was a dream. They understood our vision immediately and brought it to life with such elegance and sophistication. Highly recommended!",
    name: "Olivia & Thomas Whitmore",
    role: "Wedding Clients",
    location: "Paris, France",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&q=80",
  },
];

export default function TestimonialsDetailPage() {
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
            Love Stories
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Voices of Our Community
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Real stories from real couples who trusted us with their most precious moments.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={testimonial.name}
                className={`amora-card fade-up fade-up-delay-${Math.min(i + 1, 6)} p-8`}
                style={{ background: "#fff", border: "1px solid #F0E8E0" }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} size={16} style={{ color: "#E7C37A", fill: "#E7C37A" }} />
                  ))}
                </div>

                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote size={24} style={{ color: "#9B1B3A", opacity: 0.3 }} />
                </div>

                {/* Quote */}
                <p className="font-playfair text-lg font-400 italic text-[#1A1A1A] leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-6 border-t border-[#F0E8E0]">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                    style={{ border: "2px solid #E7C37A" }}
                  />
                  <div>
                    <div className="font-playfair text-base font-600 text-[#1A1A1A]">{testimonial.name}</div>
                    <div className="font-poppins text-xs font-400 text-[#2C2C2C]/60">
                      {testimonial.role} · {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-3 gap-6 fade-up">
            {[
              { value: "1,200+", label: "Families Served" },
              { value: "500+", label: "Experiences Created" },
              { value: "4.9/5", label: "Average Rating" },
            ].map(({ value, label }) => (
              <div key={label} className="text-center p-8" style={{ background: "#F8E6EB", border: "1px solid #E7C37A" }}>
                <div className="font-playfair text-3xl font-700" style={{ color: "#9B1B3A" }}>
                  {value}
                </div>
                <div className="font-poppins text-xs font-400 text-[#2C2C2C]/60 tracking-widest uppercase mt-2">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 lg:py-28 text-center"
        style={{ background: "#1A1A1A" }}
      >
        <div className="container">
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mb-4">
            Your Story Could Be Next
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Join thousands of couples who have trusted Amora to create their unforgettable moments.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/contact"}
          >
            <span>Begin Your Journey</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
