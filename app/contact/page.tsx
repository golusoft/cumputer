import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactSection } from "@/components/home/contact-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Radha Computech Pvt. Ltd. — Sheikhpura, Bihar. AI training, internships, and tech services.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let's <span className="gradient-text">talk</span>
          </>
        }
        description="We respond within 24 hours during business days. For urgent queries, message us on WhatsApp."
      />
      <ContactSection />
    </>
  );
}
