"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play, Brain, Code2, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AuroraBackground } from "@/components/effects/aurora-background";

const floatingCards = [
  { icon: Brain, label: "AI Training", x: "-12%", y: "10%", delay: 0 },
  { icon: Code2, label: "Full Stack", x: "85%", y: "20%", delay: 0.3 },
  { icon: Cpu, label: "IoT Systems", x: "-8%", y: "70%", delay: 0.6 },
  { icon: Sparkles, label: "AI Automation", x: "82%", y: "75%", delay: 0.9 },
];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-32 pb-20 overflow-hidden">
      <AuroraBackground />

      {/* Floating glass cards */}
      <div className="absolute inset-0 hidden md:block pointer-events-none">
        {floatingCards.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: c.delay + 0.5 }}
            style={{ left: c.x, top: c.y }}
            className="absolute"
          >
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: c.delay,
              }}
              className="glass-card px-4 py-3 flex items-center gap-2.5 shadow-2xl"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                <c.icon className="size-4" />
              </span>
              <span className="text-sm font-medium whitespace-nowrap">{c.label}</span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="glow" className="mb-6">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Now enrolling — Spring 2026 cohort
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="h-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-balance"
          >
            India's next generation{" "}
            <span className="gradient-text">AI &amp; Tech</span>{" "}
            learning platform
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed"
          >
            Industry-ready internships, AI training, and software solutions
            engineered for the future. Built by engineers, for future engineers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button asChild size="lg">
              <Link href="/programs">
                Start Learning <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/programs">Explore Programs</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/internship">
                <Play className="size-4" /> Apply Internship
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-14"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">
              Trusted by 1000+ students across India
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap opacity-60">
              {["Next.js", "React", "Python", "TensorFlow", "Node.js", "AWS"].map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs text-muted-foreground tracking-wider"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
