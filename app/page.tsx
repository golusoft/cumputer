import { Hero } from "@/components/home/hero";
import { TrustSection } from "@/components/home/trust-section";
import { AboutSection } from "@/components/home/about-section";
import { ProgramsSection } from "@/components/home/programs-section";
import { ServicesSection } from "@/components/home/services-section";
import { InternshipSection } from "@/components/home/internship-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { GallerySection } from "@/components/home/gallery-section";
import { FaqSection } from "@/components/home/faq-section";
import { ContactSection } from "@/components/home/contact-section";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <AboutSection />
      <ProgramsSection />
      <ServicesSection />
      <InternshipSection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
