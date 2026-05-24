"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function CtaSection() {
  return (
    <section className="section relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/50 via-fuchsia-950/30 to-cyan-950/40 p-12 md:p-20 text-center"
        >
          {/* Decoration */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[80%] rounded-full bg-violet-500/30 blur-3xl" />
          <div className="absolute inset-0 bg-grid bg-grid-fade opacity-30" />

          <div className="relative">
            <Badge variant="glow" className="mb-6">
              <Sparkles className="size-3.5" /> Limited seats — Spring 2026
            </Badge>
            <h2 className="h-display text-4xl md:text-6xl mb-6 max-w-3xl mx-auto text-balance">
              Your future in tech{" "}
              <span className="gradient-text">starts here</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 text-balance">
              Join 1000+ students learning AI, full-stack, and modern software
              engineering with industry mentors.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/programs">
                  Browse programs <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Talk to advisor</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
