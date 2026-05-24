"use client";

import { motion } from "framer-motion";
import { Target, Eye, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { whyChooseUs } from "@/lib/data";

export function AboutSection() {
  return (
    <section id="about" className="section relative">
      <div className="container">
        <SectionHeading
          eyebrow="About Radha Computech"
          title={
            <>
              An AI company.{" "}
              <span className="gradient-text">A learning platform.</span>{" "}
              A career launchpad.
            </>
          }
          description="We are building India's most ambitious AI-first education and technology company — combining world-class training with real industry outcomes."
        />

        {/* Mission + Vision */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Target,
              eyebrow: "Mission",
              title: "Empower the next generation",
              body: "To empower students and businesses with AI-driven education, industry-ready internships, and advanced technology solutions.",
              accent: "from-violet-500 to-fuchsia-500",
            },
            {
              icon: Eye,
              eyebrow: "Vision",
              title: "India's leading AI company",
              body: "To become India's leading AI-powered education and technology innovation company.",
              accent: "from-cyan-500 to-blue-500",
            },
          ].map((card, i) => (
            <motion.div
              key={card.eyebrow}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 md:p-10 group hover:border-white/20 transition-all"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.accent} text-white mb-6 shadow-lg`}
              >
                <card.icon className="size-5" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                {card.eyebrow}
              </p>
              <h3 className="h-display text-2xl md:text-3xl mb-4">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-primary-300 mb-3">
                Why us
              </p>
              <h3 className="h-display text-3xl md:text-4xl max-w-xl">
                Built different. Engineered for outcomes.
              </h3>
            </div>
            <Button asChild variant="outline">
              <Link href="/about">
                Learn more <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass-card p-6 group hover:border-primary/30 transition-all relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <item.icon className="size-6 text-primary-400 mb-4" />
                <h4 className="font-display font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
