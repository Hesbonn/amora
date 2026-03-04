/*
 * AMORA XPERIENCE — About Page
 * Company story, mission, values, and team overview
 */

import { useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, Target, Sparkles, Users, Globe, Award } from "lucide-react";

const ABOUT_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-about-dkWvEPRDkdnHyEx5jFVcQq.webp";

const values = [
  { icon: Heart, title: "Emotional Intelligence", desc: "We understand that love is deeply personal and approach every project with empathy and care." },
  { icon: Target, title: "Precision & Detail", desc: "Every element is carefully curated. We believe excellence lives in the details." },
  { icon: Sparkles, title: "Creativity & Innovation", desc: "We push boundaries to create experiences that transcend the ordinary." },
  { icon: Users, title: "Community & Connection", desc: "We foster a community of like-minded individuals who celebrate love." },
  { icon: Globe, title: "Global Reach", desc: "With operations across 18 countries, we bring Amora to the world." },
  { icon: Award, title: "Excellence & Integrity", desc: "We maintain the highest standards of professionalism and discretion." },
];

const milestones = [
  { year: "2018", event: "Amora Xperience founded with a vision to elevate romantic experiences." },
  { year: "2019", event: "Launched luxury transport division with first Rolls Royce fleet." },
  { year: "2020", event: "Expanded to 5 countries despite global challenges." },
  { year: "2021", event: "Established Amora Foundation for social impact initiatives." },
  { year: "2022", event: "Reached 500+ successful experiences milestone." },
  { year: "2023", event: "Launched Love Academy and wellness retreat programs." },
  { year: "2024", event: "Expanded to 18 countries with 1,200+ families supported." },
  { year: "2025", event: "Amora City construction begins — the ultimate romantic destination." },
];

export default function AboutPage() {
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
          backgroundImage: `url(${ABOUT_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.75)" }} />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="font-great-vibes text-4xl" style={{ color: "#E7C37A" }}>
            Our Journey
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            The Amora Story
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            From a simple belief that love deserves excellence to a global movement celebrating human connection.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          {/* Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
            <div className="fade-up">
              <span className="section-label">Our Purpose</span>
              <div className="gold-divider-left" />
              <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] leading-tight mt-2 mb-6">
                A Belief That Love Deserves Excellence
              </h2>
              <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mb-4">
                Amora Xperience was born from a singular conviction: that love — in all its forms — deserves to be celebrated with the same care, craft, and intention that defines the world's finest luxury brands.
              </p>
              <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base mb-4">
                We recognized a gap in the market. While luxury exists in hotels, restaurants, and fashion, there was no comprehensive ecosystem dedicated entirely to romantic experiences. No place where every detail — from transportation to therapy to celebration — was orchestrated with emotional intelligence and professional excellence.
              </p>
              <p className="font-poppins font-300 text-[#2C2C2C] leading-[1.9] text-base">
                Amora Xperience fills that gap. We are not just a service provider; we are custodians of human connection, architects of memory, and advocates for love in all its dimensions.
              </p>
            </div>

            <div className="fade-up fade-up-delay-1">
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { value: "1,200+", label: "Families Served" },
                  { value: "18", label: "Countries" },
                  { value: "500+", label: "Experiences Created" },
                  { value: "45", label: "CSR Partners" },
                ].map(({ value, label }) => (
                  <div key={label} className="p-6" style={{ background: "#F8E6EB", border: "1px solid #E7C37A" }}>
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
          </div>

          {/* Values */}
          <div className="mb-24">
            <div className="text-center mb-16 fade-up">
              <span className="section-label">Core Values</span>
              <div className="gold-divider" />
              <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
                What We Stand For
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className={`fade-up fade-up-delay-${Math.min(i + 1, 6)}`}>
                  <div
                    className="w-12 h-12 flex items-center justify-center mb-4"
                    style={{ background: "#F8E6EB" }}
                  >
                    <Icon size={20} style={{ color: "#9B1B3A" }} />
                  </div>
                  <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] mb-2">{title}</h3>
                  <p className="font-poppins font-300 text-[#2C2C2C]/70 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="text-center mb-16 fade-up">
              <span className="section-label">Our Timeline</span>
              <div className="gold-divider" />
              <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
                Milestones & Moments
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, i) => (
                <div key={milestone.year} className={`flex gap-8 mb-12 fade-up fade-up-delay-${Math.min(i + 1, 6)}`}>
                  <div className="flex-shrink-0 w-24">
                    <div className="font-playfair text-3xl font-700" style={{ color: "#9B1B3A" }}>
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 pb-12 border-l-2 border-[#E7C37A] pl-8 relative">
                    <div
                      className="absolute -left-2.5 top-0 w-5 h-5 rounded-full"
                      style={{ background: "#9B1B3A" }}
                    />
                    <p className="font-poppins font-300 text-[#2C2C2C] text-base leading-relaxed">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
            Join the Amora Movement
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Be part of a global community dedicated to celebrating love in all its forms.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "/membership"}
          >
            <span>Explore Membership</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
