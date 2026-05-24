import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Logo } from "./logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const programs = [
  { href: "/programs#artificial-intelligence", label: "Artificial Intelligence" },
  { href: "/programs#full-stack-development", label: "Full Stack Development" },
  { href: "/programs#web-development", label: "Web Development" },
  { href: "/programs#iot-embedded-systems", label: "IoT & Embedded Systems" },
  { href: "/programs#digital-marketing", label: "Digital Marketing" },
];

const services = [
  { href: "/services#ai-automation", label: "AI Automation" },
  { href: "/services#software-development", label: "Software Development" },
  { href: "/services#website-development", label: "Website Development" },
  { href: "/services#app-development", label: "App Development" },
  { href: "/services#seo", label: "SEO & Marketing" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/internship", label: "Internship Program" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/refund", label: "Refund Policy" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20 overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[80%] rounded-full bg-violet-600/10 blur-3xl" />

      <div className="container relative pt-20 pb-10">
        {/* Newsletter */}
        <div className="glass-card p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="h-display text-3xl md:text-4xl mb-3">
                Build the future <span className="gradient-text">with us</span>
              </h3>
              <p className="text-muted-foreground">
                Get monthly insights on AI, careers, and tech — straight to your inbox.
              </p>
            </div>
            <form className="flex flex-col sm:flex-row gap-3">
              <Input type="email" placeholder="you@email.com" required className="flex-1" />
              <Button type="submit" size="lg">
                Subscribe <ArrowUpRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10">
          <div className="col-span-2 lg:col-span-2">
            <Logo />
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              {siteConfig.tagline}. India's next generation AI & EdTech company,
              empowering students and businesses with future-ready technology.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`tel:${siteConfig.contact.phone1}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="size-4" /> {siteConfig.contact.phone1}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="size-4" /> {siteConfig.contact.email}
              </a>
              <p className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="size-4 mt-0.5 shrink-0" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} – {siteConfig.address.pincode}
                </span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm">Programs</h4>
            <ul className="space-y-2.5">
              {programs.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm">Services</h4>
            <ul className="space-y-2.5">
              {services.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2.5">
              {company.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2.5">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. ·{" "}
            <span className="font-mono">CIN: {siteConfig.cin}</span>
          </div>
          <div className="flex items-center gap-2">
            {[
              { href: siteConfig.social.facebook, Icon: Facebook, label: "Facebook" },
              { href: siteConfig.social.instagram, Icon: Instagram, label: "Instagram" },
              { href: siteConfig.social.linkedin, Icon: Linkedin, label: "LinkedIn" },
              { href: siteConfig.social.twitter, Icon: Twitter, label: "Twitter" },
              { href: siteConfig.social.youtube, Icon: Youtube, label: "YouTube" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/25 hover:bg-white/5 transition-all"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
