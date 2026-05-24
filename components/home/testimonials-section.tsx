"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  // Split into 3 columns for masonry feel
  const cols = [
    testimonials.filter((_, i) => i % 3 === 0),
    testimonials.filter((_, i) => i % 3 === 1),
    testimonials.filter((_, i) => i % 3 === 2),
  ];

  return (
    <section id="success" className="section relative">
      <div className="container">
        <SectionHeading
          eyebrow="Student Success"
          title={
            <>
              Real students.{" "}
              <span className="gradient-text">Real outcomes.</span>
            </>
          }
          description="From first-time coders to working engineers — here's what our students say after shipping live projects with us."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {cols.map((col, ci) => (
            <div key={ci} className="space-y-5">
              {col.map((t, i) => (
                <motion.figure
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: ci * 0.1 + i * 0.1 }}
                  className="glass-card p-6 relative"
                >
                  <Quote className="size-6 text-primary-400/40 mb-3" />
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="size-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-relaxed mb-5">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-sm font-semibold text-white">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{t.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {t.role} · {t.company}
                      </div>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
