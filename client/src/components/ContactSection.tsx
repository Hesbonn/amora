/*
 * AMORA XPERIENCE — Contact / Concierge Section
 * Design: Clean form on ivory background with contact info sidebar
 */

import { useRef, useEffect, useState } from "react";
import { Phone, Mail, MessageCircle, Send, Check } from "lucide-react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", occasion: "", message: "" });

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
  };

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ background: "#FFF9F4" }} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">Begin Your Journey</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
            Speak to Our Concierge
          </h2>
          <p className="font-poppins font-300 text-[#2C2C2C]/70 text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Share your vision with us and we will craft an experience that exceeds every expectation.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 fade-up fade-up-delay-1">
            <h3 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-6">
              Get in Touch
            </h3>
            <div className="space-y-6">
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
                    className="w-11 h-11 flex items-center justify-center flex-shrink-0 transition-colors duration-300 group-hover:bg-[#9B1B3A]"
                    style={{ background: "#F8E6EB" }}
                  >
                    <Icon size={16} style={{ color: "#9B1B3A" }} className="group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/50 mb-0.5">
                      {label}
                    </div>
                    <div className="font-poppins text-sm font-400 text-[#1A1A1A] group-hover:text-[#9B1B3A] transition-colors">
                      {value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social */}
            <div className="mt-10">
              <div className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/50 mb-4">
                Follow Our Journey
              </div>
              <div className="flex gap-3">
                {["Instagram", "Facebook", "TikTok", "YouTube"].map((platform) => (
                  <button
                    key={platform}
                    className="font-poppins text-[9px] font-500 tracking-[0.1em] uppercase px-3 py-2 transition-all duration-300 hover:bg-[#9B1B3A] hover:text-white hover:border-[#9B1B3A]"
                    style={{ border: "1px solid #E7C37A", color: "#9B1B3A" }}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div
              className="mt-10 p-6"
              style={{ background: "#1A1A1A" }}
            >
              <h4 className="font-playfair text-lg font-600 text-white mb-2">
                Join the Amora Community
              </h4>
              <p className="font-poppins font-300 text-white/60 text-xs leading-relaxed mb-4">
                Receive curated love stories, exclusive offers, and wellness insights.
              </p>
              <div className="flex gap-0">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-white/10 border border-white/20 text-white placeholder-white/40 font-poppins text-xs px-4 py-3 outline-none focus:border-[#E7C37A] transition-colors"
                />
                <button
                  className="px-4 py-3 transition-colors duration-300 hover:bg-[#7a1530]"
                  style={{ background: "#9B1B3A" }}
                >
                  <Send size={14} style={{ color: "#FFF9F4" }} />
                </button>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 fade-up fade-up-delay-2">
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center p-12"
                style={{ border: "1px solid #E7C37A" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: "#F8E6EB" }}
                >
                  <Check size={28} style={{ color: "#9B1B3A" }} />
                </div>
                <h3 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-3">
                  Thank You
                </h3>
                <p className="font-poppins font-300 text-[#2C2C2C]/70 text-sm leading-relaxed max-w-xs">
                  Your message has been received. Our concierge team will be in touch within 24 hours to begin crafting your experience.
                </p>
                <div className="gold-divider mt-6" />
                <p className="font-great-vibes text-2xl mt-2" style={{ color: "#9B1B3A" }}>
                  Your story begins now.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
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

                <div>
                  <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                    Occasion / Service
                  </label>
                  <select
                    required
                    value={form.occasion}
                    onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                    className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors appearance-none"
                  >
                    <option value="" disabled>Select an occasion...</option>
                    <option>Proposal</option>
                    <option>Wedding</option>
                    <option>Anniversary</option>
                    <option>Honeymoon</option>
                    <option>Birthday Celebration</option>
                    <option>Luxury Transport</option>
                    <option>Wellness Retreat</option>
                    <option>Membership Inquiry</option>
                    <option>Corporate Event</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="font-poppins text-[10px] font-500 tracking-[0.15em] uppercase text-[#2C2C2C]/60 block mb-2">
                    Tell Us Your Vision
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share the details of your dream experience — the more you tell us, the better we can serve you..."
                    className="w-full bg-white border border-[#E0D8D0] font-poppins text-sm text-[#1A1A1A] placeholder-[#2C2C2C]/40 px-4 py-3.5 outline-none focus:border-[#9B1B3A] transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-amora-primary w-full justify-center py-4">
                  <span>Send My Enquiry</span>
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
  );
}
