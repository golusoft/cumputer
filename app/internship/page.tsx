import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InternshipSection } from "@/components/home/internship-section";
import { ContactSection } from "@/components/home/contact-section";

export const metadata: Metadata = {
  title: "Internship Program",
  description:
    "Industry-ready 12-week internship program in AI, Full Stack, and Software Engineering. Live projects, certified mentors, placement support.",
  alternates: { canonical: "/internship" },
};

export default function InternshipPage() {
  return (
    <>
      <PageHero
        eyebrow="Internship Program"
        title={
          <>
            From classroom to{" "}
            <span className="gradient-text">production engineer</span>
          </>
        }
        description="A 12-week, mentor-led internship that takes you from foundations to shipping production code with industry teams."
      />
      <InternshipSection />
      <ContactSection />
    </>
  );
}
