"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProgramsSection() {
  return (
    <section id="programs" className="section relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="container relative">
        <SectionHeading
          eyebrow="Programs"
          title={
            <>
              Career-ready programs in{" "}
              <span className="gradient-text">future-proof tech</span>
            </>
          }
          description="From AI to embedded systems, build the skills employers actually need. Every program is project-based, mentor-led, and outcome-driven."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course, i) => (
            <motion.article
              key={course.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group relative glass-card p-7 hover:border-white/20 transition-all"
            >
              {/* Hover glow */}
              <div
                className={cn(
                  "absolute -inset-px rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-30 transition-opacity blur-xl",
                  course.accent
                )}
                aria-hidden
              />
              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg",
                      course.accent
                    )}
                  >
                    <course.icon className="size-5" />
                  </div>
                  {course.highlight && (
                    <Badge variant="default">{course.highlight}</Badge>
                  )}
                </div>

                <h3 className="h-display text-2xl mb-1">{course.title}</h3>
                <p className="text-sm text-primary-300 mb-3">{course.short}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {course.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {course.modules.slice(0, 4).map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="size-3.5 text-primary-400" />
                      {m}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-5 border-t border-white/10">
                  <div className="text-xs text-muted-foreground">
                    <p className="text-foreground font-medium">{course.duration}</p>
                    <p>{course.level}</p>
                  </div>
                  <Link
                    href={`/programs#${course.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-300 hover:text-primary-200 transition-colors"
                  >
                    Learn more
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" variant="secondary">
            <Link href="/programs">
              View all programs <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
