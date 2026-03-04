/*
 * AMORA XPERIENCE — Home Page
 * Design Philosophy: "Ivory Sanctuary" — Luxury Hospitality Minimalism
 * Assembles all sections in order per the design brief
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import WellnessSection from "@/components/WellnessSection";
import MembershipSection from "@/components/MembershipSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FoundationSection from "@/components/FoundationSection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#FFF9F4" }}>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExperiencesSection />
      <HowItWorksSection />
      <WellnessSection />
      <MembershipSection />
      <TestimonialsSection />
      <FoundationSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
