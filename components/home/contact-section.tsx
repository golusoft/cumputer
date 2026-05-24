"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { useState } from "react";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section relative">
      <div className="container">
        <SectionHeading
          eyebrow="Contact Us"
          title={
            <>
              Let's build <span className="gradient-text">something great</span>
            </>
          }
          description="Whether you're a student looking to learn or a business looking to ship, we'd love to talk."
        />

        <div className="mt-16 grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 glass-card p-8 md:p-10"
          >
            <h3 className="h-display text-2xl mb-2">Send us a message</h3>
            <p className="text-sm text-muted-foreground mb-8">
              We'll get back within 24 hours during business days.
            </p>

            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium block mb-2">Name</label>
                  <Input placeholder="Your name" required />
                </div>
                <div>
                  <label className="text-sm font-medium block mb-2">Phone</label>
                  <Input type="tel" placeholder="+91 ..." required />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Email</label>
                <Input type="email" placeholder="you@email.com" required />
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">
                  I'm interested in
                </label>
                <select
                  className="flex h-12 w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-2 text-base focus:outline-none focus:border-primary/40"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose an option
                  </option>
                  <option>AI Training</option>
                  <option>Full Stack Development</option>
                  <option>Internship Program</option>
                  <option>Tech Services (for business)</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium block mb-2">Message</label>
                <Textarea placeholder="Tell us a bit more..." required />
              </div>
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                {submitted ? "Message sent" : "Send message"}
                <Send className="size-4" />
              </Button>
              {submitted && (
                <p className="text-sm text-emerald-400">
                  Thanks! We'll be in touch shortly.
                </p>
              )}
            </form>
          </motion.div>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="glass-card p-7">
              <h3 className="h-display text-xl mb-5">Office</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Visit us</p>
                    <p className="text-muted-foreground mt-1">
                      {siteConfig.address.line1}, {siteConfig.address.city},
                      <br />
                      {siteConfig.address.state} – {siteConfig.address.pincode}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="size-5 text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Call us</p>
                    <a
                      href={`tel:${siteConfig.contact.phone1}`}
                      className="text-muted-foreground hover:text-foreground transition-colors block"
                    >
                      {siteConfig.contact.phone1}
                    </a>
                    <a
                      href={`tel:${siteConfig.contact.phone2}`}
                      className="text-muted-foreground hover:text-foreground transition-colors block"
                    >
                      {siteConfig.contact.phone2}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="size-5 text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-muted-foreground hover:text-foreground transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="size-5 text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Hours</p>
                    <p className="text-muted-foreground mt-1">{siteConfig.hours.weekdays}</p>
                    <p className="text-muted-foreground">{siteConfig.hours.saturday}</p>
                    <p className="text-muted-foreground">{siteConfig.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="glass-card p-2 overflow-hidden">
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps?q=Chandni+Chowk+Sheikhpura+Bihar+811105&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full grayscale-[40%] contrast-110 brightness-90"
                  title="Radha Computech location map"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
