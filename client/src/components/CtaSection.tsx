/*
 * AMORA XPERIENCE — Final CTA Section
 * Design: Full-width cinematic photography with emotional headline
 */

import { useRef, useEffect } from "react";

const CTA_IMAGE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663401910962/7FWepMQ8HXEGCeoVXx9n26/amora-hero-mn3uka6ffeYkGvVCSyfGee.webp";

export default function CtaSection() {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative py-32 lg:py-48 flex items-center justify-center"
      style={{
        backgroundImage: `url(${CTA_IMAGE})`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
        backgroundAttachment: "fixed",
      }}
      ref={sectionRef}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="fade-up">
          <span className="font-great-vibes text-4xl" style={{ color: "#E7C37A" }}>
            Your Story Awaits
          </span>
        </div>
        <div className="gold-divider mt-4 mb-6" />
        <h2 className="font-playfair text-4xl lg:text-6xl font-700 text-white leading-tight fade-up fade-up-delay-1">
          Your Love Story
          <br />
          <em className="font-playfair font-400 italic" style={{ color: "#F8E6EB" }}>
            Deserves Excellence.
          </em>
        </h2>
        <p className="font-poppins font-300 text-white/75 text-base lg:text-lg mt-6 leading-relaxed max-w-xl mx-auto fade-up fade-up-delay-2">
          Let us craft an experience so extraordinary that it becomes the story you tell for the rest of your lives.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 fade-up fade-up-delay-3">
          <button
            className="btn-amora-primary"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>Plan My Experience</span>
          </button>
          <button
            className="btn-amora-outline"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Speak to a Concierge
          </button>
        </div>
      </div>
    </section>
  );
}
