"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";

const items = [
  { label: "Classroom session", h: "h-72", grad: "from-violet-600/30 to-fuchsia-600/30" },
  { label: "AI workshop", h: "h-56", grad: "from-cyan-500/30 to-blue-600/30" },
  { label: "Coding lab", h: "h-64", grad: "from-emerald-500/30 to-teal-600/30" },
  { label: "Internship demo day", h: "h-80", grad: "from-fuchsia-600/30 to-pink-600/30" },
  { label: "Hackathon", h: "h-60", grad: "from-amber-500/30 to-orange-600/30" },
  { label: "Group project", h: "h-72", grad: "from-purple-500/30 to-indigo-600/30" },
  { label: "Mentor 1:1", h: "h-56", grad: "from-rose-500/30 to-pink-600/30" },
  { label: "Certificate ceremony", h: "h-64", grad: "from-sky-500/30 to-cyan-600/30" },
  { label: "Live project sprint", h: "h-72", grad: "from-violet-500/30 to-purple-600/30" },
];

export function GallerySection() {
  // Distribute into 3 columns
  const cols = [items.filter((_, i) => i % 3 === 0), items.filter((_, i) => i % 3 === 1), items.filter((_, i) => i % 3 === 2)];

  return (
    <section className="section relative">
      <div className="container">
        <SectionHeading
          eyebrow="Life at Radha Computech"
          title={
            <>
              Inside our <span className="gradient-text">campus</span>
            </>
          }
          description="Workshops, hackathons, mentor sessions, and demo days — life at Radha Computech is built around shipping and shipping fast."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {cols.map((col, ci) => (
            <div key={ci} className="space-y-4">
              {col.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: ci * 0.05 + i * 0.05 }}
                  className={`relative ${item.h} rounded-2xl overflow-hidden border border-white/10 group cursor-pointer`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.grad} group-hover:scale-110 transition-transform duration-700`}
                  />
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm font-medium text-white">{item.label}</p>
                  </div>
                  {/* Shimmer */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute inset-0 shimmer" />
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
