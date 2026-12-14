import { motion } from "framer-motion";
import { Briefcase, ExternalLink } from "lucide-react";
import { goExternal } from "@/lib/utils";

const projects = [
  {
    name: "GOQII Bridge",
    url: null, // private repository
    points: [
      "Real-time multi-tenant messaging for experts and coaches, built from scratch as sole contributor in 19 days: 65 merged pull requests, 41 database migrations, 20 API modules and 82 test files",
      "Tenant isolation enforced in one Prisma client extension covering 21 models, with role-based access for 4 roles",
      "Messages are saved to PostgreSQL before they are announced over Socket.IO, so a dropped connection does not lose one",
    ],
    tech: ["TypeScript", "Node.js", "React", "PostgreSQL", "Prisma", "Socket.IO"],
  },
  {
    name: "Goqii Transcriber",
    url: "https://github.com/ISHANT57/Goqii-Transcriber-",
    points: [
      "Turns a recorded doctor–patient consultation into a draft SOAP note, prescriptions and vitals with Gemini, for the doctor to edit and sign off",
      "Crash-safe recording: 30-second audio chunks are saved in IndexedDB before upload, with retry and resume after a reload",
      "Patient consent gate with an append-only log, and a Postgres job queue that retries and recovers stuck jobs",
    ],
    tech: ["Next.js", "Express", "Supabase", "Gemini"],
  },
  {
    name: "CareNexus",
    url: "https://github.com/ISHANT57/CareNexus",
    points: [
      "Multi-tenant patient management for hospital groups and clinics, with tenant scoping enforced in API middleware",
      "Role-based access with per-module read and write permissions",
      "Appointments, care programmes, reports, audit log and a nightly patient risk score",
    ],
    tech: ["React", "Express", "Prisma", "PostgreSQL"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="orb w-[400px] h-[350px] bg-violet-600/10 top-0 left-1/4" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-24" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold">
              Work <span className="text-gradient">Experience</span>
            </h2>
          </div>

          <div className="relative pl-6 border-l" style={{ borderColor: "rgba(var(--ac-1-rgb),0.15)" }}>
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full"
              style={{ background: "linear-gradient(135deg, var(--ac-1), var(--ac-2))", boxShadow: "0 0 12px rgba(var(--ac-1-rgb),0.5)" }} />

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:border-indigo-500/30 transition-all duration-300"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 80% 20%, rgba(var(--ac-1-rgb),0.07) 0%, transparent 60%)" }} />

              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "rgba(var(--ac-1-rgb),0.12)", border: "1px solid rgba(var(--ac-1-rgb),0.22)" }}>
                    <Briefcase className="w-5 h-5" style={{ color: "var(--ac-ink)" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground leading-tight">Software Developer Intern</h3>
                    <button
                      onClick={() => goExternal("https://goqii.com/in-en")}
                      className="flex items-center gap-1.5 text-sm mt-1 transition-colors hover:text-indigo-300"
                      style={{ color: "var(--ac-ink)" }}
                      data-testid="link-goqii"
                    >
                      GoQii Technologies, Mumbai
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1.5 rounded-lg whitespace-nowrap"
                  style={{ background: "rgba(var(--ac-1-rgb),0.12)", color: "var(--ac-ink)", border: "1px solid rgba(var(--ac-1-rgb),0.2)" }}>
                  Jun 2026 – Present
                </span>
              </div>

              <p className="text-sm text-foreground/55 leading-relaxed mb-5">
                Building real-time and healthcare software: a multi-tenant messaging platform, clinical consultation
                transcription with SOAP-note and prescription drafting, and patient management.
              </p>

              <div className="space-y-5">
                {projects.map((p) => (
                  <div key={p.name} className="rounded-xl p-4" style={{ background: "var(--s2)", border: "1px solid var(--b3)" }}>
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-indigo-400"
                      >
                        {p.name}
                        <ExternalLink aria-hidden="true" className="w-3 h-3" />
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-foreground">
                        {p.name}
                        <span className="ml-2 text-[11px] font-mono font-normal" style={{ color: "var(--t4)" }}>private repository</span>
                      </p>
                    )}
                    <ul className="mt-2 space-y-1.5 list-disc pl-4 marker:text-indigo-400">
                      {p.points.map((point) => (
                        <li key={point} className="text-sm leading-relaxed" style={{ color: "var(--t2)" }}>{point}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {p.tech.map((t) => (
                        <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-lg" style={{ border: "1px solid var(--b2)", color: "var(--t3)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
