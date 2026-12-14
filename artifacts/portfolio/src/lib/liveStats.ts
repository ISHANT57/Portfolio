import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

/** Coding profiles shown in the Live stats section. A card with an empty handle is hidden. */
export const PROFILES = {
  github: "ISHANT57",
  leetcode: "Ishant_57",
  gfg: "ishantbhoyar59",
  linkedin: "ishant-bhoyar-555413214",
};

export const REFRESH_MS = 5 * 60 * 1000;

export interface GitHubData {
  repos: number;
  followers: number;
  stars: number;
  forks: number;
  languages: { name: string; percent: number }[];
  recent: { name: string; url: string; language: string; stars: number; updatedAt: string }[];
}

export interface ContributionData {
  total: number;
  days: { date: string; count: number; level: number }[];
}

export interface LeetCodeData {
  solved: number;
  ranking: number;
  acceptance: number | null;
  easy: { solved: number; total: number };
  medium: { solved: number; total: number };
  hard: { solved: number; total: number };
  /** Unix seconds (start of day, UTC) -> submissions that day */
  calendar: Record<string, number>;
}

export interface GfgData {
  solved: number;
  score: number;
  monthlyScore: number;
  instituteRank: number | null;
}

async function getJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res.json();
}

async function fetchGitHub(): Promise<GitHubData> {
  const api = `https://api.github.com/users/${PROFILES.github}`;
  const [user, repos] = await Promise.all([getJson(api), getJson(`${api}/repos?per_page=100&sort=pushed`)]);
  const own = (repos as any[]).filter((r) => !r.fork);

  const counts = new Map<string, number>();
  for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 4);
  const rest = total - top.reduce((a, [, n]) => a + n, 0);
  if (rest > 0) top.push(["Other", rest]);

  return {
    repos: user.public_repos,
    followers: user.followers,
    stars: own.reduce((a, r) => a + r.stargazers_count, 0),
    forks: own.reduce((a, r) => a + r.forks_count, 0),
    languages: top.map(([name, n]) => ({ name, percent: Math.round((n / total) * 100) })),
    recent: own.slice(0, 3).map((r) => ({
      name: r.name,
      url: r.html_url,
      language: r.language ?? "Mixed",
      stars: r.stargazers_count,
      updatedAt: r.pushed_at,
    })),
  };
}

async function fetchContributions(): Promise<ContributionData> {
  const j = await getJson(`https://github-contributions-api.jogruber.de/v4/${PROFILES.github}?y=last`);
  return { total: j.total.lastYear, days: j.contributions };
}

function parseLeetCode(j: any): LeetCodeData {
  if (typeof j?.totalSolved !== "number") throw new Error("Unexpected LeetCode response");
  const all = (rows: any[] | undefined) => rows?.find((r) => r.difficulty === "All")?.submissions as number | undefined;
  const accepted = all(j.matchedUserStats?.acSubmissionNum);
  const submitted = all(j.matchedUserStats?.totalSubmissionNum);
  const calendar = typeof j.submissionCalendar === "string" ? JSON.parse(j.submissionCalendar) : j.submissionCalendar;

  return {
    solved: j.totalSolved,
    ranking: j.ranking ?? 0,
    acceptance: accepted && submitted ? (accepted / submitted) * 100 : null,
    easy: { solved: j.easySolved, total: j.totalEasy },
    medium: { solved: j.mediumSolved, total: j.totalMedium },
    hard: { solved: j.hardSolved, total: j.totalHard },
    calendar: calendar ?? {},
  };
}

// Both are free community APIs that rate-limit at times, so the second backs up the first.
async function fetchLeetCode(): Promise<LeetCodeData> {
  try {
    return parseLeetCode(await getJson(`https://leetcode-api-faisalshohag.vercel.app/${PROFILES.leetcode}`));
  } catch {
    return parseLeetCode(await getJson(`https://alfa-leetcode-api.onrender.com/userProfile/${PROFILES.leetcode}`));
  }
}

// GeeksforGeeks sends no CORS headers: /gfg-api is forwarded by the host (vercel.json,
// netlify.toml, render.yaml) and by the Vite server in development.
async function fetchGfg(): Promise<GfgData> {
  const j = await getJson(
    `${import.meta.env.BASE_URL}gfg-api?handle=${encodeURIComponent(PROFILES.gfg)}&article_count=false`,
  );
  if (typeof j?.data?.total_problems_solved !== "number") throw new Error("Unexpected GeeksforGeeks response");
  return {
    solved: j.data.total_problems_solved,
    score: j.data.score ?? 0,
    monthlyScore: j.data.monthly_score ?? 0,
    instituteRank: Number(j.data.institute_rank) || null,
  };
}

/** Time for a deployed site to answer. The response is opaque, so this only proves it replied. */
async function ping(url: string): Promise<number> {
  const start = performance.now();
  await fetch(url, { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(20_000) });
  return Math.round(performance.now() - start);
}

function readCache<T>(key: string): { data: T; at: number } | undefined {
  try {
    const raw = localStorage.getItem(`live-stats:v2:${key}`);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

/** Refreshes every five minutes and keeps the last good answer for when a source is down. */
function useCachedQuery<T>(key: string, fetcher: () => Promise<T>, enabled = true) {
  const [saved] = useState(() => readCache<T>(key));
  return useQuery<T>({
    queryKey: ["live-stats", key],
    queryFn: async () => {
      const data = await fetcher();
      try {
        localStorage.setItem(`live-stats:v2:${key}`, JSON.stringify({ data, at: Date.now() }));
      } catch {
        // Storage can be full or blocked; the live value is still shown.
      }
      return data;
    },
    enabled,
    initialData: saved?.data,
    initialDataUpdatedAt: saved?.at,
    staleTime: REFRESH_MS,
    refetchInterval: REFRESH_MS,
    refetchOnWindowFocus: false,
    retry: 1,
  });
}

export const useGitHub = () => useCachedQuery("github", fetchGitHub);
export const useContributions = () => useCachedQuery("contributions", fetchContributions);
export const useLeetCode = () => useCachedQuery("leetcode", fetchLeetCode);
export const useGfg = () => useCachedQuery("gfg", fetchGfg, Boolean(PROFILES.gfg));
export const usePing = (url: string) => useCachedQuery(`ping:${url}`, () => ping(url));
