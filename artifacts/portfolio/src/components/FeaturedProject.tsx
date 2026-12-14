import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  SiGithub, SiNextdotjs, SiTypescript, SiExpo, SiSupabase, SiPostgresql, SiSqlite, SiTurborepo,
} from "react-icons/si";
import { goExternal } from "@/lib/utils";
import { TerminalPanel } from "./TerminalPanel";

const codeSnippet = `-- Alarsio · Workforce: who can see a worker
create policy workers_select on public.workers
  for select to authenticated
  using (
    public.can_manage_sites(org_id)
    or public.has_worker_access(id)
  );

-- A wage rate is never edited, only superseded
grant insert (org_id, worker_id, rate, effective_from)
  on public.worker_wage_rates to authenticated;

-- An anonymized worker is final
create policy workers_update on public.workers
  for update to authenticated
  using (public.can_manage_sites(org_id)
         and anonymized_at is null)
  with check (public.can_manage_sites(org_id)
              and anonymized_at is null);`;

const techStack = [
  { name: "Next.js", icon: SiNextdotjs, color: "#64748b" },
  { name: "TypeScript", icon: SiTypescript, color: "#3b82f6" },
  { name: "Expo / React Native", icon: SiExpo, color: "#64748b" },
  { name: "Supabase", icon: SiSupabase, color: "#10b981" },
  { name: "PostgreSQL + RLS", icon: SiPostgresql, color: "#60a5fa" },
  { name: "SQLite", icon: SiSqlite, color: "#38bdf8" },
  { name: "Turborepo", icon: SiTurborepo, color: "#f43f5e" },
];

const highlights = [
  "Field app works with no internet: records queue in a SQLite outbox and sync when the network returns",
  "Row Level Security on every table is the authorization boundary, with no custom API server",
  "Four roles (owner, project manager, supervisor, accountant) turn site attendance into wage summaries",
  "Team of four. My modules: Identity & Access, Workforce and, paired, Wage Summaries, plus web UI design",
];

export function FeaturedProject() {
  return (
    <section id="featured" className="py-28 relative overflow-hidden">
      {/* Dramatic lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.07) 0%, transparent 70%)"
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
          {/* Left — terminal code */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <TerminalPanel title="workforce_policies.sql — PostgreSQL">
              <pre tabIndex={0} aria-label="Code sample, scrollable" className="text-[12px] leading-relaxed overflow-x-auto">
                {codeSnippet.split("\n").map((line, i) => {
                  // Simple syntax highlighting
                  const isComment = line.trimStart().startsWith("--");
                  const isKeyword = /^(create|grant|for|using|with|on)\b/.test(line.trim());

                  let color = "var(--t2)";
                  if (isComment) color = "rgba(99,102,241,0.6)";
                  else if (isKeyword) color = "#c084fc";

                  return (
                    <div key={i} className="flex">
                      <span className="select-none w-7 shrink-0 text-right mr-4 text-[10px]"
                        style={{ color: "var(--t6)", lineHeight: "1.75" }}>
                        {i + 1}
                      </span>
                      <span style={{ color }}>{line || " "}</span>
                    </div>
                  );
                })}
                <div className="inline-block w-2 h-4 mt-1 animate-pulse" style={{ background: "#a78bfa" }} />
              </pre>
            </TerminalPanel>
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
                      style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)" }}>
                      <ArrowRight className="w-3 h-3" style={{ color: "#a78bfa" }} />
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
                        background: `${tech.color}10`,
                        border: `1px solid ${tech.color}25`,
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
              <a
                href="https://github.com/alarsio-labs/alarsio-web"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => { e.preventDefault(); goExternal("https://github.com/alarsio-labs/alarsio-web"); }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 hover:scale-[1.02]"
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "white",
                  boxShadow: "0 0 20px rgba(99,102,241,0.3)"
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
    </section>
  );
}
