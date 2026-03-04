/*
 * AMORA XPERIENCE — Blog Page
 * Articles and insights about love, relationships, and romantic experiences
 */

import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, User, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Art of the Perfect Proposal: A Complete Guide",
    excerpt: "Discover the elements that make a proposal truly unforgettable — from timing to personalization to the perfect setting.",
    author: "Sarah Mitchell",
    date: "March 2, 2025",
    category: "Proposals",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Destination Honeymoons: Where to Go and Why",
    excerpt: "Explore the world's most romantic destinations and learn how to plan a honeymoon that reflects your unique love story.",
    author: "James Chen",
    date: "February 28, 2025",
    category: "Travel",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=600&q=80",
    readTime: "12 min read",
  },
  {
    id: 3,
    title: "Building Intimacy: Couples Therapy Insights",
    excerpt: "Our licensed therapists share evidence-based strategies for deepening emotional and physical intimacy in relationships.",
    author: "Dr. Amara Okonkwo",
    date: "February 24, 2025",
    category: "Wellness",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-wellness-T7Fv2ZYSccLMxjAAHpMuf2.webp",
    readTime: "10 min read",
  },
  {
    id: 4,
    title: "Wedding Décor Trends: Elegance Meets Innovation",
    excerpt: "From sustainable florals to interactive installations, explore the latest trends in luxury wedding design.",
    author: "Isabella Romano",
    date: "February 20, 2025",
    category: "Weddings",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-events-dQeZTjHFC5DTWvkRFziAWR.webp",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "The Psychology of Romantic Gestures",
    excerpt: "Why certain gestures resonate deeply with our partners — and how to craft ones that are uniquely meaningful.",
    author: "Dr. Marcus Williams",
    date: "February 16, 2025",
    category: "Relationships",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80",
    readTime: "9 min read",
  },
  {
    id: 6,
    title: "Luxury Dining Experiences: A Culinary Journey",
    excerpt: "Discover how private chefs are revolutionizing romantic dining — and how to host an unforgettable meal at home.",
    author: "Chef Laurent Dubois",
    date: "February 12, 2025",
    category: "Dining",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    readTime: "11 min read",
  },
];

const categories = ["All", "Proposals", "Weddings", "Travel", "Wellness", "Relationships", "Dining"];

export default function BlogPage() {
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

  const filtered = filter === "All" ? blogPosts : blogPosts.filter((post) => post.category === filter);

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
            Insights & Stories
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            The Amora Blog
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Expert advice, love stories, and inspiration for creating unforgettable moments.
          </p>
        </div>
      </section>

      {/* Blog */}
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

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <article
                key={post.id}
                className={`amora-card group cursor-pointer fade-up fade-up-delay-${Math.min(i + 1, 6)} overflow-hidden`}
                style={{ background: "#fff", border: "1px solid #F0E8E0" }}
              >
                <div className="img-zoom-container h-56 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="font-poppins text-[9px] font-500 tracking-[0.15em] uppercase px-2.5 py-1"
                      style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                    >
                      {post.category}
                    </span>
                    <span className="font-poppins text-[9px] font-400 text-[#2C2C2C]/50 tracking-wide">
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] leading-snug mb-3 group-hover:text-[#9B1B3A] transition-colors">
                    {post.title}
                  </h3>

                  <p className="font-poppins font-300 text-[#2C2C2C]/70 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-4 pt-4 border-t border-[#F0E8E0]">
                    <div className="flex-1">
                      <div className="font-poppins text-[10px] font-500 text-[#2C2C2C]/60 mb-0.5">
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1 font-poppins text-[9px] font-400 text-[#2C2C2C]/40">
                        <Calendar size={10} />
                        {post.date}
                      </div>
                    </div>
                    <button className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white">
                      <ArrowRight size={14} style={{ color: "#9B1B3A" }} className="group-hover:text-white" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-20 p-12 text-center fade-up" style={{ background: "#F8E6EB", border: "1px solid #E7C37A" }}>
            <h3 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-2">
              Subscribe to Our Newsletter
            </h3>
            <p className="font-poppins font-300 text-[#2C2C2C]/70 text-base mb-6 max-w-xl mx-auto">
              Get weekly insights, love stories, and exclusive offers delivered to your inbox.
            </p>
            <div className="flex gap-0 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-white border border-[#E7C37A] text-[#1A1A1A] placeholder-[#2C2C2C]/40 font-poppins text-sm px-4 py-3 outline-none focus:border-[#9B1B3A] transition-colors"
              />
              <button
                className="px-6 py-3 font-poppins text-[11px] font-500 tracking-[0.15em] uppercase transition-colors duration-300"
                style={{ background: "#9B1B3A", color: "#FFF9F4" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
