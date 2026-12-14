import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, RefreshCw } from "lucide-react";
import { SiGeeksforgeeks, SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import {
  PROFILES,
  useContributions,
  useGfg,
  useGitHub,
  useLeetCode,
  usePing,
  type ContributionData,
} from "@/lib/liveStats";

const DEPLOYED = [
  { name: "Alarsio", url: "https://www.alarsio.com/", note: "Construction operations platform" },
  { name: "CampusBrain", url: "https://campus-brain-inky.vercel.app/sitare", note: "Campus knowledge assistant" },
  { name: "Campus Agent", url: "https://campus-agent-six.vercel.app/", note: "AI agent for campus tasks" },
  { name: "LeetCode Tracker", url: "https://leetcode-tracking-system-phi.vercel.app/", note: "Cohort progress analytics" },
];

const SKILLS = ["Python", "React", "Node.js", "TypeScript", "RAG"];

const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#663399",
  "C++": "#f34b7d",
  "Jupyter Notebook": "#DA5B0B",
};

const CONTRIBUTION_LEVELS = ["var(--b4)", "var(--gh-1)", "var(--gh-2)", "var(--gh-3)", "var(--gh-4)"];

interface SourceState {
  data: unknown;
  isError: boolean;
  isFetching: boolean;
  dataUpdatedAt: number;
  refetch: () => unknown;
}

function statusOf(q: SourceState) {
  if (q.data !== undefined) return q.isError ? { label: "CACHED", color: "color-mix(in srgb, #eab308, black var(--shade))" } : { label: "LIVE", color: "color-mix(in srgb, #10b981, black var(--shade))" };
  return q.isError ? { label: "OFFLINE", color: "color-mix(in srgb, #f87171, black var(--shade))" } : { label: "LOADING", color: "color-mix(in srgb, #94a3b8, black var(--shade))" };
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-widest"
      style={{ color, background: `color-mix(in srgb, ${color} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${color} 19%, transparent)` }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] font-mono tracking-widest uppercase mb-3" style={{ color: "var(--t4)" }}>
      {children}
    </p>
  );
}

function ProfileCard({
  title,
  handle,
  href,
  icon: Icon,
  color,
  status,
  children,
}: {
  title: string;
  handle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  status: { label: string; color: string };
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="glass-card rounded-2xl p-5 flex flex-col gap-5 min-w-0"
    >
      <div className="flex items-center justify-between">
        <Badge {...status} />
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title} profile`}
          className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5"
          style={{ background: "var(--s2)", border: "1px solid var(--b2)", color: "var(--t3)" }}
        >
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `color-mix(in srgb, ${color} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${color} 16%, transparent)`, color }}
        >
          <Icon aria-hidden="true" className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold leading-tight" style={{ color: "var(--t1)" }}>{title}</h3>
          <p className="text-xs font-mono truncate" style={{ color: "var(--t4)" }}>@{handle}</p>
        </div>
      </div>
      {children}
    </motion.article>
  );
}

function Headline({ value, label, color, side }: { value?: number; label: string; color: string; side: [string, ReactNode][] }) {
  return (
    <div className="flex items-center gap-4">
      <div
        className="w-24 h-24 rounded-full shrink-0 flex flex-col items-center justify-center"
        style={{ border: `4px solid color-mix(in srgb, ${color} 33%, transparent)` }}
      >
        <span className="text-2xl font-extrabold" style={{ color: "var(--t1)" }}>{value ?? "—"}</span>
        <span className="text-[9px] font-mono tracking-widest uppercase" style={{ color: "var(--t4)" }}>{label}</span>
      </div>
      <dl className="flex-1 min-w-0 rounded-xl px-3 py-2 space-y-1.5" style={{ background: "var(--s2)", border: "1px solid var(--b4)" }}>
        {side.map(([name, stat]) => (
          <div key={name} className="flex items-center justify-between gap-2">
            <dt className="text-[10px] font-mono uppercase" style={{ color: "var(--t4)" }}>{name}</dt>
            <dd className="text-sm font-bold" style={{ color: "var(--t1)" }}>{stat}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Bar({ label, solved, total, color }: { label: string; solved?: number; total?: number; color: string }) {
  const pct = solved && total ? Math.min((solved / total) * 100, 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span style={{ color: "var(--t2)" }}>{label}</span>
        <span className="font-mono" style={{ color: "var(--t4)" }}>{solved ?? "—"}/{total ?? "—"}</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--b4)" }}>
        <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

/** Submissions per day for the last 16 weeks, newest column on the right. */
function SolveSignal({ calendar }: { calendar: Record<string, number> }) {
  const DAY = 86_400;
  const today = Math.floor(Date.now() / 1000 / DAY) * DAY;
  const weekday = new Date(today * 1000).getUTCDay();
  const first = today - (15 * 7 + weekday) * DAY;
  const days = Array.from({ length: 15 * 7 + weekday + 1 }, (_, i) => first + i * DAY);

  return (
    <div>
      <Label>Solve signal · 16 weeks</Label>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px] justify-start">
        {days.map((day) => {
          const count = calendar[String(day)] ?? 0;
          const alpha = count === 0 ? 0 : count < 3 ? 0.35 : count < 6 ? 0.65 : 1;
          return (
            <span
              key={day}
              title={`${count} submissions on ${new Date(day * 1000).toISOString().slice(0, 10)}`}
              className="w-[10px] h-[10px] rounded-[2px]"
              style={{ background: count ? `rgba(249,115,22,${alpha})` : "var(--b4)" }}
            />
          );
        })}
      </div>
    </div>
  );
}

function Contributions({ data, failed }: { data?: ContributionData; failed: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  // On narrow screens show the most recent weeks first.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  const busiest = data?.days.reduce((a, b) => (b.count > a.count ? b : a));
  const padding = data ? new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay() : 0;

  return (
    <div className="glass-card rounded-2xl p-6 min-w-0">
      <Label>GitHub contributions · last 12 months</Label>
      {data ? (
        <>
          <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
            <p style={{ color: "var(--t4)" }} className="text-sm">
              <span className="text-3xl font-extrabold mr-2" style={{ color: "var(--t1)" }}>{data.total.toLocaleString()}</span>
              contributions
            </p>
            {busiest && busiest.count > 0 && (
              <p className="text-xs" style={{ color: "var(--t4)" }}>
                Busiest day: <strong style={{ color: "var(--t1)" }}>{busiest.count}</strong> on{" "}
                {new Date(`${busiest.date}T00:00:00Z`).toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" })}
              </p>
            )}
          </div>
          <div ref={scroller} className="overflow-x-auto pb-2" tabIndex={0} aria-label="Contribution calendar, scrollable">
            <div className="grid grid-flow-col grid-rows-7 gap-[3px] w-max" role="img" aria-label={`${data.total} contributions in the last year`}>
              {Array.from({ length: padding }, (_, i) => <span key={`pad-${i}`} className="w-[10px] h-[10px]" />)}
              {data.days.map((d) => (
                <span
                  key={d.date}
                  title={`${d.count} on ${d.date}`}
                  className="w-[10px] h-[10px] rounded-[2px]"
                  style={{ background: CONTRIBUTION_LEVELS[d.level] }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-end gap-1.5 mt-3 text-[10px]" style={{ color: "var(--t4)" }}>
            Less
            {CONTRIBUTION_LEVELS.map((c) => <span key={c} className="w-[10px] h-[10px] rounded-[2px]" style={{ background: c }} />)}
            More
          </div>
        </>
      ) : (
        <p className="text-sm py-10 text-center" style={{ color: "var(--t4)" }}>
          {failed ? "The contribution calendar is unavailable right now." : "Loading contributions…"}
        </p>
      )}
    </div>
  );
}

function ServiceRow({ name, url, note }: (typeof DEPLOYED)[number]) {
  const q = usePing(url);
  const state = q.isError
    ? { text: "No response", color: "color-mix(in srgb, #f87171, black var(--shade))" }
    : q.data !== undefined
      ? { text: `Responding · ${q.data} ms`, color: "color-mix(in srgb, #10b981, black var(--shade))" }
      : { text: "Checking…", color: "color-mix(in srgb, #94a3b8, black var(--shade))" };

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="block rounded-xl p-3 transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--s2)", border: "1px solid var(--b4)" }}
    >
      <p className="flex items-center justify-between text-sm font-semibold" style={{ color: "var(--t1)" }}>
        {name}
        <ArrowUpRight className="w-3.5 h-3.5" style={{ color: "var(--t4)" }} />
      </p>
      <p className="flex items-center gap-1.5 text-xs mt-1" style={{ color: state.color }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: state.color }} />
        {state.text}
      </p>
      <p className="text-[11px] mt-0.5" style={{ color: "var(--t4)" }}>{note}</p>
    </a>
  );
}

export function LiveStats() {
  const github = useGitHub();
  const contributions = useContributions();
  const leetcode = useLeetCode();
  const gfg = useGfg();

  const sources: SourceState[] = [github, contributions, leetcode, ...(PROFILES.gfg ? [gfg] : [])];
  const live = sources.filter((s) => s.data !== undefined && !s.isError).length;
  const lastChecked = Math.max(...sources.map((s) => s.dataUpdatedAt));
  const refreshing = sources.some((s) => s.isFetching);
  const lc = leetcode.data;

  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      <div className="orb w-[350px] h-[300px] bg-violet-600/10 top-0 right-0" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-20" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono tracking-widest mb-3" style={{ color: "var(--ac-2)" }}>// LIVE STATS</p>
            <h2 className="text-3xl md:text-5xl font-extrabold">
              Where I code, <span className="text-gradient">updated live.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed" style={{ color: "var(--t3)" }}>
              Pulled from GitHub{PROFILES.gfg ? ", LeetCode and GeeksforGeeks" : " and LeetCode"} when you open the page,
              and refreshed every five minutes.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:w-56 shrink-0">
            <div className="glass-card rounded-xl p-4" aria-live="polite">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono tracking-widest" style={{ color: "var(--t4)" }}>SOURCES LIVE</p>
                  <p className="font-bold" style={{ color: "var(--t1)" }}>{live}/{sources.length} updated</p>
                </div>
                <Activity aria-hidden="true" className="w-5 h-5" style={{ color: "var(--ac-ink)" }} />
              </div>
              <p className="text-[11px] mt-2" style={{ color: "var(--t4)" }}>
                {lastChecked
                  ? `Last checked ${new Date(lastChecked).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}`
                  : "Checking now…"}
              </p>
            </div>
            <button
              onClick={() => sources.forEach((s) => s.refetch())}
              disabled={refreshing}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-60"
              style={{ background: "rgba(var(--ac-1-rgb),0.14)", border: "1px solid rgba(var(--ac-1-rgb),0.3)", color: "var(--ac-2)" }}
              data-testid="button-refresh-stats"
            >
              <RefreshCw aria-hidden="true" className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh live stats
            </button>
          </div>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 mb-5 ${PROFILES.gfg ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          <ProfileCard
            title="GitHub"
            handle={PROFILES.github}
            href={`https://github.com/${PROFILES.github}`}
            icon={SiGithub}
            color="var(--ac-ink)"
            status={statusOf(github)}
          >
            <Headline
              value={github.data?.repos}
              label="repos"
              color="var(--ac-2)"
              side={[
                ["Stars", github.data?.stars ?? "—"],
                ["Followers", github.data?.followers ?? "—"],
                ["Forks", github.data?.forks ?? "—"],
              ]}
            />
            {github.data && (
              <>
                <div>
                  <Label>Language mix (by repo)</Label>
                  <div className="flex h-2 rounded-full overflow-hidden mb-3" style={{ background: "var(--b4)" }}>
                    {github.data.languages.map((l) => (
                      <span key={l.name} style={{ width: `${l.percent}%`, background: LANGUAGE_COLORS[l.name] ?? "#94a3b8" }} />
                    ))}
                  </div>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1">
                    {github.data.languages.map((l) => (
                      <li key={l.name} className="flex items-center gap-1.5 text-xs" style={{ color: "var(--t3)" }}>
                        <span className="w-2 h-2 rounded-full" style={{ background: LANGUAGE_COLORS[l.name] ?? "#94a3b8" }} />
                        {l.name} {l.percent}%
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Label>Recently updated</Label>
                  <ul className="space-y-2">
                    {github.data.recent.map((r) => (
                      <li key={r.name}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block rounded-xl px-3 py-2"
                          style={{ background: "var(--s2)", border: "1px solid var(--b4)" }}
                        >
                          <span className="block text-xs font-semibold truncate" style={{ color: "var(--t1)" }}>{r.name}</span>
                          <span className="block text-[11px]" style={{ color: "var(--t4)" }}>
                            {r.language} · {new Date(r.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </ProfileCard>

          <ProfileCard
            title="LeetCode"
            handle={PROFILES.leetcode}
            href={`https://leetcode.com/u/${PROFILES.leetcode}/`}
            icon={SiLeetcode}
            color="color-mix(in srgb, #f97316, black var(--shade))"
            status={statusOf(leetcode)}
          >
            <Headline
              value={lc?.solved}
              label="solved"
              color="color-mix(in srgb, #f97316, black var(--shade))"
              side={[
                ["Rank", lc?.ranking ? `#${lc.ranking.toLocaleString()}` : "—"],
                ["Acceptance", lc?.acceptance ? `${lc.acceptance.toFixed(1)}%` : "—"],
              ]}
            />
            <div className="space-y-3">
              <Bar label="Easy" solved={lc?.easy.solved} total={lc?.easy.total} color="color-mix(in srgb, #4ade80, black var(--shade))" />
              <Bar label="Medium" solved={lc?.medium.solved} total={lc?.medium.total} color="color-mix(in srgb, #eab308, black var(--shade))" />
              <Bar label="Hard" solved={lc?.hard.solved} total={lc?.hard.total} color="color-mix(in srgb, #f87171, black var(--shade))" />
            </div>
            {lc && <SolveSignal calendar={lc.calendar} />}
          </ProfileCard>

          {PROFILES.gfg && (
            <ProfileCard
              title="GeeksforGeeks"
              handle={PROFILES.gfg}
              href={`https://www.geeksforgeeks.org/profile/${PROFILES.gfg}`}
              icon={SiGeeksforgeeks}
              color="color-mix(in srgb, #22c55e, black var(--shade))"
              status={statusOf(gfg)}
            >
              <Headline
                value={gfg.data?.solved}
                label="solved"
                color="color-mix(in srgb, #22c55e, black var(--shade))"
                side={[
                  ["Score", gfg.data?.score ?? "—"],
                  ["Monthly", gfg.data?.monthlyScore ?? "—"],
                  ["Institute rank", gfg.data?.instituteRank ? `#${gfg.data.instituteRank}` : "—"],
                ]}
              />
            </ProfileCard>
          )}

          <ProfileCard
            title="LinkedIn"
            handle={PROFILES.linkedin}
            href={`https://www.linkedin.com/in/${PROFILES.linkedin}/`}
            icon={FaLinkedin}
            color="color-mix(in srgb, #3b82f6, black var(--shade))"
            status={{ label: "LINKED", color: "color-mix(in srgb, #3b82f6, black var(--shade))" }}
          >
            <div className="text-center">
              <img
                src="/profile.jpeg"
                alt="Ishant Bhoyar"
                loading="lazy"
                className="w-20 h-20 mx-auto rounded-full object-cover object-[center_15%]"
                style={{ boxShadow: "0 0 0 2px rgba(59,130,246,0.6)" }}
              />
              <p className="mt-3 font-bold" style={{ color: "var(--t1)" }}>Ishant Bhoyar</p>
              <p className="text-xs mt-1" style={{ color: "var(--t3)" }}>Full Stack Developer | AI Engineer</p>
            </div>
            <ul className="flex flex-wrap justify-center gap-2">
              {SKILLS.map((s) => (
                <li
                  key={s}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono"
                  style={{ color: "color-mix(in srgb, #3b82f6, black var(--shade))", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.22)" }}
                >
                  {s}
                </li>
              ))}
            </ul>
            <p className="text-[11px] leading-relaxed mt-auto" style={{ color: "var(--t4)" }}>
              LinkedIn does not share follower or connection counts publicly, so this card links to the profile instead of showing numbers.
            </p>
          </ProfileCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-5 items-start">
          <Contributions data={contributions.data} failed={contributions.isError} />
          <div className="glass-card rounded-2xl p-5">
            <Label>Deployed projects</Label>
            <div className="space-y-2">
              {DEPLOYED.map((s) => <ServiceRow key={s.url} {...s} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
