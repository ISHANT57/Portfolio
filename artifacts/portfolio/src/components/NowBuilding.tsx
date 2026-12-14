import { motion } from "framer-motion";
import { ArrowUpRight, Database, LayoutDashboard, Smartphone } from "lucide-react";

const SITE = "https://www.alarsio.com/";

// Team totals counted from the public alarsio-web repository, rounded down (December 2026).
const STATS = [
  { value: "90+", label: "SQL migrations" },
  { value: "50+", label: "database test suites" },
  { value: "240+", label: "web and mobile test files" },
  { value: "9", label: "MVP modules" },
];

const PARTS = [
  {
    icon: LayoutDashboard,
    title: "Web dashboard",
    stack: "Next.js · TypeScript · Tailwind",
    text: "Owners and project managers see every site, approve days and export wage summaries.",
  },
  {
    icon: Smartphone,
    title: "Field app",
    stack: "React Native (Expo) · SQLite",
    text: "Supervisors check in, mark attendance, file the daily report and record materials, all offline.",
  },
  {
    icon: Database,
    title: "Backend",
    stack: "Supabase · PostgreSQL",
    text: "Row Level Security on every table, no custom API server, and ledgers that are only ever added to.",
  },
];

// Businesses that confirmed their use of Alarsio and agreed to be named (November 2026).
const USERS = [
  { name: "Manchitra Architects", dailyUsers: 2 },
  { name: "BuildBoom Constructions", dailyUsers: 10 },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45 },
};

export function NowBuilding() {
  return (
    <section id="building" className="py-20 relative overflow-hidden">
      <div className="orb w-[350px] h-[300px] bg-blue-600/10 top-0 left-0" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-20" />

        <div className="max-w-2xl mb-12">
          <p className="text-xs font-mono tracking-widest mb-3" style={{ color: "#8b5cf6" }}>// NOW BUILDING</p>
          <h2 className="text-3xl md:text-5xl font-extrabold">
            Alarsio: every site today, <span className="text-gradient">from one record you can trust.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--t3)" }}>
            Offline-first construction operations for small Indian contractors, now in pilot. I build it in a team of
            four: identity and access, workforce, deployment and, paired, wage summaries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-5 mb-5">
          <motion.a {...reveal} href={SITE} target="_blank" rel="noreferrer" className="glass-card rounded-2xl overflow-hidden block min-w-0">
            <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid var(--b3)" }}>
              <span aria-hidden="true" className="flex gap-1.5">
                {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                  <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                ))}
              </span>
              <span className="text-xs font-mono" style={{ color: "var(--t4)" }}>alarsio.com</span>
              <span className="ml-auto text-[10px] font-mono tracking-widest" style={{ color: "var(--t4)" }}>PREVIEW</span>
            </div>
            <img src="/screenshots/alarsio.jpg" alt="Alarsio home page" loading="lazy" className="w-full aspect-[788/500] object-cover object-left" />
          </motion.a>

          <motion.div {...reveal} className="grid grid-cols-2 gap-4 content-start">
            {STATS.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-5">
                <p className="text-3xl font-extrabold" style={{ color: "var(--t1)" }}>{s.value}</p>
                <p className="text-xs mt-1" style={{ color: "var(--t4)" }}>{s.label}</p>
              </div>
            ))}
            <a
              href={SITE}
              target="_blank"
              rel="noreferrer"
              className="col-span-2 flex items-center justify-between rounded-2xl p-5 text-white transition-transform hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              <span>
                <span className="block font-bold">alarsio.com</span>
                <span className="block text-xs opacity-90">See the product</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <motion.div {...reveal} className="glass-card rounded-2xl p-6 mb-5">
          <h3 className="font-bold" style={{ color: "var(--t1)" }}>Used on real sites since 6 November 2026</h3>
          <p className="text-sm leading-relaxed mt-1 mb-4" style={{ color: "var(--t3)" }}>
            Construction businesses in Lucknow use Alarsio to mark daily labour attendance, record site progress
            and track materials received and used.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {USERS.map((u) => (
              <li key={u.name} className="rounded-xl p-4" style={{ background: "var(--s2)", border: "1px solid var(--b3)" }}>
                <p className="font-semibold" style={{ color: "var(--t1)" }}>{u.name}</p>
                <p className="text-xs mt-1" style={{ color: "var(--t4)" }}>
                  Lucknow · about {u.dailyUsers} people use it daily
                </p>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PARTS.map(({ icon: Icon, title, stack, text }) => (
            <motion.article key={title} {...reveal} className="glass-card rounded-2xl p-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.22)", color: "#8b5cf6" }}
              >
                <Icon aria-hidden="true" className="w-5 h-5" />
              </div>
              <h3 className="font-bold" style={{ color: "var(--t1)" }}>{title}</h3>
              <p className="text-xs font-mono mt-1 mb-3" style={{ color: "var(--t4)" }}>{stack}</p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--t3)" }}>{text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
