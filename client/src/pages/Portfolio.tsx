/*
 * AMORA XPERIENCE — Portfolio Page
 * Showcase of completed projects and case studies
 */

import { useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Users, Calendar, Award } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "The Royal Proposal in Paris",
    category: "Proposal",
    location: "Paris, France",
    date: "June 2024",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    description: "A surprise helicopter proposal over the Seine River, followed by a private dinner at a Michelin-starred restaurant.",
    highlights: ["Private helicopter", "Michelin dining", "Professional photography", "Surprise coordination"],
    testimonial: "It was the most magical moment of our lives. Every detail was absolutely perfect.",
    client: "Sophie & Pierre",
  },
  {
    id: 2,
    title: "Destination Wedding in Bali",
    category: "Wedding",
    location: "Bali, Indonesia",
    date: "September 2024",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-events-dQeZTjHFC5DTWvkRFziAWR.webp",
    description: "A 3-day destination wedding with 150 guests, featuring beachfront ceremony, luxury villa accommodations, and curated experiences.",
    highlights: ["Venue coordination", "Guest logistics", "Décor design", "Entertainment"],
    testimonial: "Amora transformed our dream wedding into reality. The attention to detail was extraordinary.",
    client: "Isabella & Marco",
  },
  {
    id: 3,
    title: "Luxury Honeymoon in Maldives",
    category: "Honeymoon",
    location: "Maldives",
    date: "July 2024",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    description: "A 10-day all-inclusive honeymoon with overwater villa, private yacht cruise, and bespoke experiences.",
    highlights: ["Resort coordination", "Private yacht", "Spa treatments", "Culinary experiences"],
    testimonial: "Our honeymoon was absolutely flawless. Amora thought of everything we could have imagined.",
    client: "James & Priya",
  },
  {
    id: 4,
    title: "Couples Wellness Retreat",
    category: "Wellness",
    location: "Switzerland",
    date: "May 2024",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp",
    description: "A 5-day couples retreat combining therapy, yoga, spa, and culinary experiences in a luxury alpine setting.",
    highlights: ["Therapy sessions", "Yoga classes", "Spa treatments", "Gourmet dining"],
    testimonial: "This retreat saved our relationship. The therapists were incredibly skilled and compassionate.",
    client: "David & Amara",
  },
  {
    id: 5,
    title: "Corporate Anniversary Gala",
    category: "Corporate",
    location: "Dubai, UAE",
    date: "October 2024",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    description: "A luxury gala for 500 corporate clients featuring live entertainment, fine dining, and exclusive networking.",
    highlights: ["Event planning", "Entertainment", "Catering", "Venue design"],
    testimonial: "The gala was a tremendous success. Our clients were impressed by every detail.",
    client: "Lumina Group",
  },
  {
    id: 6,
    title: "Intimate Anniversary Dinner",
    category: "Celebration",
    location: "London, UK",
    date: "August 2024",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    description: "A private rooftop dinner for two with personalized menu, live musician, and romantic ambiance.",
    highlights: ["Private chef", "Live music", "Décor design", "Photography"],
    testimonial: "It was the most romantic evening we've ever experienced. Thank you, Amora!",
    client: "Victoria & James",
  },
];

export default function PortfolioPage() {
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
            Our Work
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Portfolio of Excellence
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            A selection of the unforgettable moments we've had the honor to create.
          </p>
        </div>
      </section>

      {/* Portfolio Items */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          {portfolioItems.map((item, i) => (
            <div key={item.id} className={`mb-24 lg:mb-32 last:mb-0 fade-up fade-up-delay-${Math.min(i + 1, 6)}`}>
              <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                {/* Image */}
                <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="img-zoom-container">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full object-cover"
                      style={{ height: "480px" }}
                    />
                  </div>
                  <div
                    className="absolute -bottom-8 -right-8 z-20 px-8 py-6 shadow-2xl"
                    style={{ background: "#9B1B3A" }}
                  >
                    <Award size={24} style={{ color: "#E7C37A" }} />
                  </div>
                </div>

                {/* Content */}
                <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span
                    className="font-poppins text-[9px] font-500 tracking-[0.2em] uppercase"
                    style={{ color: "#E7C37A" }}
                  >
                    {item.category}
                  </span>
                  <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] leading-tight mt-2 mb-4">
                    {item.title}
                  </h2>

                  <div className="flex flex-wrap gap-6 mb-6 text-sm">
                    <div className="flex items-center gap-2 text-[#2C2C2C]">
                      <MapPin size={16} style={{ color: "#9B1B3A" }} />
                      <span className="font-poppins font-300">{item.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#2C2C2C]">
                      <Calendar size={16} style={{ color: "#9B1B3A" }} />
                      <span className="font-poppins font-300">{item.date}</span>
                    </div>
                  </div>

                  <div className="gold-divider-left mb-6" />

                  <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mb-6">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h4 className="font-playfair text-base font-600 text-[#1A1A1A] mb-3">Highlights</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((h) => (
                        <span
                          key={h}
                          className="font-poppins text-[9px] font-400 tracking-wide px-3 py-1.5"
                          style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  <div
                    className="p-6 mb-8"
                    style={{ background: "#F8E6EB", border: "1px solid #E7C37A" }}
                  >
                    <p className="font-playfair text-lg font-400 italic text-[#1A1A1A] mb-3">
                      "{item.testimonial}"
                    </p>
                    <div className="flex items-center gap-2">
                      <Users size={14} style={{ color: "#9B1B3A" }} />
                      <span className="font-poppins font-500 text-sm text-[#1A1A1A]">{item.client}</span>
                    </div>
                  </div>

                  <button
                    className="btn-amora-primary"
                    onClick={() => window.location.href = "/contact"}
                  >
                    <span>Create Your Story</span>
                  </button>
                </div>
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
            Your Story Awaits
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Let us create an unforgettable experience that becomes part of your legacy.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/contact"}
          >
            <span>Start Planning</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
