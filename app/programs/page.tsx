import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { courses } from "@/lib/data";
import { Check, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Career-ready programs in AI, Full Stack, Web Development, IoT, Digital Marketing, Graphic Design, Office Productivity, and Hardware & Networking.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title={
          <>
            Programs that turn ambition into{" "}
            <span className="gradient-text">a career</span>
          </>
        }
        description="Project-based, mentor-led, outcome-driven. Choose a program and start building from week one."
      />

      <section className="section">
        <div className="container">
          <div className="space-y-6">
            {courses.map((course, i) => (
              <article
                key={course.slug}
                id={course.slug}
                className="glass-card p-8 md:p-10 group hover:border-white/20 transition-all scroll-mt-32"
              >
                <div className="grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-3">
                    <div
                      className={cn(
                        "inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg mb-5",
                        course.accent
                      )}
                    >
                      <course.icon className="size-6" />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 font-mono">
                      0{i + 1}
                    </p>
                    <h2 className="h-display text-2xl md:text-3xl mb-2">
                      {course.title}
                    </h2>
                    <p className="text-sm text-primary-300">{course.short}</p>
                    {course.highlight && (
                      <Badge variant="default" className="mt-3">
                        {course.highlight}
                      </Badge>
                    )}
                  </div>

                  <div className="lg:col-span-6">
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {course.description}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
                      What you'll learn
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {course.modules.map((m) => (
                        <li
                          key={m}
                          className="flex items-center gap-2 text-sm"
                        >
                          <Check className="size-4 text-primary-400" /> {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          Duration
                        </p>
                        <p className="font-display font-medium mt-1">
                          {course.duration}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                          Level
                        </p>
                        <p className="font-display font-medium mt-1">
                          {course.level}
                        </p>
                      </div>
                    </div>
                    <Button asChild className="w-full">
                      <Link href={`/contact?program=${course.slug}`}>
                        Enroll <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
