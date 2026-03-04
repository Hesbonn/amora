/*
 * AMORA XPERIENCE — Team Page
 * Meet the leadership and key team members
 */

import { useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Victoria Laurent",
    role: "Founder & CEO",
    bio: "Visionary luxury lifestyle entrepreneur with 20+ years in high-end hospitality and event management.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    specialties: ["Strategy", "Brand Vision", "Client Relations"],
  },
  {
    name: "James Chen",
    role: "Chief Experience Officer",
    bio: "Master planner who has orchestrated 500+ unforgettable moments across 18 countries.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    specialties: ["Experience Design", "Logistics", "Innovation"],
  },
  {
    name: "Dr. Amara Okonkwo",
    role: "Head of Wellness & Therapy",
    bio: "Licensed psychotherapist and relationship coach dedicated to emotional intelligence in love.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    specialties: ["Couples Therapy", "Coaching", "Wellness"],
  },
  {
    name: "Isabella Romano",
    role: "Creative Director",
    bio: "Award-winning designer transforming spaces into emotional landscapes through art and design.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    specialties: ["Design", "Décor", "Aesthetics"],
  },
  {
    name: "Marcus Williams",
    role: "Head of Transportation",
    bio: "Luxury mobility expert managing our fleet of premium vehicles and aviation partnerships.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    specialties: ["Logistics", "Fleet Management", "VIP Services"],
  },
  {
    name: "Sophie Dubois",
    role: "Culinary Director",
    bio: "Michelin-trained chef curating gastronomic experiences that delight all senses.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    specialties: ["Culinary Arts", "Menu Design", "Private Dining"],
  },
];

export default function TeamPage() {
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
          backgroundImage: `url(https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.75)" }} />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <span className="font-great-vibes text-4xl" style={{ color: "#E7C37A" }}>
            Our People
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Meet the Team
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            World-class professionals united by a passion for love, excellence, and human connection.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={member.name}
                className={`amora-card group fade-up fade-up-delay-${Math.min(i + 1, 6)} overflow-hidden`}
                style={{ background: "#fff", border: "1px solid #F0E8E0" }}
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="font-playfair text-xl font-600 text-[#1A1A1A] mb-1">{member.name}</h3>
                  <p
                    className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase mb-4"
                    style={{ color: "#9B1B3A" }}
                  >
                    {member.role}
                  </p>

                  <p className="font-poppins font-300 text-[#2C2C2C]/70 text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="font-poppins text-[9px] font-400 tracking-wide px-2.5 py-1"
                        style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Social */}
                  <div className="flex gap-2 pt-4 border-t border-[#F0E8E0]">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white" style={{ border: "1px solid #E0D8D0", color: "#9B1B3A" }}>
                      <Linkedin size={14} />
                      <span className="font-poppins text-[9px] font-500 tracking-wide uppercase">LinkedIn</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white" style={{ border: "1px solid #E0D8D0", color: "#9B1B3A" }}>
                      <Mail size={14} />
                      <span className="font-poppins text-[9px] font-500 tracking-wide uppercase">Contact</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section
        className="py-20 lg:py-28 text-center"
        style={{ background: "#1A1A1A" }}
      >
        <div className="container">
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-white mb-4">
            Join Our Team
          </h2>
          <p className="font-poppins font-300 text-white/60 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            We're always looking for passionate professionals who share our vision of elevating love.
          </p>
          <button
            className="btn-amora-primary"
            onClick={() => window.location.href = "mailto:careers@amoraxperience.com"}
          >
            <span>View Opportunities</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
