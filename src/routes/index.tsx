import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Clock,
  Globe,
  FileText,
  Camera,
  Layers,
  Briefcase,
  Menu,
  MessageSquare,
  PieChart,
  Play,
  Plus,
  Rocket,
  Search,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Send,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Landing,
});

/* -------------------- shared bits -------------------- */

function SectionBadge({ icon: Icon, children }: { icon: React.ElementType; children: React.ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary sm:px-3.5">
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate">{children}</span>
    </span>
  );
}

function PrimaryBtn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:-translate-y-0.5 hover:shadow-lg sm:px-6 sm:py-3.5 ${className}`}
    >
      {children}
    </button>
  );
}

function GhostBtn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:text-primary sm:px-6 sm:py-3.5 ${className}`}
    >
      {children}
    </button>
  );
}

const fadeUp = {
  initial: false,
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

/* -------------------- nav -------------------- */

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary shadow-elegant">
        <span className="font-display text-lg font-bold text-primary-foreground">S</span>
      </div>
      <span className="font-display text-xl font-bold">SocialNxt</span>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const items = ["Features", "How it works", "Pricing", "Testimonials", "FAQ"];
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {items.map((i) => (
            <a
              key={i}
              href={`#${i.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-foreground"
            >
              {i}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button className="text-sm font-semibold text-foreground hover:text-primary">Login</button>
          <PrimaryBtn className="!px-5 !py-2.5">Start Free Trial</PrimaryBtn>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-background lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <Menu className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {items.map((i) => (
              <a key={i} href={`#${i.toLowerCase().replace(/\s+/g, "-")}`} className="py-2 text-sm font-medium">
                {i}
              </a>
            ))}
            <PrimaryBtn className="mt-2 !w-full !py-2.5">Start Free Trial</PrimaryBtn>
          </div>
        </div>
      )}
    </header>
  );
}

/* -------------------- hero -------------------- */

function DashboardMock() {
  return (
    <div className="relative w-full max-w-full">
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-primary opacity-20 blur-3xl sm:-inset-8 sm:rounded-[2.5rem]" />
      <div className="w-full max-w-full overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-border bg-surface-muted px-3 py-2.5 sm:px-4 sm:py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <div className="ml-1 flex min-w-0 flex-1 items-center gap-2 rounded-md bg-background/70 px-2.5 py-1.5 text-[11px] text-ink-muted sm:ml-4 sm:px-3 sm:text-xs">
            <Search className="h-3.5 w-3.5 shrink-0" /> <span className="truncate">Search clients, tasks, meetings…</span>
          </div>
        </div>
        <div className="grid grid-cols-12">
          {/* sidebar */}
          <aside className="col-span-3 hidden border-r border-border bg-[oklch(0.16_0.05_265)] p-4 md:block">
            <div className="mb-6 flex items-center gap-2 text-primary-foreground">
              <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-primary text-sm font-bold">S</div>
              <span className="font-display text-sm font-bold">SocialNxt</span>
            </div>
            <ul className="space-y-1 text-[13px] text-white/70">
              {[
                ["Dashboard", true],
                ["Clients", false],
                ["Content Calendar", false],
                ["Tasks", false],
                ["Team", false],
                ["Meetings", false],
                ["Deals", false],
                ["Reports", false],
              ].map(([label, active]) => (
                <li
                  key={label as string}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 ${
                    active ? "bg-gradient-primary text-white shadow-elegant" : "hover:bg-white/5"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                  {label}
                </li>
              ))}
            </ul>
          </aside>
          {/* main */}
          <main className="col-span-12 space-y-3 p-3 sm:space-y-4 sm:p-5 md:col-span-9">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
              {[
                { l: "Total Clients", v: "32", d: "+12%", c: "text-primary", b: "bg-primary/10" },
                { l: "Active Projects", v: "28", d: "+8%", c: "text-emerald-600", b: "bg-emerald-500/10" },
                { l: "Content Scheduled", v: "245", d: "+16%", c: "text-violet-600", b: "bg-violet-500/10" },
                { l: "Revenue (YTD)", v: "$84K", d: "+20%", c: "text-amber-600", b: "bg-amber-500/10" },
              ].map((k) => (
                <div key={k.l} className="min-w-0 rounded-xl border border-border bg-surface p-3 sm:p-3.5">
                  <div className={`mb-2 grid h-8 w-8 place-items-center rounded-lg ${k.b} ${k.c}`}>
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div className="truncate text-[11px] text-ink-muted">{k.l}</div>
                  <div className="text-lg font-bold">{k.v}</div>
                  <div className="truncate text-[10px] font-semibold text-emerald-600">{k.d} vs last month</div>
                </div>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-sm font-semibold">Projects Overview</div>
                  <PieChart className="h-4 w-4 text-ink-muted" />
                </div>
                <div className="flex flex-col gap-4 min-[420px]:flex-row min-[420px]:items-center">
                  <div
                    className="relative h-24 w-24 shrink-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(#2563EB 0 40%, #22C55E 40% 65%, #F59E0B 65% 85%, #8B5CF6 85% 100%)",
                    }}
                  >
                    <div className="absolute inset-2 grid place-items-center rounded-full bg-surface">
                      <div className="text-center">
                        <div className="text-lg font-bold">28</div>
                        <div className="text-[9px] text-ink-muted">Active</div>
                      </div>
                    </div>
                  </div>
                  <ul className="w-full space-y-1.5 text-[11px]">
                    {[
                      ["Started", 16, "bg-primary"],
                      ["In Progress", 6, "bg-emerald-500"],
                      ["On Hold", 3, "bg-amber-500"],
                      ["Completed", 3, "bg-violet-500"],
                    ].map((x) => (
                      <li key={x[0] as string} className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${x[2]}`} />
                        <span className="text-ink-muted">{x[0]}</span>
                        <span className="ml-auto font-semibold">{x[1]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="rounded-xl border border-border bg-surface p-3.5 sm:p-4">
                <div className="mb-3 text-sm font-semibold">Upcoming Meetings</div>
                <ul className="space-y-2.5">
                  {[
                    ["24 May", "Sukriti Sampada", "Monthly Review", "10:00 AM"],
                    ["24 May", "Golden Brix", "Content Strategy", "02:30 PM"],
                    ["25 May", "WebNxt", "Monthly Review", "11:00 AM"],
                  ].map((m) => (
                    <li key={m[1]} className="flex min-w-0 items-center gap-2.5 text-[11px] sm:gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                        <CalendarDays className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold text-foreground">{m[1]}</div>
                        <div className="text-ink-muted">{m[2]}</div>
                      </div>
                      <div className="shrink-0 text-ink-muted">{m[3]}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* floating cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute -left-6 top-24 hidden rounded-2xl border border-border bg-card p-3 shadow-card md:flex md:items-center md:gap-3"
      >
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs text-ink-muted">Tasks completed</div>
          <div className="text-sm font-bold">+38 today</div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="absolute -right-4 bottom-16 hidden rounded-2xl border border-border bg-card p-3 shadow-card md:flex md:items-center md:gap-3"
      >
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
          <Bell className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs text-ink-muted">New approval</div>
          <div className="text-sm font-bold">Brand kit v2</div>
        </div>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
        <div className="flex flex-col justify-center text-center lg:text-left">
          <SectionBadge icon={Sparkles}>All-in-one CRM for Agencies</SectionBadge>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] sm:mt-6 sm:text-5xl lg:text-6xl">
            Manage Your Entire{" "}
            <span className="text-gradient-primary">Agency</span> From One Dashboard
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:mt-6 sm:text-lg lg:mx-0">
            Clients, content calendars, tasks, meetings, approvals, team collaboration, reports and more — unified in
            one powerful workspace built for modern agencies.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <PrimaryBtn className="w-full sm:w-auto">
              Start Free Trial <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </PrimaryBtn>
            <GhostBtn className="w-full sm:w-auto">
              <Play className="h-4 w-4" /> Book Live Demo
            </GhostBtn>
          </div>
          <div className="mt-7 flex flex-col items-center gap-3 text-sm text-ink-muted sm:mt-8 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6 lg:justify-start">
            {["14-Day Free Trial", "No Credit Card", "Cancel Anytime"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" /> {t}
              </div>
            ))}
          </div>
        </div>
        <motion.div
          className="min-w-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <DashboardMock />
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- trusted -------------------- */

function TrustedBy() {
  const industries = [
    { icon: Layers, label: "Real Estate", tone: "bg-primary/10 text-primary" },
    { icon: ShieldCheck, label: "Healthcare", tone: "bg-emerald-500/10 text-emerald-600" },
    { icon: Target, label: "Education", tone: "bg-violet-500/10 text-violet-600" },
    { icon: Sparkles, label: "Restaurants", tone: "bg-amber-500/10 text-amber-600" },
    { icon: Zap, label: "E-commerce", tone: "bg-sky-500/10 text-sky-600" },
    { icon: FileText, label: "Corporate", tone: "bg-rose-500/10 text-rose-600" },
  ];
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <motion.div {...fadeUp} className="mx-auto max-w-6xl rounded-2xl border border-border bg-surface p-5 shadow-soft sm:rounded-3xl sm:p-8 lg:p-10">
        <div className="text-center">
          <SectionBadge icon={ShieldCheck}>Trusted by</SectionBadge>
          <h2 className="mt-4 text-2xl font-bold sm:text-3xl lg:text-4xl">Trusted by Growing Brands</h2>
          <p className="mt-3 text-ink-muted">Powering success for agencies and businesses across industries.</p>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-5 sm:mt-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
          {industries.map((i) => (
            <div key={i.label} className="flex flex-col items-center gap-3 text-center">
              <div className={`grid h-14 w-14 place-items-center rounded-2xl sm:h-16 sm:w-16 ${i.tone}`}>
                <i.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="text-sm font-semibold text-foreground">{i.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------- features -------------------- */

function Features() {
  const feats = [
    { icon: Users, title: "Client Management", desc: "Manage unlimited clients, projects and communication in one place.", tone: "bg-primary/10 text-primary", bar: "bg-primary" },
    { icon: CalendarDays, title: "Content Calendar", desc: "Plan, schedule and track content across every platform.", tone: "bg-emerald-500/10 text-emerald-600", bar: "bg-emerald-500" },
    { icon: ClipboardList, title: "Task Management", desc: "Create tasks, set priority, assign team and track progress.", tone: "bg-amber-500/10 text-amber-600", bar: "bg-amber-500" },
    { icon: MessageSquare, title: "Team Collaboration", desc: "Share files, give feedback and approve work together.", tone: "bg-violet-500/10 text-violet-600", bar: "bg-violet-500" },
    { icon: BarChart3, title: "Reports & Analytics", desc: "Detailed reports on projects, revenue, tasks and performance.", tone: "bg-sky-500/10 text-sky-600", bar: "bg-sky-500" },
    { icon: Shield, title: "Role-Based Access", desc: "Secure role-based access for your team and data protection.", tone: "bg-rose-500/10 text-rose-600", bar: "bg-rose-500" },
  ];
  return (
    <section id="features" className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={Zap}>Powerful Features</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Everything You Need to Run Your Agency Smoothly</h2>
          <p className="mt-4 text-ink-muted">
            SocialNxt brings all your client management, content planning, team collaboration and reporting into one
            powerful CRM.
          </p>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {feats.map((f, idx) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card sm:p-7"
            >
              <div className={`grid h-14 w-14 place-items-center rounded-2xl ${f.tone}`}>
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.desc}</p>
              <div className={`mt-6 h-1 w-10 rounded-full ${f.bar}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- how it works -------------------- */

function HowItWorks() {
  const steps = [
    { icon: Users, title: "Add Clients", desc: "Add your clients and their project details in seconds.", tone: "bg-primary/10 text-primary" },
    { icon: Layers, title: "Assign Team", desc: "Assign tasks and roles to your team members.", tone: "bg-emerald-500/10 text-emerald-600" },
    { icon: ClipboardList, title: "Track Progress", desc: "Track tasks, content and project progress in real-time.", tone: "bg-amber-500/10 text-amber-600" },
    { icon: BarChart3, title: "Deliver Results", desc: "Deliver quality results and keep clients delighted.", tone: "bg-violet-500/10 text-violet-600" },
  ];
  return (
    <section id="how-it-works" className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={Rocket}>Simple Process</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">How SocialNxt Works</h2>
          <p className="mt-4 text-ink-muted">
            Get started in minutes and streamline your entire agency workflow in just four simple steps.
          </p>
        </motion.div>
        <div className="relative mt-10 grid gap-10 sm:mt-16 sm:grid-cols-2 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block" />
          {steps.map((s, i) => (
            <motion.div key={s.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground shadow-elegant">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className={`mt-5 grid h-20 w-20 place-items-center rounded-full border border-border bg-surface sm:mt-6 sm:h-24 sm:w-24 ${s.tone}`}>
                <s.icon className="h-8 w-8 sm:h-10 sm:w-10" />
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 max-w-[220px] text-sm text-ink-muted">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- dashboard showcase -------------------- */

function DashboardShowcase() {
  const bullets = [
    { icon: Layers, title: "Real-time Overview", desc: "Track clients, projects, tasks and team performance from a single dashboard." },
    { icon: BarChart3, title: "Smart Analytics", desc: "Visualize your growth with interactive charts and detailed reports." },
    { icon: CalendarDays, title: "Stay Organized", desc: "Never miss a meeting or deadline with smart calendars and reminders." },
    { icon: Bell, title: "Instant Notifications", desc: "Get notified about important updates, approvals and task activities." },
  ];
  return (
    <section className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={Layers}>All-in-One Dashboard</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Everything in One Powerful Dashboard</h2>
          <p className="mt-4 text-ink-muted">
            A complete overview of your clients, projects, tasks, meetings and performance in real-time.
          </p>
        </motion.div>
        <div className="mt-10 grid min-w-0 items-center gap-8 sm:mt-14 lg:grid-cols-[1fr_1.4fr] lg:gap-10">
          <motion.ul {...fadeUp} className="space-y-5 sm:space-y-6">
            {bullets.map((b) => (
              <li key={b.title} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-base font-bold">{b.title}</div>
                  <p className="mt-1 text-sm text-ink-muted">{b.desc}</p>
                </div>
              </li>
            ))}
            <PrimaryBtn className="mt-4 w-full sm:w-auto">
              Explore Dashboard <ArrowRight className="h-4 w-4" />
            </PrimaryBtn>
          </motion.ul>
          <motion.div {...fadeUp} className="min-w-0">
            <DashboardMock />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- why choose -------------------- */

function WhyChoose() {
  const reasons = [
    { icon: Rocket, t: "Built for Agencies", d: "Designed from the ground up for social, creative and marketing teams." },
    { icon: Shield, t: "Enterprise-grade Security", d: "Role-based access, audit trails and encryption in transit and at rest." },
    { icon: Clock, t: "Save 10+ Hours Weekly", d: "Automations and templates cut busywork so you can focus on strategy." },
    { icon: Sparkles, t: "Beautiful & Intuitive", d: "A premium interface your team will actually enjoy using every day." },
  ];
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={Star}>Why SocialNxt</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">The Smart Choice for Modern Agencies</h2>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.t}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              className="rounded-2xl border border-border bg-gradient-soft p-5 shadow-soft sm:p-6"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <r.icon className="h-5 w-5" />
              </div>
              <div className="mt-5 text-base font-bold">{r.t}</div>
              <p className="mt-2 text-sm text-ink-muted">{r.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- pricing -------------------- */

function Pricing() {
  const [yearly, setYearly] = useState(true);
  const plans = [
    { name: "Starter", tag: "Perfect for small teams", m: 19, y: 15, popular: false, feats: ["Up to 5 Users", "Up to 10 Clients", "Task Management", "Content Calendar", "Basic Reports", "Email Support"], cta: "Get Started" },
    { name: "Pro", tag: "Best for growing agencies", m: 49, y: 39, popular: true, feats: ["Up to 25 Users", "Up to 100 Clients", "Task & Project Management", "Content Calendar", "Advanced Reports", "Team Collaboration", "Priority Support"], cta: "Start Free Trial" },
    { name: "Business", tag: "For advanced teams", m: 99, y: 79, popular: false, feats: ["Up to 100 Users", "Unlimited Clients", "Task & Project Management", "Content Calendar", "Advanced Reports", "Team Collaboration", "Custom Roles", "Priority Support"], cta: "Start Free Trial" },
    { name: "Enterprise", tag: "For large organizations", m: null, y: null, popular: false, feats: ["Unlimited Users", "Unlimited Clients", "Advanced Security", "Custom Integrations", "Dedicated Account Manager", "SLA & Uptime Guarantee", "24/7 Priority Support"], cta: "Contact Sales" },
  ];
  return (
    <section id="pricing" className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={Sparkles}>Flexible Pricing</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-ink-muted">Choose the perfect plan for your agency. Upgrade anytime as you grow.</p>
          <div className="mt-8 inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-background p-1.5 sm:gap-3">
            <button
              onClick={() => setYearly(false)}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition sm:px-4 ${!yearly ? "bg-gradient-primary text-primary-foreground shadow-elegant" : "text-ink-muted"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`rounded-full px-3 py-2 text-sm font-semibold transition sm:px-4 ${yearly ? "bg-gradient-primary text-primary-foreground shadow-elegant" : "text-ink-muted"}`}
            >
              Yearly <span className="ml-1 hidden rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-bold text-success min-[360px]:inline">Save 20%</span>
            </button>
          </div>
        </motion.div>
        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.05 }}
              className={`relative flex flex-col rounded-2xl border p-5 sm:rounded-3xl sm:p-7 ${
                p.popular ? "border-primary/30 bg-card shadow-card ring-2 ring-primary/20" : "border-border bg-card shadow-soft"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 right-6 rounded-full bg-gradient-primary px-3 py-1 text-[10px] font-bold uppercase text-primary-foreground shadow-elegant">
                  Popular
                </div>
              )}
              <div className="text-lg font-bold">{p.name}</div>
              <div className="mt-1 text-sm text-ink-muted">{p.tag}</div>
              <div className="mt-6">
                {p.m === null ? (
                  <div className="text-4xl font-bold text-gradient-primary">Custom</div>
                ) : (
                  <div className="flex items-end gap-1">
                    <div className={`text-4xl font-bold ${p.popular ? "text-gradient-primary" : ""}`}>
                      ${yearly ? p.y : p.m}
                    </div>
                    <div className="pb-1 text-sm text-ink-muted">/month</div>
                  </div>
                )}
              </div>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.feats.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
              {p.popular ? (
                <PrimaryBtn className="mt-8 !w-full">{p.cta}</PrimaryBtn>
              ) : (
                <GhostBtn className="mt-8 !w-full">{p.cta}</GhostBtn>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- testimonials -------------------- */

function Testimonials() {
  const items = [
    { q: "SocialNxt has completely transformed the way we manage our clients and projects. Everything is organized and our team is more productive than ever.", n: "Rohit Sharma", r: "Digital Marketing Head", c: "Growthify Agency" },
    { q: "The dashboard gives us a clear view of everything — tasks, content, clients and reports. It's like having our entire agency in one smart tool.", n: "Priya Mehta", r: "Co-Founder", c: "BrandCraft Studios" },
    { q: "Team collaboration is seamless, content approvals are faster, and our clients love the transparency. SocialNxt is a must-have for modern teams.", n: "James Wilson", r: "Operations Manager", c: "WebNxt Solutions" },
    { q: "We've tried many tools, but SocialNxt stands out. It's easy to use, packed with powerful features, and the support team is excellent!", n: "Sneha Kapoor", r: "Project Lead", c: "Creative Minds Agency" },
  ];
  return (
    <section id="testimonials" className="px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={MessageSquare}>What Our Clients Say</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Loved by Agencies Worldwide</h2>
          <p className="mt-4 text-ink-muted">See how SocialNxt is helping teams streamline workflows and deliver better results.</p>
        </motion.div>
        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
          {items.map((t, i) => (
            <motion.div
              key={t.n}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.05 }}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6"
            >
              <div className="text-4xl leading-none text-primary">"</div>
              <div className="mt-2 flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">{t.q}</p>
              <div className="mt-6 flex min-w-0 items-center gap-3 border-t border-border pt-4">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground">
                  {t.n.split(" ").map((x) => x[0]).join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{t.n}</div>
                  <div className="truncate text-xs text-ink-muted">{t.r}</div>
                  <div className="truncate text-xs font-semibold text-primary">{t.c}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------- faq -------------------- */

function FAQ() {
  const faqs = [
    { q: "What is SocialNxt?", a: "SocialNxt is an all-in-one agency management platform that helps you manage clients, projects, tasks, content, meetings and reports from a single dashboard." },
    { q: "Is SocialNxt suitable for small agencies?", a: "Absolutely. Our Starter plan is built for small teams and scales up with you as your agency grows." },
    { q: "Can I invite my team and assign roles?", a: "Yes — invite unlimited team members, set custom roles and control what each person can access." },
    { q: "Does SocialNxt offer integrations?", a: "SocialNxt integrates with your favorite tools including Slack, Google Workspace, Meta, and more." },
    { q: "Is my data secure with SocialNxt?", a: "We use enterprise-grade encryption, role-based access, and daily backups to keep your data safe." },
    { q: "Can I try SocialNxt before buying?", a: "Yes — start with a 14-day free trial, no credit card required." },
    { q: "What kind of support do you offer?", a: "All plans include email support. Pro and higher plans include priority support and dedicated help." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-surface-muted px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
          <SectionBadge icon={MessageSquare}>FAQs</SectionBadge>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">Frequently Asked Questions</h2>
          <p className="mt-4 text-ink-muted">Everything you need to know about SocialNxt and how it can help your agency grow.</p>
        </motion.div>
        <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-[1fr_1.6fr] lg:gap-8">
          <motion.div {...fadeUp} className="rounded-2xl bg-gradient-primary p-6 text-primary-foreground shadow-elegant sm:rounded-3xl sm:p-8">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15">
              <MessageSquare className="h-7 w-7" />
            </div>
            <h3 className="mt-6 text-2xl font-bold">Still have questions?</h3>
            <p className="mt-2 text-sm text-white/80">Our support team is here to help you get the most out of SocialNxt.</p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary transition hover:bg-white/90">
              Contact Support <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
          <motion.div {...fadeUp} className="space-y-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen ? "border-primary/30 bg-card shadow-soft" : "border-border bg-card"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className={`font-semibold ${isOpen ? "text-primary" : "text-foreground"}`}>{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && <div className="px-4 pb-4 text-sm leading-relaxed text-ink-muted sm:px-6 sm:pb-5">{f.a}</div>}
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- final cta -------------------- */

function FinalCTA() {
  const stats = [
    { icon: Users, v: "500+", l: "Happy Businesses", tone: "bg-primary/10 text-primary" },
    { icon: CheckCircle2, v: "10,000+", l: "Tasks Managed Daily", tone: "bg-emerald-500/10 text-emerald-600" },
    { icon: Clock, v: "300K+", l: "Hours Saved For Agencies", tone: "bg-amber-500/10 text-amber-600" },
    { icon: Star, v: "98%", l: "Customer Satisfaction", tone: "bg-rose-500/10 text-rose-600" },
    { icon: Shield, v: "99.9%", l: "Uptime & Data Security", tone: "bg-violet-500/10 text-violet-600" },
  ];
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="mx-auto max-w-6xl text-center">
        <motion.div {...fadeUp}>
          <SectionBadge icon={Rocket}>Ready to Transform Your Agency?</SectionBadge>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight sm:mt-6 sm:text-4xl lg:text-5xl">
            Ready to Take Your Agency to the <span className="text-gradient-primary">Next Level?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink-muted">
            Join thousands of agencies and businesses that are already saving time, staying organized and delivering
            better results with SocialNxt.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <PrimaryBtn className="w-full sm:w-auto">
              Start Your Free Trial <ArrowRight className="h-4 w-4" />
            </PrimaryBtn>
            <GhostBtn className="w-full sm:w-auto">
              <Play className="h-4 w-4" /> Watch Demo
            </GhostBtn>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-ink-muted">
            {["14-day free trial", "No credit card required", "Cancel anytime"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" /> {t}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          {...fadeUp}
          className="mt-10 grid gap-5 rounded-2xl border border-border bg-card p-5 shadow-card sm:mt-14 sm:grid-cols-3 sm:p-8 lg:grid-cols-5 lg:gap-6"
        >
          {stats.map((s) => (
            <div key={s.l} className="flex flex-col items-center gap-2 text-center">
              <div className={`grid h-12 w-12 place-items-center rounded-full ${s.tone}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div className="text-2xl font-bold">{s.v}</div>
              <div className="text-xs text-ink-muted">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------- footer -------------------- */

function Footer() {
  const cols = [
    { h: "Product", items: ["Features", "How It Works", "Pricing", "Integrations", "Changelog", "Roadmap"] },
    { h: "Resources", items: ["Blog", "Help Center", "Guides", "Templates", "Webinars", "Case Studies"] },
    { h: "Company", items: ["About Us", "Careers", "Partner Program", "Contact Us", "Privacy Policy", "Terms of Service"] },
  ];
  return (
    <footer className="bg-[oklch(0.16_0.05_265)] px-4 pt-14 text-white/80 sm:px-6 sm:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur sm:rounded-3xl sm:p-10">
          <SectionBadge icon={Rocket}>Let's Build Something Amazing</SectionBadge>
          <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            Ready to Supercharge Your <span className="text-gradient-primary">Agency Growth?</span>
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">
            Join thousands of agencies and businesses that trust SocialNxt to manage work, save time and deliver
            outstanding results.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <PrimaryBtn className="w-full sm:w-auto">Start Your Free Trial <ArrowRight className="h-4 w-4" /></PrimaryBtn>
            <button className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 sm:w-auto sm:px-6 sm:py-3.5">
              <CalendarDays className="h-4 w-4" /> Schedule a Demo
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 pb-10 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary">
                <span className="font-display text-lg font-bold text-white">S</span>
              </div>
              <span className="font-display text-xl font-bold text-white">SocialNxt</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-white/60">
              The all-in-one platform for agencies and businesses to manage clients, projects, tasks, content and reports
              — all in one place.
            </p>
            <div className="mt-5 flex gap-3">
              {[Globe, Send, Briefcase, Camera].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-white/80 transition hover:bg-gradient-primary hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <div className="text-sm font-semibold text-white">{c.h}</div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/60">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="transition hover:text-white">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <div className="text-sm font-semibold text-white">Newsletter</div>
            <p className="mt-4 text-sm text-white/60">Subscribe for updates, tips and resources.</p>
            <form className="mt-4 flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
              />
              <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-white shadow-elegant">
                <Plus className="h-4 w-4" /> Subscribe
              </button>
            </form>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-white/50">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" /> No spam. Unsubscribe anytime.
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center text-xs text-white/50 md:flex-row md:text-left">
          <div>© {new Date().getFullYear()} SocialNxt. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-success" /> Trusted by 10,000+ agencies worldwide
          </div>
        </div>
      </div>
    </footer>
  );
}

/* -------------------- page -------------------- */

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <DashboardShowcase />
        <WhyChoose />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
