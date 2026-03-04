/*
 * AMORA XPERIENCE — Gallery Page
 * Masonry photo grid showcasing past events and experiences
 */

import { useState, useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { X } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    title: "Sunset Yacht Proposal",
    category: "Proposals",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    description: "A breathtaking proposal on a private yacht with champagne and roses.",
  },
  {
    id: 2,
    title: "Garden Wedding Ceremony",
    category: "Weddings",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    description: "An elegant outdoor wedding with floral arch and candlelit ambiance.",
  },
  {
    id: 3,
    title: "Luxury Transport",
    category: "Transport",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-transport-CpCNUtSco3RcUHTVktXWiL.webp",
    description: "Premium Rolls Royce for wedding day transportation.",
  },
  {
    id: 4,
    title: "Rooftop Dinner Setup",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    description: "Intimate candlelit dinner with city skyline views.",
  },
  {
    id: 5,
    title: "Honeymoon Destination",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=600&q=80",
    description: "Private island honeymoon with overwater villa.",
  },
  {
    id: 6,
    title: "Couples Spa Retreat",
    category: "Wellness",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp",
    description: "Luxurious couples spa experience with wellness treatments.",
  },
  {
    id: 7,
    title: "Anniversary Celebration",
    category: "Celebrations",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=600&q=80",
    description: "Romantic anniversary dinner with personalized touches.",
  },
  {
    id: 8,
    title: "Floral Installation",
    category: "Décor",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    description: "Elaborate floral arrangement for special occasion.",
  },
  {
    id: 9,
    title: "Private Chef Experience",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    description: "Gourmet multi-course dinner prepared by private chef.",
  },
];

const categories = ["All", "Proposals", "Weddings", "Transport", "Dining", "Travel", "Wellness", "Celebrations", "Décor"];

export default function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);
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

  const filtered = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  const selectedItem = galleryItems.find((item) => item.id === selected);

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
            Visual Stories
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Gallery of Love
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            A curated collection of unforgettable moments we've had the honor to create.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 justify-center mb-16 fade-up">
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

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className={`amora-card group cursor-pointer fade-up fade-up-delay-${Math.min(i + 1, 6)} relative overflow-hidden`}
                onClick={() => setSelected(item.id)}
                style={{ height: i % 3 === 0 ? "400px" : i % 3 === 1 ? "350px" : "380px" }}
              >
                <div className="img-zoom-container absolute inset-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                  <span
                    className="font-poppins text-[9px] font-500 tracking-[0.15em] uppercase px-3 py-1.5 inline-block mb-3"
                    style={{ background: "#9B1B3A", color: "#FFF9F4" }}
                  >
                    {item.category}
                  </span>
                  <h3 className="font-playfair text-xl font-600 text-white mb-2">{item.title}</h3>
                  <p className="font-poppins font-300 text-white/70 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.95)" }}>
          <button
            onClick={() => setSelected(null)}
            className="absolute top-6 right-6 text-white hover:text-[#E7C37A] transition-colors"
          >
            <X size={28} />
          </button>

          <div className="max-w-4xl w-full">
            <img src={selectedItem.image} alt={selectedItem.title} className="w-full object-cover mb-6" />
            <div className="text-center">
              <span
                className="font-poppins text-[9px] font-500 tracking-[0.15em] uppercase px-3 py-1.5 inline-block mb-3"
                style={{ background: "#9B1B3A", color: "#FFF9F4" }}
              >
                {selectedItem.category}
              </span>
              <h2 className="font-playfair text-3xl font-600 text-white mb-3">{selectedItem.title}</h2>
              <p className="font-poppins font-300 text-white/70 text-base leading-relaxed max-w-2xl mx-auto">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
