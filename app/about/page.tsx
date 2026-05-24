import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { AboutSection } from "@/components/home/about-section";
import { TrustSection } from "@/components/home/trust-section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { timeline } from "@/lib/data";
import { ArrowRight, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, founded by ${siteConfig.founder}. India's next generation AI + EdTech + Software company in Sheikhpura, Bihar.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Building India's <span className="gradient-text">future tech leaders</span>
          </>
        }
        description={`${siteConfig.name} is an AI + EdTech + Software company founded in 2025. From our campus in Sheikhpura, Bihar, we're building a national-scale platform for the next generation of engineers.`}
      />

      <TrustSection />
      <AboutSection />

      {/* Timeline */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-300 mb-3">
              Journey
            </p>
            <h2 className="h-display text-4xl md:text-5xl">
              From idea to <span className="gradient-text">national impact</span>
            </h2>
          </div>
          <div className="relative max-w-3xl">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/0 via-violet-500/40 to-violet-500/0 md:-translate-x-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-10">
                  <div
                    className={`md:text-right ${i % 2 === 1 ? "md:order-2 md:text-left" : ""}`}
                  >
                    <div className="absolute left-0 md:left-1/2 top-2 md:-translate-x-1/2">
                      <div className="relative h-8 w-8">
                        <span className="absolute inset-0 rounded-full bg-violet-500/30 blur-md" />
                        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 border-4 border-background text-[10px] font-bold text-white">
                          {i + 1}
                        </span>
                      </div>
                    </div>
                    <p className="font-mono text-xs text-primary-300 mb-1">{item.year}</p>
                    <h3 className="h-display text-xl mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <div />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder message */}
      <section className="section">
        <div className="container">
          <div className="glass-card p-8 md:p-14 max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute -top-32 right-0 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
            <Quote className="size-10 text-primary-400/40 mb-6" />
            <blockquote className="text-2xl md:text-3xl h-display leading-snug text-balance mb-8">
              "I founded Radha Computech with one mission — to make world-class
              AI and software education accessible to every ambitious student in
              India. We don't teach coding. We build engineers."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-lg font-bold text-white">
                PK
              </div>
              <div>
                <p className="font-display font-semibold">{siteConfig.founder}</p>
                <p className="text-sm text-muted-foreground">Founder & Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container">
          <div className="flex justify-center">
            <Button asChild size="lg">
              <Link href="/contact">
                Talk to our team <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
