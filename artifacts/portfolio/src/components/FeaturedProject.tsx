import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  SiGithub, SiNextdotjs, SiTypescript, SiExpo, SiSupabase, SiPostgresql, SiSqlite, SiTurborepo,
} from "react-icons/si";
import { goExternal } from "@/lib/utils";
import { ProjectDialog } from "./ProjectDialog";

// Businesses that confirmed their use of Alarsio and agreed to be named (November 2026).
const users = [
  { name: "Manchitra Architects", dailyUsers: 2 },
  { name: "BuildBoom Constructions", dailyUsers: 10 },
];

const techStack = [
  { name: "Next.js", icon: SiNextdotjs, color: "color-mix(in srgb, #64748b, black var(--shade))" },
  { name: "TypeScript", icon: SiTypescript, color: "color-mix(in srgb, #3b82f6, black var(--shade))" },
  { name: "Expo / React Native", icon: SiExpo, color: "color-mix(in srgb, #64748b, black var(--shade))" },
  { name: "Supabase", icon: SiSupabase, color: "color-mix(in srgb, #10b981, black var(--shade))" },
  { name: "PostgreSQL + RLS", icon: SiPostgresql, color: "color-mix(in srgb, #60a5fa, black var(--shade))" },
  { name: "SQLite", icon: SiSqlite, color: "color-mix(in srgb, #38bdf8, black var(--shade))" },
  { name: "Turborepo", icon: SiTurborepo, color: "color-mix(in srgb, #f43f5e, black var(--shade))" },
];

const highlights = [
  "Field app works with no internet: records queue in a SQLite outbox and sync when the network returns",
  "Row Level Security on every table is the authorization boundary, with no custom API server",
  "Four roles (owner, project manager, supervisor, accountant) turn site attendance into wage summaries",
  "Team of four. My modules: Identity & Access, Workforce and, paired, Wage Summaries, plus web UI design",
];

const alarsio = {
  id: "alarsio",
  title: "Alarsio",
  demo: "https://www.alarsio.com/",
  github: "https://github.com/alarsio-labs/alarsio-web",
  screenshotUrl: "/screenshots/alarsio.jpg",
};

export function FeaturedProject() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <section id="featured" className="py-28 relative overflow-hidden">
      {/* Dramatic lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(var(--ac-1-rgb),0.07) 0%, transparent 70%)"
        }}
      />
      <div className="orb w-[500px] h-[500px] bg-violet-600/10 top-1/2 -translate-y-1/2 -left-48 animate-float" />
      <div className="orb w-[300px] h-[300px] bg-blue-600/08 bottom-0 right-0 animate-float-delay" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-24" />

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold">
            Alarsio — <span className="text-gradient">Offline-First</span> Site Operations
          </h2>
          <p className="text-foreground/50 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Construction operations for small Indian contractors: a supervisor records the day on site without internet, and the owner gets a record they can act on. Built with a team, now in pilot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12">
          {/* Left — product preview and who uses it */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0 space-y-6"
          >
            <button
              type="button"
              onClick={() => setDetailsOpen(true)}
              aria-haspopup="dialog"
              aria-label="Alarsio project details"
              className="glass-card rounded-2xl overflow-hidden block w-full text-left transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid var(--b3)" }}>
                <span aria-hidden="true" className="flex gap-1.5">
                  {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                    <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                  ))}
                </span>
                <span className="text-xs font-mono" style={{ color: "var(--t4)" }}>alarsio.com</span>
                <span className="ml-auto text-[10px] font-mono tracking-widest" style={{ color: "var(--t4)" }}>PREVIEW</span>
              </div>
              <img
                src="/screenshots/alarsio.jpg"
                alt="Alarsio home page"
                loading="lazy"
                className="w-full aspect-[788/500] object-cover object-left"
              />
            </button>

            <div>
              <h3 className="text-sm font-mono text-foreground/60 mb-3 tracking-widest">IN DAILY USE SINCE 6 NOV 2026</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {users.map((u) => (
                  <li key={u.name} className="rounded-xl p-4" style={{ background: "var(--s2)", border: "1px solid var(--b3)" }}>
                    <p className="text-sm font-semibold" style={{ color: "var(--t1)" }}>{u.name}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--t4)" }}>Lucknow · about {u.dailyUsers} daily users</p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right — details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-8 min-w-0"
          >
            {/* Architecture highlights */}
            <div>
              <h3 className="text-sm font-mono text-foreground/60 mb-4 tracking-widest">SYSTEM HIGHLIGHTS</h3>
              <div className="space-y-3">
                {highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "rgba(var(--ac-1-rgb),0.15)", border: "1px solid rgba(var(--ac-1-rgb),0.25)" }}>
                      <ArrowRight className="w-3 h-3" style={{ color: "var(--ac-ink)" }} />
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">{h}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="text-sm font-mono text-foreground/60 mb-4 tracking-widest">TECH STACK</h3>
              <div className="flex flex-wrap gap-2">
                {techStack.map(tech => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono transition-all hover:-translate-y-0.5"
                      style={{
                        background: `color-mix(in srgb, ${tech.color} 6%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${tech.color} 15%, transparent)`,
                        color: tech.color
                      }}
                    >
                      {Icon && <Icon aria-hidden="true" className="w-3.5 h-3.5" />}
                      {tech.name}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDetailsOpen(true)}
                aria-haspopup="dialog"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{ background: "var(--s2)", border: "1px solid var(--b2)", color: "var(--t1)" }}
              >
                Project details
              </button>
              <a
                href="https://github.com/alarsio-labs/alarsio-web"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => { e.preventDefault(); goExternal("https://github.com/alarsio-labs/alarsio-web"); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, var(--ac-1), var(--ac-2))",
                  color: "white",
                  boxShadow: "0 0 20px rgba(var(--ac-1-rgb),0.3)"
                }}
                data-testid="link-featured-github"
              >
                <SiGithub aria-hidden="true" className="w-4 h-4" /> View Source
              </a>
              <a
                href="https://www.alarsio.com/"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => { e.preventDefault(); goExternal("https://www.alarsio.com/"); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  background: "var(--s2)",
                  border: "1px solid var(--b2)",
                  color: "var(--t2)"
                }}
                data-testid="link-featured-demo"
              >
                <ExternalLink className="w-4 h-4" /> Visit alarsio.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <ProjectDialog project={detailsOpen ? alarsio : null} onClose={() => setDetailsOpen(false)} />
    </section>
  );
}
