import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Code2 } from "lucide-react";
import { ProjectDialog } from "./ProjectDialog";

interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  /** Public source link, or null when the code is not public. */
  github: string | null;
  demo: string | null;
  accentColor: string;
  screenshotUrl: string | null;
}

const projects: Project[] = [
  {
    id: "01",
    title: "ClimbXP",
    description: "A gamified personal growth app for the web and Android: daily planning, spaced repetition, speaking practice, habits and career tracking, with XP, streaks and quests worked out from what you really did.",
    tech: ["TypeScript", "Next.js", "Supabase", "PostgreSQL + RLS", "Tailwind CSS", "Playwright"],
    github: null,
    demo: "https://ascend-os-alpha.vercel.app/",
    accentColor: "#8a7bf0",
    screenshotUrl: "/screenshots/climbxp.webp",
  },
  {
    id: "02",
    title: "AI-Powered Q&A for Sacred Texts",
    description: "AI Q&A system handling multiple concurrent queries using semantic search and RAG. Engineered a high-dimensional search pipeline with Mistral embeddings and Qdrant vector database for high relevance.",
    tech: ["Python", "RAG Pipeline", "Mistral", "Qdrant", "Flask", "NLP", "Pandas", "NumPy"],
    github: "https://github.com/ISHANT57/Gitabot_NYD_2026",
    demo: "https://gitabot-hl2n.onrender.com/",
    accentColor: "var(--ac-2)",
    screenshotUrl: "/screenshots/dharmabot.webp",
  },
  {
    id: "03",
    title: "Goqii Transcriber",
    description: "Clinical consultation transcription and analysis platform. Consented audio recording, transcription after the visit, SOAP note drafting, medication logging, and ambient clinical intelligence for healthcare professionals.",
    tech: ["TypeScript", "React", "Node.js", "Audio Processing", "AI/NLP", "Healthcare"],
    github: "https://github.com/ISHANT57/Goqii-Transcriber-",
    demo: "https://goqii-transcriber-web.vercel.app/",
    accentColor: "#ec4899",
    screenshotUrl: "/screenshots/goqii-transcriber.webp",
  },
  {
    id: "04",
    title: "CampusBrain",
    description: "Educational RAG platform providing instant answers to questions about college campuses, scholarships, and academic programs. Grounded in university documents with source citations.",
    tech: ["React", "Node.js", "RAG Pipeline", "LLM", "Tailwind CSS", "NLP"],
    github: "https://github.com/ISHANT57/CampusBrain",
    demo: "https://campus-brain-inky.vercel.app/sitare",
    accentColor: "var(--ac-1)",
    screenshotUrl: "/screenshots/campus-brain.webp",
  },
  {
    id: "05",
    title: "Sitare GitHub Tracker",
    description: "GitHub analytics for more than 140 Sitare University students: a daily sync turns commits, pull requests and issues into leaderboards, trends and at-risk alerts.",
    tech: ["TypeScript", "React", "Express", "PostgreSQL", "Drizzle ORM", "GitHub API", "Docker"],
    github: "https://github.com/ISHANT57/sitare-github-tracker",
    demo: "https://sitare-github-tracking-system.onrender.com/",
    accentColor: "#f97316",
    screenshotUrl: "/screenshots/sitare-github-tracker.webp",
  },
  {
    id: "06",
    title: "CampusAgent",
    description: "Intelligent Q&A agent for campus information retrieval using RAG and semantic search. Answers student queries about admissions, academics, campus life, and more with cited sources.",
    tech: ["Python", "RAG", "LLM", "Semantic Search", "Flask", "Vector DB"],
    github: "https://github.com/ISHANT57/CampusAgent",
    demo: "https://campus-agent-six.vercel.app/",
    accentColor: "#06b6d4",
    screenshotUrl: "/screenshots/campus-agent.webp",
  },
  {
    id: "07",
    title: "CareNexus",
    description: "Comprehensive healthcare platform for managing hospitals, clinics, and patient care. Features multi-tenant support, appointment scheduling, patient tracking, doctor/staff management, and analytics dashboards for healthcare providers.",
    tech: ["React", "Node.js", "PostgreSQL", "Dashboard", "Healthcare", "Multi-tenant"],
    github: "https://github.com/ISHANT57/CareNexus",
    demo: "https://carenexusweb-q5ijcqplh-ishant57s-projects.vercel.app/",
    accentColor: "var(--ac-2)",
    screenshotUrl: "/screenshots/carenexus.webp",
  },
  {
    id: "08",
    title: "AI Resume Analyzer",
    description: "AI-powered resume analysis platform that scores resumes against job descriptions, highlights skill gaps, and gives actionable improvement suggestions using NLP.",
    tech: ["TypeScript", "React", "Node.js", "AI/NLP", "Tailwind CSS"],
    github: "https://github.com/ISHANT57/Resume-Analyzer",
    demo: "https://resume-ai-frontend-8f88.onrender.com",
    accentColor: "#10b981",
    screenshotUrl: "/screenshots/resume-analyzer.webp",
  },
  {
    id: "09",
    title: "ZARA Web IDE",
    description: "Browser-based IDE for the ZARA scripting language with syntax highlighting, real-time code execution, and an interactive output console — built in TypeScript.",
    tech: ["TypeScript", "React", "Code Editor", "ZARA", "Vite"],
    github: "https://github.com/ISHANT57/Zara-Interpreter-IDE",
    demo: "https://zara-interpreter-ide-zbaf.onrender.com/",
    accentColor: "#f59e0b",
    screenshotUrl: "/screenshots/zara-ide.webp",
  },
  {
    id: "10",
    title: "LeetCode Student Progress Tracker",
    description: "Full-stack web app tracking 100+ students with real-time performance analytics, interactive dashboards with heatmaps and charts, powered by GraphQL APIs.",
    tech: ["React.js", "Node.js", "PostgreSQL", "Chart.js", "Tailwind CSS", "GraphQL"],
    github: "https://github.com/ISHANT57/LEETCODE-TRACKER",
    demo: "https://leetcode-tracking-system-phi.vercel.app/",
    accentColor: "#3b82f6",
    screenshotUrl: "/screenshots/leetcode-tracker.webp",
  },
  {
    id: "11",
    title: "AQI Website Analysis Platform",
    description: "Real-time AQI monitoring platform with historical trend analysis using interactive maps and charts. Enables comparative analysis across cities with dynamic health insights.",
    tech: ["JavaScript", "Flask", "HTML/CSS", "Chart.js", "Python", "Pandas"],
    github: "https://github.com/ISHANT57/AQI-WEBSITE-ANALYSIS",
    demo: "https://aqi-website-analysis-1.onrender.com/",
    accentColor: "#0ea5e9",
    screenshotUrl: "/screenshots/aqi.webp",
  },
  {
    id: "12",
    title: "Contest Arena",
    description: "Self-hosted Codeforces-style contest platform: write Java or Python in the browser, submit against hidden tests, and follow a live leaderboard and host dashboard.",
    tech: ["Python", "Java", "JavaScript", "HTML/CSS", "Judge Engine"],
    github: null,
    demo: null,
    accentColor: "#14b8a6",
    screenshotUrl: "/screenshots/contest-arena.webp",
  },
  {
    id: "13",
    title: "CPS Mock Exam",
    description: "Practice exams for Git, Docker, CI and database migrations: 541 questions and 72 hands-on labs graded on real commands, plus timed exams and a live study-room leaderboard.",
    tech: ["Python", "JavaScript", "Git", "Docker", "PostgreSQL"],
    github: null,
    demo: null,
    accentColor: "var(--ac-1)",
    screenshotUrl: "/screenshots/cps-mock-exam.webp",
  },
];

const MAX_TAGS = 4;

function ProjectThumbnail({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotUrl && !imgFailed) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`Screenshot of ${project.title}`}
        width={960}
        height={500}
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        onError={() => setImgFailed(true)}
        loading="lazy"
      />
    );
  }

  /* Gradient placeholder for projects with no live demo */
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center gap-4 relative overflow-hidden"
      style={{ background: `linear-gradient(145deg, color-mix(in srgb, ${project.accentColor} 8%, transparent) 0%, #07071200 80%)` }}
    >
      {/* Grid lines */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(color-mix(in srgb, ${project.accentColor} 3%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, ${project.accentColor} 3%, transparent) 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      {/* Big number */}
      <span
        className="font-mono font-black select-none"
        style={{ fontSize: "6rem", lineHeight: 1, color: `color-mix(in srgb, ${project.accentColor} 9%, transparent)` }}
      >
        {project.id}
      </span>
      <span
        className="font-mono text-xs tracking-[0.2em] uppercase"
        style={{ color: `color-mix(in srgb, ${project.accentColor} 33%, transparent)` }}
      >
        No Live Preview
      </span>
    </div>
  );
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const visibleTech = project.tech.slice(0, MAX_TAGS);
  const extraCount = project.tech.length - MAX_TAGS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
      onClick={onOpen}
      style={{
        background: "var(--surface-solid)",
        border: "1px solid rgba(var(--ink-rgb),0.065)",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = `color-mix(in srgb, ${project.accentColor} 25%, transparent)`;
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 24px 60px color-mix(in srgb, ${project.accentColor} 9%, transparent), 0 4px 20px rgba(0,0,0,0.5)`;
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(var(--ink-rgb),0.065)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
        (e.currentTarget as HTMLDivElement).style.transform = "";
      }}
      data-testid={`project-card-${project.id}`}
    >
      {/* Screenshot area */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        {/* macOS-style top bar */}
        <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-1.5 px-3 py-2"
          style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
        </div>
        <ProjectThumbnail project={project} />
        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to top, var(--surface-solid), transparent)" }} />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Title */}
        <h3
          className="text-base font-bold leading-snug transition-colors duration-200"
          style={{ color: "rgba(var(--ink-rgb),0.92)" }}
        >
          <button type="button" aria-haspopup="dialog" className="text-left hover:underline underline-offset-4">
            {project.title}
          </button>
        </h3>

        {/* Description */}
        <div className="flex-1">
          <p className="text-sm leading-relaxed line-clamp-4" style={{ color: "rgba(var(--ink-rgb),0.62)" }}>
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {visibleTech.map((tech, i) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg"
              style={i === 0
                ? { background: `color-mix(in srgb, ${project.accentColor} 13%, transparent)`, color: `color-mix(in srgb, ${project.accentColor} 60%, var(--tag-mix))`, border: `1px solid color-mix(in srgb, ${project.accentColor} 25%, transparent)` }
                : { background: "rgba(var(--ink-rgb),0.05)", color: "rgba(var(--ink-rgb),0.7)", border: "1px solid rgba(var(--ink-rgb),0.08)" }
              }
            >
              {tech}
            </span>
          ))}
          {extraCount > 0 && (
            <span
              className="text-[11px] font-mono px-2.5 py-1 rounded-lg"
              style={{ background: `color-mix(in srgb, ${project.accentColor} 7%, transparent)`, color: `color-mix(in srgb, ${project.accentColor} 60%, var(--tag-mix))`, border: `1px solid color-mix(in srgb, ${project.accentColor} 13%, transparent)` }}
            >
              +{extraCount}
            </span>
          )}
        </div>

        {/* Action buttons: their clicks must not also open the details */}
        <div className="flex gap-2 pt-1" onClick={(e) => e.stopPropagation()}>
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title} (opens in a new tab)`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5"
              style={{
                background: "rgba(var(--ink-rgb),0.06)",
                border: "1px solid rgba(var(--ink-rgb),0.1)",
                color: "rgba(var(--ink-rgb),0.85)",
              }}
              data-testid={`link-project-demo-${project.id}`}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              LIVE DEMO
            </a>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold"
              style={{
                background: "rgba(var(--ink-rgb),0.02)",
                border: "1px solid rgba(var(--ink-rgb),0.05)",
                color: "rgba(var(--ink-rgb),var(--dim))",
              }}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              NO LIVE DEMO
            </div>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code of ${project.title} (opens in a new tab)`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-[1.02] hover:-translate-y-0.5"
              style={{
                background: "rgba(var(--ink-rgb),0.04)",
                border: "1px solid rgba(var(--ink-rgb),0.08)",
                color: "rgba(var(--ink-rgb),0.75)",
              }}
              data-testid={`link-project-github-${project.id}`}
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              SOURCE
            </a>
          ) : (
            <div
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold"
              style={{
                background: "rgba(var(--ink-rgb),0.02)",
                border: "1px solid rgba(var(--ink-rgb),0.05)",
                color: "rgba(var(--ink-rgb),var(--dim))",
              }}
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              SOURCE ON REQUEST
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      <div className="orb w-[500px] h-[400px] bg-violet-600/12 top-1/4 -left-32" />
      <div className="orb w-[400px] h-[300px] bg-blue-600/10 bottom-0 right-0" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-24" />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mt-2">
            Featured <span className="text-gradient">Creations</span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-center mb-16 text-sm max-w-lg mx-auto leading-relaxed"
          style={{ color: "rgba(var(--ink-rgb),0.62)" }}
        >
          A selection of high-impact digital solutions, built with focus on scalability,
          performance, and exceptional user experience.
        </motion.p>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={() => setSelected(project)} />
          ))}
        </div>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
