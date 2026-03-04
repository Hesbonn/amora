/*
 * AMORA XPERIENCE — How It Works Section
 * Design: Minimalist 4-step process on blush rose background
 */

import { useRef, useEffect } from "react";
import { MessageCircle, Sliders, CheckCircle, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Consultation",
    description: "Share your vision with our dedicated concierge team. Every detail matters — from the occasion to your deepest preferences.",
  },
  {
    number: "02",
    icon: Sliders,
    title: "Customization",
    description: "We craft a bespoke proposal tailored entirely to your story, incorporating every element that makes your love unique.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Confirmation",
    description: "Review and approve every detail with complete transparency. Your satisfaction is our absolute priority before we proceed.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Execution & Magic",
    description: "Our expert team brings your vision to life with flawless precision, allowing you to be fully present in the moment.",
  },
];

export default function HowItWorksSection() {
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

  return (
    <section className="py-24 lg:py-32" style={{ background: "#F8E6EB" }} ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <span className="section-label">The Process</span>
          <div className="gold-divider" />
          <h2 className="font-playfair text-4xl lg:text-5xl font-600 text-[#1A1A1A] mt-2">
            How It Works
          </h2>
          <p className="font-poppins font-300 text-[#2C2C2C]/70 text-base mt-4 max-w-lg mx-auto leading-relaxed">
            From first conversation to unforgettable moment — a seamless journey in four elegant steps.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px"
            style={{ background: "linear-gradient(90deg, transparent, #E7C37A, #E7C37A, transparent)" }}
          />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`text-center relative fade-up fade-up-delay-${i + 1}`}
              >
                {/* Icon circle */}
                <div className="relative inline-flex mb-6">
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center mx-auto relative z-10"
                    style={{ background: "#FFF9F4", border: "2px solid #E7C37A" }}
                  >
                    <Icon size={28} style={{ color: "#9B1B3A" }} />
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center font-poppins text-[10px] font-600 z-20"
                    style={{ background: "#9B1B3A", color: "#FFF9F4" }}
                  >
                    {i + 1}
                  </span>
                </div>

                <h3 className="font-playfair text-xl font-600 text-[#1A1A1A] mb-3">{step.title}</h3>
                <p className="font-poppins font-300 text-[#2C2C2C]/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-14 fade-up">
          <button
            className="btn-amora-primary"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>Begin Your Journey</span>
          </button>
        </div>
      </div>
    </section>
  );
}
