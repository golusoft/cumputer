# Radha Computech Pvt. Ltd. — Official Website

> Building Future Tech Leaders. India's next generation AI + EdTech + Software company.

A premium, futuristic, conversion-focused website for **Radha Computech Pvt. Ltd.** — designed and engineered to feel like a national-scale AI startup (think Apple × Stripe × Linear × Vercel × OpenAI).

**Stack:** Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · GSAP · Lenis · Lucide · Radix UI

---

## ✨ Features

- 🎨 **Ultra-premium dark UI** with glassmorphism, mesh gradients, and animated aurora backgrounds
- ⚡ **Smooth scroll** with Lenis, scroll progress indicator, and cursor glow effect
- 🧩 **Modular architecture** — every section is a reusable component
- 🌗 **Light / dark mode** via `next-themes`
- 📱 **Mobile-first responsive** design with a polished hamburger nav
- 🔍 **SEO-optimized** — metadata API, sitemap, robots, JSON-LD structured data, dynamic OG image
- 🚀 **Performance-first** — Next.js App Router, edge OG generation, font optimization
- ♿ **Accessible** primitives via Radix UI
- 💬 **WhatsApp floating action button** for instant lead capture
- 🛠 **Admin dashboard scaffold** ready to wire to your CMS or backend
- 📝 **Blog-ready** structure (mocked content, easily swappable for MDX / Sanity / Contentlayer)

---

## 📂 Project structure

```
.
├── app/
│   ├── (pages)/
│   │   ├── about/page.tsx
│   │   ├── programs/page.tsx
│   │   ├── internship/page.tsx
│   │   ├── services/page.tsx
│   │   ├── blog/page.tsx
│   │   └── contact/page.tsx
│   ├── admin/                  # Admin dashboard scaffold
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Home
│   ├── globals.css
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── manifest.ts
│   ├── opengraph-image.tsx     # Edge-rendered OG image
│   ├── not-found.tsx
│   └── loading.tsx
├── components/
│   ├── ui/                     # Button, Badge, Input, Accordion, ...
│   ├── layout/                 # Navbar, Footer, Logo, WhatsApp FAB
│   ├── effects/                # CursorGlow, ScrollProgress, SmoothScroll, AnimatedCounter, Aurora
│   ├── home/                   # Hero, About, Programs, Services, Internship, Testimonials, ...
│   ├── theme-provider.tsx
│   ├── theme-toggle.tsx
│   ├── page-hero.tsx
│   └── json-ld.tsx
├── lib/
│   ├── site.ts                 # Site config, brand info, contact details
│   ├── data.ts                 # Courses, services, FAQs, testimonials, timeline
│   └── utils.ts
├── public/
│   └── favicon.svg
└── tailwind.config.ts
```

---

## 🚀 Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

---

## 🧠 Customization

| What           | Where                                          |
| -------------- | ---------------------------------------------- |
| Brand info     | `lib/site.ts`                                  |
| Courses        | `lib/data.ts` → `courses`                      |
| Services       | `lib/data.ts` → `services`                     |
| Testimonials   | `lib/data.ts` → `testimonials`                 |
| FAQs           | `lib/data.ts` → `faqs`                         |
| Timeline       | `lib/data.ts` → `timeline`                     |
| Color tokens   | `app/globals.css` (CSS variables)              |
| Tailwind theme | `tailwind.config.ts`                           |

All copy that mentions Radha Computech, the founder, contact, CIN, address, and phone numbers is centralized in `lib/site.ts` — change once, propagated everywhere.

---

## 🔍 SEO

- **Title template** & **canonical URLs** per route
- **Open Graph** + **Twitter** cards (dynamic image at `/opengraph-image`)
- **JSON-LD** `EducationalOrganization` + `WebSite` schema with founder, address, hours, CIN, social links
- **Sitemap.xml** & **robots.txt** auto-generated
- **Keywords** targeted: *Best Computer Institute Sheikhpura · AI Training Bihar · Internship in Bihar · Full Stack Training Bihar · Website Development Sheikhpura · AI Internship India · Computer Education Bihar*

---

## 📦 Deployment

This project is **Vercel-ready** out of the box — push to GitHub, import the repo on Vercel, and you're live. No env vars required for the base build.

For the contact form, plug in your favorite handler (Resend, Formspree, a Next.js Route Handler, etc.) by editing `components/home/contact-section.tsx`.

---

## 📞 Contact

**Radha Computech Pvt. Ltd.**
Chandni Chowk, Sheikhpura, Bihar – 811105

- 📞 +91 8789086401 · +91 8409676974
- ✉️ radhacomputech4@gmail.com
- CIN: U85499BR2025PTC074291
- Founder & Director: Pradeep Kumar
