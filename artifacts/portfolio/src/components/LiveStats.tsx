import { useState, type ComponentType, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RefreshCw } from "lucide-react";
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
  type LeetCodeData,
} from "@/lib/liveStats";

const DEPLOYED = [
  { name: "Alarsio", url: "https://www.alarsio.com/" },
  { name: "CampusBrain", url: "https://campus-brain-inky.vercel.app/sitare" },
  { name: "Campus Agent", url: "https://campus-agent-six.vercel.app/" },
  { name: "LeetCode Tracker", url: "https://leetcode-tracking-system-phi.vercel.app/" },
];

const ACCENT = "#8b5cf6";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45 },
};

function Heading({ children }: { children: ReactNode }) {
  return <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--t1)" }}>{children}</h3>;
}

function BigNumber({ value, label }: { value?: number; label: string }) {
  return (
    <div className="px-6 py-6 text-center">
      <p className="text-4xl md:text-5xl font-extrabold" style={{ color: "var(--t1)" }}>
        {value === undefined ? "—" : value.toLocaleString()}
      </p>
      <p className="text-xs mt-2" style={{ color: "var(--t4)" }}>{label}</p>
    </div>
  );
}

/** Contributions summed per calendar month, oldest first, last twelve months. */
function byMonth(data: ContributionData) {
  const months = new Map<string, number>();
  for (const day of data.days) {
    const key = day.date.slice(0, 7);
    months.set(key, (months.get(key) ?? 0) + day.count);
  }
  return [...months.entries()].slice(-12).map(([key, count]) => {
    const date = new Date(`${key}-01T00:00:00Z`);
    return {
      key,
      count,
      short: date.toLocaleDateString(undefined, { month: "short", timeZone: "UTC" }),
      long: date.toLocaleDateString(undefined, { month: "long", year: "numeric", timeZone: "UTC" }),
    };
  });
}

function MonthlyChart({ months }: { months: ReturnType<typeof byMonth> }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(1, ...months.map((m) => m.count));
  const peak = months.findIndex((m) => m.count === max);
  const shown = active ?? peak;

  return (
    <div>
      <div className="flex gap-1 sm:gap-2" onMouseLeave={() => setActive(null)}>
        {months.map((m, i) => (
          <div
            key={m.key}
            tabIndex={0}
            aria-label={`${m.long}: ${m.count} contributions`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className="flex-1 min-w-0 flex flex-col items-center rounded-md outline-offset-2"
          >
            <div className="h-44 w-full flex flex-col items-center justify-end" style={{ borderBottom: "1px solid var(--b1)" }}>
              <span className="text-[11px] font-mono mb-1 h-4 whitespace-nowrap" style={{ color: "var(--t2)" }}>
                {i === shown ? m.count.toLocaleString() : ""}
              </span>
              <span
                className="w-full max-w-6 rounded-t transition-opacity"
                style={{
                  height: `${(m.count / max) * 148}px`,
                  background: ACCENT,
                  opacity: active === null || active === i ? 1 : 0.45,
                }}
              />
            </div>
            <span className="text-[10px] font-mono mt-1.5" style={{ color: "var(--t4)" }}>{m.short}</span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>GitHub contributions per month</caption>
        <tbody>
          {months.map((m) => (
            <tr key={m.key}>
              <th scope="row">{m.long}</th>
              <td>{m.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Difficulty({ data }: { data?: LeetCodeData }) {
  const rows = [
    ["Easy", data?.easy.solved],
    ["Medium", data?.medium.solved],
    ["Hard", data?.hard.solved],
  ] as const;
  return (
    <dl className="space-y-4">
      {rows.map(([name, solved]) => (
        <div key={name} className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3">
          <dt className="text-xs" style={{ color: "var(--t3)" }}>{name}</dt>
          <dd aria-hidden="true" className="h-2">
            <span
              className="block h-full rounded-r"
              style={{ width: `${data && solved ? (solved / data.solved) * 100 : 0}%`, background: ACCENT }}
            />
          </dd>
          <dd className="text-xs font-mono text-right" style={{ color: "var(--t1)" }}>{solved ?? "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProfileRow({
  icon: Icon,
  name,
  href,
  detail,
  stale,
}: {
  icon: ComponentType<{ className?: string }>;
  name: string;
  href: string;
  detail: string;
  stale?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-4 py-3"
        style={{ borderTop: "1px solid var(--b3)" }}
      >
        <span style={{ color: ACCENT }}>
          <Icon aria-hidden="true" className="w-5 h-5" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-sm font-semibold" style={{ color: "var(--t1)" }}>{name}</span>
          <span className="block text-xs truncate" style={{ color: "var(--t4)" }}>
            {detail}
            {stale ? " · last saved" : ""}
          </span>
        </span>
        <span style={{ color: "var(--t4)" }}>
          <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
        </span>
      </a>
    </li>
  );
}

function AppPill({ name, url }: (typeof DEPLOYED)[number]) {
  const q = usePing(url);
  const color = q.isError ? "#f87171" : q.data !== undefined ? "#10b981" : "#94a3b8";
  const state = q.isError ? "not responding" : q.data !== undefined ? `${q.data} ms` : "checking";
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-transform hover:-translate-y-0.5"
      style={{ background: "var(--s2)", border: "1px solid var(--b2)", color: "var(--t2)" }}
    >
      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {name}
      <span className="font-mono text-[10px]" style={{ color: "var(--t4)" }}>{state}</span>
    </a>
  );
}

export function LiveStats() {
  const github = useGitHub();
  const contributions = useContributions();
  const leetcode = useLeetCode();
  const gfg = useGfg();

  const gh = github.data;
  const lc = leetcode.data;
  const geeks = gfg.data;
  const months = contributions.data ? byMonth(contributions.data) : undefined;

  const sources = [github, contributions, leetcode, gfg];
  const lastChecked = Math.max(...sources.map((s) => s.dataUpdatedAt));
  const refreshing = sources.some((s) => s.isFetching);

  return (
    <section id="stats" className="py-28 relative overflow-hidden">
      <div className="orb w-[400px] h-[350px] bg-violet-600/10 top-10 right-0" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="section-divider mb-24" />

        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-5xl font-extrabold">
            Proof of <span className="text-gradient">Work</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm leading-relaxed" style={{ color: "var(--t3)" }}>
            What I have been building and solving over the past year, read from the source each time you visit.
          </p>
        </div>

        <motion.div {...reveal} className="glass-card rounded-3xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--b3)]">
            <BigNumber
              value={lc ? lc.solved + (geeks?.solved ?? 0) : undefined}
              label={geeks ? "problems solved on LeetCode and GeeksforGeeks" : "problems solved on LeetCode"}
            />
            <BigNumber
              value={months?.reduce((sum, m) => sum + m.count, 0)}
              label="GitHub contributions in 12 months"
            />
            <BigNumber value={gh?.repos} label="public repositories" />
          </div>

          <div className="px-4 sm:px-8 pt-6 pb-8" style={{ borderTop: "1px solid var(--b3)" }}>
            <Heading>Contributions by month</Heading>
            {months ? (
              <MonthlyChart months={months} />
            ) : (
              <p className="h-44 flex items-center justify-center text-sm" style={{ color: "var(--t4)" }}>
                {contributions.isError ? "Contribution data is unavailable right now." : "Loading…"}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ borderTop: "1px solid var(--b3)" }}>
            <div className="px-6 sm:px-8 py-7">
              <Heading>LeetCode by difficulty</Heading>
              <Difficulty data={lc} />
              <p className="text-xs mt-5" style={{ color: "var(--t4)" }}>
                {lc
                  ? [
                      lc.ranking ? `Global rank #${lc.ranking.toLocaleString()}` : "",
                      lc.acceptance ? `${lc.acceptance.toFixed(1)}% acceptance` : "",
                    ].filter(Boolean).join(" · ")
                  : leetcode.isError ? "LeetCode is unavailable right now." : "Loading…"}
              </p>
            </div>

            <div className="px-6 sm:px-8 py-7">
              <Heading>Find me on</Heading>
              <ul>
                <ProfileRow
                  icon={SiGithub}
                  name="GitHub"
                  href={`https://github.com/${PROFILES.github}`}
                  detail={
                    gh
                      ? `${gh.languages.slice(0, 2).map((l) => l.name).join(" and ")} · latest: ${gh.recent[0]?.name ?? "—"}`
                      : PROFILES.github
                  }
                  stale={Boolean(gh) && github.isError}
                />
                <ProfileRow
                  icon={SiLeetcode}
                  name="LeetCode"
                  href={`https://leetcode.com/u/${PROFILES.leetcode}/`}
                  detail={lc ? `${lc.solved} solved` : PROFILES.leetcode}
                  stale={Boolean(lc) && leetcode.isError}
                />
                <ProfileRow
                  icon={SiGeeksforgeeks}
                  name="GeeksforGeeks"
                  href={`https://www.geeksforgeeks.org/profile/${PROFILES.gfg}`}
                  detail={
                    geeks
                      ? [
                          `${geeks.solved} solved`,
                          `score ${geeks.score}`,
                          geeks.instituteRank ? `institute rank #${geeks.instituteRank}` : "",
                        ].filter(Boolean).join(" · ")
                      : PROFILES.gfg
                  }
                  stale={Boolean(geeks) && gfg.isError}
                />
                <ProfileRow
                  icon={FaLinkedin}
                  name="LinkedIn"
                  href={`https://www.linkedin.com/in/${PROFILES.linkedin}/`}
                  detail="Connect with me"
                />
              </ul>
            </div>
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto mt-6 flex flex-col items-center gap-4">
          <div className="flex flex-wrap justify-center items-center gap-2">
            <span className="text-xs mr-1" style={{ color: "var(--t4)" }}>My live apps</span>
            {DEPLOYED.map((app) => <AppPill key={app.url} {...app} />)}
          </div>
          <button
            onClick={() => sources.forEach((s) => s.refetch())}
            disabled={refreshing}
            className="flex items-center gap-2 text-xs font-mono transition-opacity hover:opacity-80 disabled:opacity-60"
            style={{ color: "var(--t4)" }}
            data-testid="button-refresh-stats"
          >
            <RefreshCw aria-hidden="true" className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            {lastChecked
              ? `Updated ${new Date(lastChecked).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })} · refresh`
              : "Fetching…"}
          </button>
        </div>
      </div>
    </section>
  );
}
