import {
  Users,
  GraduationCap,
  Briefcase,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const kpis = [
  { label: "Active Students", value: "1,024", change: "+12.4%", icon: Users },
  { label: "Programs", value: "8", change: "+2", icon: GraduationCap },
  { label: "Internships", value: "184", change: "+24%", icon: Briefcase },
  { label: "Conversion Rate", value: "12.8%", change: "+1.2pp", icon: TrendingUp },
];

const recent = [
  { name: "Aman Kumar", program: "AI Training", status: "Active", date: "May 22" },
  { name: "Priya Singh", program: "Full Stack", status: "Internship", date: "May 21" },
  { name: "Rohit Verma", program: "Web Dev", status: "Active", date: "May 20" },
  { name: "Sneha Sharma", program: "Digital Marketing", status: "Placed", date: "May 19" },
  { name: "Vikash Raj", program: "Full Stack", status: "Placed", date: "May 18" },
];

export default function AdminOverview() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <h1 className="h-display text-3xl md:text-4xl">Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back. Here's what's happening today.
          </p>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="glass-card p-5">
            <div className="flex items-start justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-300">
                <k.icon className="size-4" />
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                <ArrowUpRight className="size-3" /> {k.change}
              </span>
            </div>
            <p className="mt-5 text-3xl font-display font-semibold">{k.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="font-display text-lg mb-1">Enrollment trend</h3>
          <p className="text-xs text-muted-foreground mb-6">
            Last 30 days · Daily new signups
          </p>
          <div className="h-56 rounded-xl bg-gradient-to-tr from-violet-500/10 via-cyan-500/5 to-transparent border border-white/10 flex items-end gap-1 p-4">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                style={{ height: `${30 + Math.sin(i / 2) * 30 + Math.random() * 30}%` }}
                className="flex-1 rounded-t-md bg-gradient-to-t from-violet-500 to-fuchsia-500/70"
              />
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-display text-lg mb-1">Top programs</h3>
          <p className="text-xs text-muted-foreground mb-6">By active students</p>
          <ul className="space-y-3">
            {[
              { label: "AI Training", pct: 92 },
              { label: "Full Stack", pct: 78 },
              { label: "Digital Marketing", pct: 54 },
              { label: "IoT", pct: 38 },
              { label: "Graphic Design", pct: 24 },
            ].map((p) => (
              <li key={p.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span>{p.label}</span>
                  <span className="text-muted-foreground">{p.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                    style={{ width: `${p.pct}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent table */}
      <div className="glass-card overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="font-display text-lg">Recent activity</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Latest student events
          </p>
        </div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase tracking-wider text-muted-foreground bg-white/[0.02]">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Program</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((r) => (
              <tr key={r.name} className="border-t border-white/5">
                <td className="px-6 py-4 font-medium">{r.name}</td>
                <td className="px-6 py-4 text-muted-foreground">{r.program}</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs bg-primary/10 text-primary-300 border border-primary/20">
                    {r.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground text-center pt-6">
        This admin dashboard is a structural scaffold. Wire it to your CMS or
        database to make it live.
      </p>
    </div>
  );
}
