/*
 * AMORA XPERIENCE — Terms & Conditions Page
 * Legal terms, conditions, and policies
 */

import { useRef, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsConditionsPage() {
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
          <h1 className="font-playfair text-5xl lg:text-6xl font-700 text-white leading-tight">
            Terms & Conditions
          </h1>
          <p className="font-poppins font-300 text-white/70 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 lg:py-32" ref={sectionRef}>
        <div className="container max-w-3xl">
          <div className="prose prose-lg fade-up" style={{ color: "#2C2C2C" }}>
            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">1. Agreement to Terms</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                By accessing and using the Amora Xperience website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">2. Use License</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                Permission is granted to temporarily download one copy of the materials (information or software) on Amora Xperience's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 font-poppins font-300 text-base mb-4">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">3. Disclaimer</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                The materials on Amora Xperience's website are provided on an 'as is' basis. Amora Xperience makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">4. Limitations</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                In no event shall Amora Xperience or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Amora Xperience's website, even if Amora Xperience or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">5. Accuracy of Materials</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                The materials appearing on Amora Xperience's website could include technical, typographical, or photographic errors. Amora Xperience does not warrant that any of the materials on its website are accurate, complete, or current. Amora Xperience may make changes to the materials contained on its website at any time without notice.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">6. Links</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                Amora Xperience has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Amora Xperience of the site. Use of any such linked website is at the user's own risk.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">7. Modifications</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                Amora Xperience may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">8. Governing Law</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which Amora Xperience operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">9. Cancellation Policy</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                Cancellations made 30 or more days in advance receive a full refund. Cancellations made within 30 days of the experience are subject to a 50% cancellation fee. No-shows forfeit the full payment. Exceptions may be made at Amora Xperience's sole discretion for emergencies or circumstances beyond the client's control.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">10. Confidentiality</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                All client information, including personal details, preferences, and experience details, is treated with complete confidentiality. We do not share client information with third parties without explicit consent, except as required by law.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">11. Liability Waiver</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                By booking an experience with Amora Xperience, you acknowledge that you are aware of the risks associated with the activities involved and voluntarily assume all risks. You agree to release and hold harmless Amora Xperience, its officers, employees, and agents from any claims, damages, or losses arising from your participation.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="font-playfair text-2xl font-600 text-[#1A1A1A] mb-4">12. Contact Information</h2>
              <p className="font-poppins font-300 leading-relaxed text-base mb-4">
                If you have any questions about these Terms & Conditions, please contact us at:
              </p>
              <div className="bg-[#F8E6EB] p-6 border border-[#E7C37A]">
                <p className="font-poppins font-400 text-[#1A1A1A] mb-2">Amora Xperience</p>
                <p className="font-poppins font-300 text-[#2C2C2C]">Email: legal@amoraxperience.com</p>
                <p className="font-poppins font-300 text-[#2C2C2C]">Phone: +1 (800) AMORA-XP</p>
              </div>
            </div>

            <p className="font-poppins font-300 text-[#2C2C2C]/60 text-sm italic mt-8">
              Last updated: March 2025
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
