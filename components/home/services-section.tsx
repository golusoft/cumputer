"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  return (
    <section id="services" className="section relative bg-gradient-to-b from-background via-violet-950/5 to-background">
      <div className="container">
        <SectionHeading
          eyebrow="For Businesses"
          title={
            <>
              Tech services that{" "}
              <span className="gradient-text">scale your business</span>
            </>
          }
          description="From AI automation to custom software, we partner with businesses to ship modern technology solutions that actually move the needle."
        />

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group relative glass-card p-7 hover:border-white/20 transition-all overflow-hidden"
            >
              <div
                className={cn(
                  "absolute -top-20 -right-20 h-48 w-48 rounded-full bg-gradient-to-br opacity-20 blur-3xl group-hover:opacity-40 transition-opacity",
                  service.accent
                )}
                aria-hidden
              />
              <div className="relative">
                <div
                  className={cn(
                    "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg mb-5",
                    service.accent
                  )}
                >
                  <service.icon className="size-5" />
                </div>
                <h3 className="h-display text-xl mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="size-3.5 text-primary-400" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg">
            <Link href="/contact">
              Start a project <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
