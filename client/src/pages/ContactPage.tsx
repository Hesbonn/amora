/*
 * AMORA XPERIENCE — Contact Page
 * Full contact page with form, contact info, and map
 */

import { useRef, useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, Mail, MessageCircle, MapPin, Clock, Send, Check } from "lucide-react";

export default function ContactPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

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
            Let's Connect
          </span>
          <div className="gold-divider mt-4 mb-6" />
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Get in Touch
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Our concierge team is ready to help bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="fade-up">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-8">Contact Information</h2>

              <div className="space-y-8">
                {[
                  { icon: Phone, label: "Phone", value: "+1 (800) AMORA-XP", href: "tel:+18002667297" },
                  { icon: Mail, label: "Email", value: "concierge@amoraxperience.com", href: "mailto:concierge@amoraxperience.com" },
                  { icon: MessageCircle, label: "WhatsApp", value: "+1 (800) AMORA-XP", href: "https://wa.me/18002667297" },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-4 group"
                  >
                    <div
                      className="w-12 h-12 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-[#9B1B3A] group-hover:text-white"
                      style={{ background: "#F8E6EB", color: "#9B1B3A" }}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/50 mb-1">
                        {label}
                      </div>
                      <div className="font-poppins text-base font-400 text-[#1A1A1A] group-hover:text-[#9B1B3A] transition-colors">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Office Hours */}
              <div className="mt-12 pt-12 border-t border-[#E0D8D0]">
                <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <Clock size={18} style={{ color: "#9B1B3A" }} />
                  Office Hours
                </h3>
                <div className="space-y-2 font-poppins font-300 text-[#2C2C2C]/70 text-sm">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: By appointment</p>
                  <p className="text-xs text-[#2C2C2C]/50 mt-3">24/7 emergency concierge available for members</p>
                </div>
              </div>

              {/* Locations */}
              <div className="mt-12 pt-12 border-t border-[#E0D8D0]">
                <h3 className="font-playfair text-lg font-600 text-[#1A1A1A] mb-4 flex items-center gap-2">
                  <MapPin size={18} style={{ color: "#9B1B3A" }} />
                  Global Presence
                </h3>
                <div className="space-y-2 font-poppins font-300 text-[#2C2C2C]/70 text-sm">
                  <p>Headquarters: Dubai, UAE</p>
                  <p>Operations: 18 Countries</p>
                  <p>Team Members: 200+</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 fade-up fade-up-delay-1">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-8">Send us a Message</h2>

              {submitted ? (
                <div
                  className="h-full flex flex-col items-center justify-center text-center p-12"
                  style={{ border: "1px solid #E7C37A", background: "#F8E6EB" }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "#9B1B3A" }}
                  >
                    <Check size={28} style={{ color: "#FFF9F4" }} />
                  </div>
                  <h3 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-3">
                    Message Received
                  </h3>
                  <p className="font-poppins font-300 text-[#2C2C2C]/70 text-base leading-relaxed max-w-xs">
                    Thank you for reaching out. Our concierge team will be in touch within 24 hours.
                  </p>
                  <div className="gold-divider mt-6" />
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="How can we help?"
                        className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your vision..."
                      className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-amora-primary w-full justify-center py-4">
                    <span>Send Message</span>
                    <Send size={14} />
                  </button>

                  <p className="font-poppins font-300 text-[#2C2C2C]/50 text-xs text-center leading-relaxed">
                    Your privacy is our priority. All enquiries are handled with complete discretion.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
