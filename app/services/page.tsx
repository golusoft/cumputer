import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ServicesSection } from "@/components/home/services-section";
import { ContactSection } from "@/components/home/contact-section";

export const metadata: Metadata = {
  title: "Tech Services",
  description:
    "AI Automation, Software Development, Website Development, App Development, SEO, and Branding services for businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="For Businesses"
        title={
          <>
            World-class tech, <span className="gradient-text">delivered</span>
          </>
        }
        description="From AI automations to full SaaS products — we partner with teams to ship modern technology that moves the needle."
      />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
