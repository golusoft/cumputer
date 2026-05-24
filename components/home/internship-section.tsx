"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { internshipPhases, internshipFeatures } from "@/lib/data";

export function InternshipSection() {
  return (
    <section id="internship" className="section relative">
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-30 pointer-events-none" />

      <div className="container relative">
        <SectionHeading
          eyebrow="Internship Program"
          title={
            <>
              From classroom to{" "}
              <span className="gradient-text">production engineer</span> in 12 weeks
            </>
          }
          description="A rigorous, mentor-led internship program designed to make you industry-ready. Live projects, real teams, real outcomes."
        />

        {/* Timeline */}
        <div className="mt-20 relative">
          {/* Vertical line for desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-violet-500/40 to-transparent -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-16">
            {internshipPhases.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  i % 2 === 0 ? "" : "lg:[&>:first-child]:order-2"
                }`}
              >
                <div className={`${i % 2 === 0 ? "lg:text-right lg:pr-12" : "lg:pl-12"}`}>
                  <p className="text-xs uppercase tracking-[0.2em] text-primary-300 mb-3 font-mono">
                    {phase.phase} · {phase.duration}
                  </p>
                  <h3 className="h-display text-2xl md:text-3xl mb-4">{phase.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {phase.description}
                  </p>
                </div>

                <div className={`${i % 2 === 0 ? "lg:pl-12" : "lg:text-right lg:pr-12"} relative`}>
                  {/* Node on timeline (desktop) */}
                  <div
                    className={`hidden lg:block absolute top-1/2 ${
                      i % 2 === 0 ? "-left-3" : "-right-3"
                    } -translate-y-1/2`}
                  >
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-violet-500 blur-md opacity-70" />
                      <div className="relative h-6 w-6 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 border-4 border-background" />
                    </div>
                  </div>
                  <div className="glass-card p-6 inline-flex items-center gap-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg">
                      <phase.icon className="size-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-display font-semibold">{phase.phase}</p>
                      <p className="text-sm text-muted-foreground">{phase.duration}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 glass-card p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="h-display text-3xl md:text-4xl mb-4">
                Every internship includes
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We don't just teach. We mentor, ship, and place. Our internship
                program is designed to make you stand out in any technical
                interview.
              </p>
              <Button asChild size="lg">
                <Link href="/internship">
                  Apply now <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {internshipFeatures.map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
                  <span className="text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
