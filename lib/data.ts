import {
  Brain,
  Code2,
  Globe,
  Cpu,
  Megaphone,
  Palette,
  FileSpreadsheet,
  Network,
  Sparkles,
  Bot,
  Smartphone,
  Search,
  Layers,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export type Course = {
  slug: string;
  title: string;
  short: string;
  description: string;
  duration: string;
  level: string;
  icon: LucideIcon;
  modules: string[];
  accent: string;
  highlight: string;
};

export const courses: Course[] = [
  {
    slug: "artificial-intelligence",
    title: "Artificial Intelligence",
    short: "AI & ML mastery",
    description:
      "Build production-grade AI applications with machine learning, deep learning, LLMs, and modern automation pipelines.",
    duration: "6 months",
    level: "Beginner → Advanced",
    icon: Brain,
    modules: ["Machine Learning", "Deep Learning", "AI Apps", "Automation", "Prompt Engineering"],
    accent: "from-violet-500 to-fuchsia-500",
    highlight: "Most popular",
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    short: "End-to-end web engineering",
    description:
      "Master modern web development with React, Next.js, Node.js, REST & GraphQL APIs, and scalable databases.",
    duration: "6 months",
    level: "Beginner → Advanced",
    icon: Code2,
    modules: ["React", "Next.js", "Node.js", "APIs", "Database"],
    accent: "from-cyan-500 to-blue-500",
    highlight: "Job-ready",
  },
  {
    slug: "web-development",
    title: "Web Development",
    short: "Frontend + Backend foundations",
    description:
      "Design and build responsive, accessible, and performant websites for the modern web.",
    duration: "4 months",
    level: "Beginner",
    icon: Globe,
    modules: ["Frontend", "Backend", "Responsive Design", "Hosting"],
    accent: "from-emerald-500 to-teal-500",
    highlight: "",
  },
  {
    slug: "iot-embedded-systems",
    title: "IoT & Embedded Systems",
    short: "Connect the physical world",
    description:
      "Learn sensors, microcontrollers, embedded C/C++, and build automation systems for the IoT era.",
    duration: "5 months",
    level: "Intermediate",
    icon: Cpu,
    modules: ["Sensors", "Embedded Programming", "Automation Systems", "Edge AI"],
    accent: "from-amber-500 to-orange-500",
    highlight: "Future-tech",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    short: "Growth & performance marketing",
    description:
      "Master SEO, paid ads, social media strategy, and content marketing to grow brands online.",
    duration: "3 months",
    level: "Beginner",
    icon: Megaphone,
    modules: ["SEO", "Social Media", "Content Marketing", "Performance Ads"],
    accent: "from-pink-500 to-rose-500",
    highlight: "",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    short: "Visual identity & branding",
    description:
      "Create stunning visual content using Photoshop, CorelDraw, Canva, and modern branding principles.",
    duration: "3 months",
    level: "Beginner",
    icon: Palette,
    modules: ["Photoshop", "CorelDraw", "Canva", "Branding"],
    accent: "from-purple-500 to-indigo-500",
    highlight: "",
  },
  {
    slug: "office-productivity",
    title: "Office Productivity",
    short: "MS Office + Tally",
    description:
      "Become office-ready with MS Word, Excel, PowerPoint, and Tally for accounting workflows.",
    duration: "2 months",
    level: "Beginner",
    icon: FileSpreadsheet,
    modules: ["MS Word", "MS Excel", "PowerPoint", "Tally"],
    accent: "from-sky-500 to-cyan-500",
    highlight: "",
  },
  {
    slug: "hardware-networking",
    title: "Hardware & Networking",
    short: "Build, repair, network",
    description:
      "Hands-on training in PC formatting, installation, repair, troubleshooting, and computer networking.",
    duration: "3 months",
    level: "Beginner",
    icon: Network,
    modules: ["Formatting", "Installing", "Repairing", "Troubleshooting", "Networking"],
    accent: "from-slate-500 to-zinc-500",
    highlight: "",
  },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  accent: string;
};

export const services: Service[] = [
  {
    title: "AI Automation",
    description:
      "End-to-end AI workflows, LLM integrations, and automation pipelines that scale your business.",
    icon: Bot,
    features: ["Custom AI Agents", "Workflow Automation", "LLM Integration", "RAG Pipelines"],
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Software Development",
    description:
      "Custom enterprise software, SaaS products, and business automation systems engineered to scale.",
    icon: Layers,
    features: ["SaaS Products", "ERP / CRM", "Microservices", "Cloud Native"],
    accent: "from-cyan-500 to-blue-500",
  },
  {
    title: "Website Development",
    description:
      "Lightning-fast, beautiful websites built on modern stacks — Next.js, React, headless CMS.",
    icon: Globe,
    features: ["Next.js / React", "Headless CMS", "E-commerce", "Performance-first"],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    title: "App Development",
    description:
      "Native and cross-platform mobile apps that delight users and drive business outcomes.",
    icon: Smartphone,
    features: ["iOS & Android", "React Native", "Flutter", "App Store Optimization"],
    accent: "from-amber-500 to-orange-500",
  },
  {
    title: "SEO Services",
    description:
      "Data-driven SEO that gets you discovered. Technical, on-page, and content strategy.",
    icon: Search,
    features: ["Technical SEO", "Keyword Research", "Link Building", "Local SEO"],
    accent: "from-pink-500 to-rose-500",
  },
  {
    title: "Branding & Marketing",
    description:
      "Premium brand identity, digital marketing, and growth campaigns that convert.",
    icon: Sparkles,
    features: ["Brand Identity", "Social Media", "Paid Ads", "Content Strategy"],
    accent: "from-purple-500 to-indigo-500",
  },
];

export const internshipPhases = [
  {
    phase: "Phase 1",
    title: "Technical Orientation & Foundation",
    description:
      "Onboarding, environment setup, and foundational skills in your chosen domain. Industry tools, version control, and engineering culture.",
    duration: "Week 1–2",
    icon: Sparkles,
  },
  {
    phase: "Phase 2",
    title: "Core Technology Training",
    description:
      "Deep dive into core technologies with mentor-led sessions, daily standups, and hands-on coding labs.",
    duration: "Week 3–6",
    icon: Brain,
  },
  {
    phase: "Phase 3",
    title: "Live Project Implementation",
    description:
      "Ship a real-world product to production. Work in agile sprints with code reviews and CI/CD.",
    duration: "Week 7–10",
    icon: Code2,
  },
  {
    phase: "Phase 4",
    title: "Evaluation & Certification",
    description:
      "Final project demo, technical interviews, certification, resume building, and placement assistance.",
    duration: "Week 11–12",
    icon: Briefcase,
  },
];

export const internshipFeatures = [
  "Industry Mentors",
  "Live Projects",
  "Internship Certificate",
  "Resume Building",
  "Placement Guidance",
  "Real-world Experience",
];

export const stats = [
  { label: "Students Trained", value: 1000, suffix: "+" },
  { label: "Live Projects", value: 50, suffix: "+" },
  { label: "Industry Partners", value: 25, suffix: "+" },
  { label: "Placement Rate", value: 92, suffix: "%" },
];

export const whyChooseUs = [
  {
    title: "AI-Powered Curriculum",
    description: "Curriculum designed around real-world AI workflows used by top tech companies.",
    icon: Brain,
  },
  {
    title: "Industry Mentors",
    description: "Learn from engineers and founders working at the frontier of technology.",
    icon: Sparkles,
  },
  {
    title: "Live Projects",
    description: "Ship real production code, not toy assignments. Build a portfolio that hires.",
    icon: Code2,
  },
  {
    title: "Placement Support",
    description: "Resume reviews, mock interviews, and a network that opens doors across India.",
    icon: Briefcase,
  },
];

export const timeline = [
  {
    year: "2025",
    title: "Founded",
    description: "Radha Computech Pvt. Ltd. is incorporated with CIN U85499BR2025PTC074291.",
  },
  {
    year: "2025",
    title: "First Cohort",
    description: "Launched AI and Full Stack programs with our first batch of students.",
  },
  {
    year: "2025",
    title: "Industry Partnerships",
    description: "Onboarded 25+ industry partners for live projects and placements.",
  },
  {
    year: "2026",
    title: "National Expansion",
    description: "Scaling to become India's leading AI-powered education company.",
  },
];

export const testimonials = [
  {
    name: "Aman Kumar",
    role: "Full Stack Developer",
    company: "Hired at Bengaluru-based startup",
    quote:
      "The internship program was a game-changer. Real projects, real mentors, real impact. I went from beginner to a working developer in 6 months.",
    rating: 5,
  },
  {
    name: "Priya Singh",
    role: "AI Engineer",
    company: "Building her own AI product",
    quote:
      "The AI training is world-class. The instructors actually work in the field — you can feel it. The hands-on labs prepared me for production work.",
    rating: 5,
  },
  {
    name: "Rohit Verma",
    role: "Web Developer",
    company: "Freelancing internationally",
    quote:
      "I was skeptical about online programs, but Radha Computech changed my mind. The community, projects, and placement support are exceptional.",
    rating: 5,
  },
  {
    name: "Sneha Sharma",
    role: "Digital Marketing Lead",
    company: "Marketing Agency, Patna",
    quote:
      "From zero to running campaigns for real clients within 3 months. The curriculum is practical and outcome-focused.",
    rating: 5,
  },
  {
    name: "Vikash Raj",
    role: "Junior Software Engineer",
    company: "Service-based company, Pune",
    quote:
      "The placement guidance and mock interviews were the most valuable part. Got placed within 2 weeks of finishing the program.",
    rating: 5,
  },
  {
    name: "Anjali Devi",
    role: "Graphic Designer",
    company: "In-house at a startup",
    quote:
      "The design program covered everything from fundamentals to client work. I built my portfolio while learning.",
    rating: 5,
  },
];

export const faqs = [
  {
    q: "What makes Radha Computech different from other institutes?",
    a: "We are an AI + EdTech + Software company — not a traditional coaching center. Our students work on live production projects with industry mentors, get real internship certificates, and build portfolios that employers actually value.",
  },
  {
    q: "Do you offer internship certificates?",
    a: "Yes. Every student who completes our internship program receives an industry-recognized internship certificate, along with project portfolios, resume support, and placement guidance.",
  },
  {
    q: "Is the AI training suitable for absolute beginners?",
    a: "Absolutely. Our AI program is designed to take you from foundational programming concepts to building real AI applications. We meet you where you are.",
  },
  {
    q: "Do you provide placement assistance?",
    a: "Yes. We offer end-to-end placement support — resume reviews, mock interviews, communication training, and direct introductions to our industry partner network.",
  },
  {
    q: "Can I learn in offline mode at Sheikhpura?",
    a: "Yes. Our flagship campus is in Chandni Chowk, Sheikhpura, Bihar – 811105. We offer both offline classroom learning and hybrid online programs.",
  },
  {
    q: "What are the office hours?",
    a: "Monday to Friday: 9 AM to 6 PM. Saturday: 10 AM to 4 PM. Sunday closed. You can also reach us on WhatsApp anytime.",
  },
  {
    q: "Do you build websites and apps for businesses?",
    a: "Yes. Our tech services division builds websites, mobile apps, AI automations, and custom software solutions for businesses across India.",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/internship", label: "Internship" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
