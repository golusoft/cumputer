import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Briefcase,
  FileText,
  Mail,
  Settings,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Radha Computech admin dashboard.",
  robots: { index: false, follow: false },
};

const sidebar = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/students", label: "Students", icon: Users },
  { href: "/admin/programs", label: "Programs", icon: GraduationCap },
  { href: "/admin/internships", label: "Internships", icon: Briefcase },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen pt-24 pb-10">
      <div className="container">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="glass-card p-5 h-fit lg:sticky lg:top-28">
            <div className="px-2 pb-5 border-b border-white/10 mb-5">
              <Logo />
              <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 text-emerald-400" /> Admin
              </div>
            </div>
            <nav className="flex flex-col gap-1">
              {sidebar.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
