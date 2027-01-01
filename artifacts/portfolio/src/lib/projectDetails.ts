/**
 * What the project popup shows. Written from each project's own repository;
 * leave a field out rather than guess it.
 */
export interface ProjectDetail {
  category: string;
  subtitle: string;
  year?: string;
  team?: string;
  problem: string;
  built: string;
  architecture?: string[];
  features?: string[];
  /** Pictures of the product itself, shown with sample data. */
  gallery?: { src: string; caption: string }[];
  stack: string[];
}

export const projectDetails: Record<string, ProjectDetail> = {
  alarsio: {
    category: "Full-stack · Offline-first",
    subtitle: "Construction operations platform",
    year: "2026",
    team: "Team of 4",
    problem:
      "Contractors running 2 to 20 sites keep records on paper, Excel and WhatsApp. The data reaches the office late and cannot be checked, so wage time ends in arguments about whose record is right.",
    built:
      "A mobile app for the field and a web dashboard for the office on one shared backend. My modules are Identity & Access and Workforce; I co-own Wage Summaries, and I worked on the web design and deployment.",
    architecture: [
      "Next.js (App Router) dashboard for owners, project managers and accountants.",
      "Expo / React Native app for supervisors, with a SQLite outbox so it keeps working without a connection.",
      "Supabase Postgres where row level security is the authorization boundary; there is no custom API server.",
      "pnpm and Turborepo monorepo with GitHub Actions for type checks, lint, tests and database tests.",
    ],
    features: [
      "Organisations, invites and four roles",
      "Workers, site assignments and wage rates",
      "Worker import from CSV",
      "Wage summaries from approved attendance (co-owned)",
    ],
    stack: ["Next.js", "TypeScript", "Expo / React Native", "Supabase", "PostgreSQL", "Turborepo"],
  },
  "01": {
    category: "Full-stack · Gamified",
    subtitle: "Personal growth app for web and Android",
    year: "2026",
    team: "Solo",
    problem:
      "Study, habits, interview practice and plans live in separate apps and notebooks, so it is hard to see what was actually done over weeks and months.",
    built:
      "One private app that plans the day, records the work and shows it back. XP, levels, streaks and quests are calculated from the records, so there is no invented score to drift out of step.",
    architecture: [
      "Next.js App Router with server actions on Supabase Postgres, where row level security keeps each account to its own data.",
      "Multi-step writes run inside SQL functions, so they succeed or fail together.",
      "Review cards are scheduled with FSRS spaced repetition and can be reviewed offline.",
      "Unit, database and Playwright browser tests run in GitHub Actions.",
    ],
    features: [
      "Daily plan, focus timer and goals",
      "Coding problem log, skill tree and reviews",
      "Interview practice and puzzles",
      "Habits, journal, notes and career tracking",
      "Character shop bought with earned gems",
      "Installable Android app",
    ],
    gallery: [
      { src: "/screenshots/climbxp-today.webp", caption: "Today: the daily plan" },
      { src: "/screenshots/climbxp-goals.webp", caption: "Goals: today's progress" },
      { src: "/screenshots/climbxp-dsa.webp", caption: "DSA problem log" },
      { src: "/screenshots/climbxp-quests.webp", caption: "Daily and weekly quests" },
      { src: "/screenshots/climbxp-activity.webp", caption: "Activity history" },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vitest", "Playwright"],
  },
  "02": {
    category: "AI · RAG",
    subtitle: "Question answering over the Bhagavad Gita, Ramayana and Mahabharata",
    year: "2025",
    team: "Solo",
    problem:
      "People want answers about the three epics in plain language, grounded in the actual verses rather than in a model's memory.",
    built:
      "DharmaBot, a retrieval-augmented web app that finds the most relevant passages and answers from them, showing its sources.",
    architecture: [
      "Verses, Q&A sets and character data are chunked and embedded with Mistral's mistral-embed model.",
      "An 8-bit quantized FAISS index with SQLite metadata, sized for a 512 MB server.",
      "Passages scoring 0.65 or higher go to Groq, falling back to Gemini and then OpenRouter.",
    ],
    features: [
      "Chat over all texts or a single epic",
      "Top five passages with chapter, verse and score",
      "Direct verse lookup without an LLM call",
      "Off-topic questions are turned away",
    ],
    stack: ["Python", "Flask", "FAISS", "Mistral", "Groq", "Gemini"],
  },
  "03": {
    category: "Healthcare · AI",
    subtitle: "Consultation recordings turned into clinical drafts",
    year: "2026",
    team: "Internship at GoQii",
    problem: "Doctors spend consultation time writing notes and prescriptions by hand.",
    built:
      "A web app that records a consultation with the patient's consent, transcribes it once recording ends, and drafts a SOAP note, prescriptions and a visit summary for the doctor to edit and sign off.",
    architecture: [
      "Next.js web app and an Express API on Supabase (Postgres, Auth, Storage).",
      "Audio uploads in 30-second chunks, kept in IndexedDB until they are safely stored.",
      "A Postgres-backed job queue runs transcription and Gemini drafting, with retries.",
    ],
    features: [
      "Consent gate with an append-only log",
      "Editable draft with dose and allergy warnings",
      "Patient history and follow-up reminders",
      "Two-factor login and audit log",
    ],
    stack: ["Next.js", "Express", "Supabase", "Gemini", "TypeScript"],
  },
  "04": {
    category: "AI · RAG platform",
    subtitle: "Cited answers from an institution's own documents",
    year: "2026",
    team: "Solo",
    problem:
      "College information is scattered across PDFs, slide decks and spreadsheets, and students hunt through them for one answer.",
    built:
      "A multi-tenant platform where institutions upload documents and visitors get answers that cite the exact document and page.",
    architecture: [
      "FastAPI backend with a Postgres job queue for ingestion and OCR.",
      "Hybrid search: Qdrant vectors and Postgres full-text, fused with Reciprocal Rank Fusion.",
      "Gemini writes the answer, streamed to a React frontend over Server-Sent Events.",
    ],
    features: [
      "Numbered citations with page and excerpt",
      "Refuses when the evidence is too weak",
      "PDF, Office, CSV and web formats",
      "Separate chat and index per organisation",
    ],
    stack: ["Python", "FastAPI", "Qdrant", "PostgreSQL", "Gemini", "React"],
  },
  "05": {
    category: "Full-stack · Analytics",
    subtitle: "GitHub activity of Sitare University students",
    year: "2026",
    team: "Solo",
    problem:
      "To see who is practising, who is slipping and what a cohort is building, an instructor would have to open every student's GitHub profile one by one.",
    built:
      "A dashboard that syncs each student's GitHub activity every day and turns it into leaderboards, cohort analytics and alerts that say why a student was flagged. It also shows what each student is building.",
    architecture: [
      "React frontend with an API client generated from the OpenAPI spec, and an Express 5 API, in one pnpm monorepo.",
      "A daily cron sync reads the GitHub REST and GraphQL APIs; re-syncing a day never lowers its history.",
      "PostgreSQL through Drizzle ORM keeps one row per student per day, plus a sync history and an audit log of admin changes.",
      "Sign-in with GitHub, signed webhooks and rate limits; type checks, unit tests and the build run in GitHub Actions.",
    ],
    features: [
      "Leaderboards with rank movement",
      "At-risk alerts that explain why",
      "Compare up to four students",
      "Batch and team challenges",
      "Project health checks with fix hints",
      "Opt-in public portfolio and README card",
      "Optional Gemini insights",
      "Android app",
    ],
    gallery: [
      { src: "/screenshots/sitare-github-tracker-compare.webp", caption: "Compare: students on six axes" },
      { src: "/screenshots/sitare-github-tracker-challenges.webp", caption: "Challenges: standings by average" },
    ],
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "Drizzle ORM", "GitHub REST + GraphQL", "Docker", "Gemini"],
  },
  "06": {
    category: "AI agent",
    subtitle: "A tool-calling agent for campus questions",
    year: "2026",
    team: "Solo",
    problem: "A single retrieval is not enough for questions that need several steps or sources.",
    built:
      "An agent that chooses its own tools, stays within a step, token and time budget, and returns a cited answer with its whole trace visible.",
    architecture: [
      "FastAPI runs the agent loop and stores every step in Postgres.",
      "Six tools, including knowledge search through CampusBrain, web search and a calculator.",
      "The React interface streams the trace live over Server-Sent Events.",
    ],
    features: [
      "Live reasoning trace with sources",
      "Bring your own model key",
      "Rate-limited trial mode",
      "Evaluation harness with a golden set",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker"],
  },
  "07": {
    category: "Healthcare · Multi-tenant",
    subtitle: "Patient management for hospital groups and clinics",
    year: "2026",
    team: "Internship at GoQii",
    problem: "Hospital groups need patients, staff and programmes kept separate for each tenant and clinic.",
    built:
      "A patient management platform covering patients, appointments, care programmes, tasks, staff and reporting.",
    architecture: [
      "React single-page app and an Express REST API on PostgreSQL with Prisma.",
      "Tenant → area → clinic hierarchy, with scoping enforced in API middleware.",
      "A nightly job scores each patient's risk from 0 to 100.",
    ],
    features: [
      "Role-based read and write permissions",
      "CSV patient import",
      "SMS, email and in-app notifications",
      "Audit log with before and after snapshots",
    ],
    stack: ["React", "Express", "Prisma", "PostgreSQL", "TypeScript"],
  },
  "08": {
    category: "AI · Careers",
    subtitle: "Resume scoring with job matching",
    year: "2026",
    team: "Solo",
    problem: "Applicants rarely know why a tracking system rejects their resume.",
    built:
      "An app that parses a PDF or DOCX resume, scores it with a rule-based engine and explains what is holding it back.",
    architecture: [
      "React frontend and an Express API with pdf-parse and Mammoth for text.",
      "Scoring and ATS checks run on the server without AI.",
      "Gemini handles rewrites and the action plan.",
    ],
    features: [
      "ATS and content scores",
      "Job description keyword match",
      "Bullet point rewrites",
      "History with a score trend",
    ],
    stack: ["React", "Express", "PostgreSQL", "Drizzle", "Gemini"],
  },
  "09": {
    category: "Language tooling",
    subtitle: "Browser IDE for the ZARA mini language",
    year: "2026",
    team: "Solo",
    problem: "A command-line interpreter is hard to try and hard to see inside.",
    built:
      "An editor where you write ZARA, run it on a backend and inspect the output, final variables and syntax tree.",
    architecture: [
      "Java 17 and Spring Boot interpreter API: tokenizer, parser, then execution.",
      "React and TypeScript editor served by the same application.",
      "Packaged with Docker and deployed on Render.",
    ],
    features: ["Line-numbered editor with shortcuts", "Output, variables and AST tabs", "Example programs", "Run history per session"],
    stack: ["Java", "Spring Boot", "React", "TypeScript", "Docker"],
  },
  "10": {
    category: "Full-stack · Analytics",
    subtitle: "LeetCode progress for a student cohort",
    year: "2025",
    problem: "Tracking a whole batch's LeetCode practice usually means a spreadsheet updated by hand.",
    built:
      "A dashboard that syncs each student's statistics daily and shows leaderboards, trends and topic recommendations.",
    architecture: [
      "React frontend and an Express API.",
      "Data from LeetCode's GraphQL endpoint stored in PostgreSQL with Drizzle ORM.",
      "Supabase Auth protects the app and its write routes.",
    ],
    features: [
      "Batch and university leaderboards",
      "Activity heatmap and difficulty trends",
      "Topic scores with problem suggestions",
      "CSV import and export",
    ],
    stack: ["React", "Express", "PostgreSQL", "Drizzle", "Supabase"],
  },
  "11": {
    category: "Data visualisation",
    subtitle: "Air quality monitoring and city comparison",
    year: "2025",
    team: "Solo",
    problem: "Air quality readings are hard to compare across cities and over time.",
    built: "A web platform with maps and charts for current and historical air quality.",
    architecture: ["Flask API with Python data processing.", "HTML, CSS and JavaScript pages with charts and maps."],
    features: ["Live AQI view", "Heatmap and interactive map", "City comparison", "Most polluted rankings"],
    stack: ["Python", "Flask", "Pandas", "JavaScript", "Chart.js"],
  },
  "12": {
    category: "Programming contests",
    subtitle: "Self-hosted contest platform",
    problem: "Running a coding contest needs a judge, hidden tests and a live view for the host.",
    built:
      "A Codeforces-style platform where contestants write Java or Python in the browser and are judged against hidden tests.",
    features: ["In-browser Java and Python", "Hidden test judging", "Live leaderboard", "Host dashboard"],
    stack: ["Python", "Java", "JavaScript", "HTML/CSS"],
  },
  "13": {
    category: "Learning tools",
    subtitle: "Practice exams for Git, Docker, CI and database migrations",
    problem: "Reading about tools is not the same as running the commands under exam conditions.",
    built: "A practice platform with question banks and hands-on labs graded on real commands.",
    features: ["541 questions", "72 hands-on labs", "Timed exams", "Live study-room leaderboard"],
    stack: ["Python", "JavaScript", "Git", "Docker", "PostgreSQL"],
  },
};
