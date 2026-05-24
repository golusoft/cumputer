import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on AI, careers, software engineering, and technology trends from the Radha Computech team.",
  alternates: { canonical: "/blog" },
};

// Mock posts — easily swapped for CMS later (Sanity/Contentlayer/MDX)
const posts = [
  {
    slug: "ai-careers-india-2026",
    title: "AI careers in India 2026 — what you need to know",
    excerpt:
      "The AI job market in India is exploding. Here's a guide to the highest-paying roles, required skills, and how to break in.",
    category: "AI",
    date: "May 18, 2026",
    readTime: "7 min",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    slug: "full-stack-roadmap-2026",
    title: "The 2026 Full Stack Developer roadmap",
    excerpt:
      "From HTML to deploying production Next.js apps — the complete, opinionated roadmap to becoming a full-stack engineer.",
    category: "Engineering",
    date: "May 12, 2026",
    readTime: "10 min",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    slug: "internship-tips",
    title: "How to land a tech internship — even with no experience",
    excerpt:
      "Six strategies that actually work, distilled from helping 1000+ students land internships and full-time roles.",
    category: "Careers",
    date: "May 4, 2026",
    readTime: "5 min",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    slug: "prompt-engineering-essentials",
    title: "Prompt engineering: the new programming literacy",
    excerpt:
      "Why every engineer needs to master prompt engineering, and a practical framework you can use today.",
    category: "AI",
    date: "April 27, 2026",
    readTime: "8 min",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    slug: "iot-edge-ai",
    title: "Edge AI is the next frontier — here's why",
    excerpt:
      "From smart factories to wearables, edge AI is transforming everything. We break down the architecture and opportunities.",
    category: "IoT",
    date: "April 20, 2026",
    readTime: "6 min",
    accent: "from-amber-500 to-orange-500",
  },
  {
    slug: "design-for-developers",
    title: "Design for developers — a 30-minute crash course",
    excerpt:
      "You don't need to be a designer to ship beautiful products. Here are the rules that take you 80% of the way.",
    category: "Design",
    date: "April 12, 2026",
    readTime: "9 min",
    accent: "from-purple-500 to-indigo-500",
  },
];

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Ideas at the edge of <span className="gradient-text">AI & code</span>
          </>
        }
        description="Tutorials, opinions, and deep dives — written by the engineers at Radha Computech."
      />

      <section className="section">
        <div className="container">
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="block glass-card p-8 md:p-10 mb-10 group hover:border-white/20 transition-all"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div
                className={`relative aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br ${featured.accent}`}
              >
                <div className="absolute inset-0 bg-grid opacity-20" />
              </div>
              <div>
                <Badge variant="default" className="mb-4">
                  Featured · {featured.category}
                </Badge>
                <h2 className="h-display text-3xl md:text-4xl mb-4 group-hover:gradient-text transition-all">
                  {featured.title}
                </h2>
                <p className="text-muted-foreground mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="size-3.5" /> {featured.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5" /> {featured.readTime}
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="glass-card p-6 group hover:border-white/20 transition-all"
              >
                <div
                  className={`relative aspect-[16/9] rounded-xl overflow-hidden bg-gradient-to-br ${p.accent} mb-5`}
                >
                  <div className="absolute inset-0 bg-grid opacity-20" />
                </div>
                <Badge variant="outline" className="mb-3">
                  {p.category}
                </Badge>
                <h3 className="h-display text-xl mb-3 group-hover:text-primary-300 transition-colors">
                  {p.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-5">
                  {p.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.date}</span>
                    <span>·</span>
                    <span>{p.readTime}</span>
                  </div>
                  <ArrowUpRight className="size-4 text-primary-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
