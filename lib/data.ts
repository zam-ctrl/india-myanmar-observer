import { cacheLife, cacheTag } from "next/cache";
import { AREAS, normaliseArea } from "./areas";

// Read-only access to the Supabase database through its REST API.
// Only the public (publishable / anon) key is used here: row-level security
// limits it to reading published rows. Writes happen elsewhere with the secret key.

export type Item = {
  text: string;
  source?: string;
  url?: string;
  single_source?: boolean;
  analysis?: boolean; // commentary or policy analysis rather than news reporting
  date?: string; // YYYY-MM-DD the source published it, when it differs from the post date
};

export type Section = { area: string; items: Item[] };

export type Post = {
  kind: "daily" | "weekly";
  date: string; // YYYY-MM-DD
  title: string;
  summary: string | null;
  highlights: string[]; // up to three one-line takeaways for "At a glance"
  sections: Section[];
  sources: { name: string; url: string }[];
};

export type CrossingStatus = "open" | "restricted" | "serious" | "closed" | "unknown";

export type Crossing = {
  slug: string;
  name: string;
  india_side: string;
  myanmar_side: string;
  kind: string | null;
  status: CrossingStatus;
  status_note: string | null;
  checked_on: string | null;
  source_name: string | null;
  source_url: string | null;
  updated_at: string;
};

// One chart per topic area, shown in the five boxes at the top of the home page.
export type ChartPoint = { label: string; value: number; note?: string };

export type TopicChart = {
  area: string;
  kind: "columns" | "bars"; // columns: a series over time; bars: a few named places
  title: string; // what is plotted, e.g. "Political and diplomatic contacts, per year"
  unit: string | null; // shown in tooltips and the table, e.g. "contacts", "₹ crore"
  points: ChartPoint[];
  value: string; // the headline figure, e.g. "28"
  value_label: string; // what the headline figure means
  note: string | null;
  source_name: string | null;
  source_url: string | null;
  updated_on: string | null;
};

// Longer research listed on /reports.
export type ReportFinding = { area?: string; text: string; source?: string; url?: string };

export type Report = {
  slug: string;
  title: string;
  subtitle: string | null;
  publisher: string | null;
  published_on: string; // YYYY-MM-DD
  period: string | null;
  summary: string;
  findings: ReportFinding[];
  figures: { value: string; label: string }[];
  chart: { title: string; unit?: string | null; points: ChartPoint[] } | null;
  method: string | null;
  links: { name: string; url: string }[];
};

// A one-line news update in one topic area. The open view of each area shows the latest three.
export type Update = {
  area: string;
  date: string; // YYYY-MM-DD the source published it
  headline: string;
  source_name: string | null;
  source_url: string | null;
  single_source: boolean;
  analysis: boolean;
};

const POST_FIELDS = "kind,date,title,summary,highlights,sections,sources";

// The site is in English for now; Myanmar ("my") and Hindi ("hi") rows can be added later.
const LANG = "en";

async function query<T>(path: string): Promise<T[]> {
  // SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY, or the names Vercel's Supabase integration sets.
  const base = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!base || !key) return [];
  try {
    const res = await fetch(`${base}/rest/v1/${path}`, {
      headers: { apikey: key },
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as T[];
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

function tidy(post: Post): Post {
  const order = AREAS.map((a) => a.key as string);
  // Map older area keys to the current five and merge sections that now share an area.
  const merged = new Map<string, Item[]>();
  for (const s of Array.isArray(post.sections) ? post.sections : []) {
    if (!s || !Array.isArray(s.items) || s.items.length === 0) continue;
    const area = normaliseArea(s.area);
    merged.set(area, [...(merged.get(area) ?? []), ...s.items]);
  }
  const sections = [...merged.entries()]
    .map(([area, items]) => ({ area, items }))
    .sort((a, b) => order.indexOf(a.area) - order.indexOf(b.area));
  const highlights = (Array.isArray(post.highlights) ? post.highlights : [])
    .filter((h) => typeof h === "string" && h.trim() !== "")
    .slice(0, 3);
  return {
    ...post,
    highlights,
    sections,
    sources: Array.isArray(post.sources) ? post.sources : [],
  };
}

export async function getLatestPost(kind: Post["kind"]): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const rows = await query<Post>(
    `posts?select=${POST_FIELDS}&kind=eq.${kind}&lang=eq.${LANG}&published=eq.true&order=date.desc&limit=1`,
  );
  return rows[0] ? tidy(rows[0]) : null;
}

export async function getPosts(kind: Post["kind"], limit = 60): Promise<Post[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  const rows = await query<Post>(
    `posts?select=${POST_FIELDS}&kind=eq.${kind}&lang=eq.${LANG}&published=eq.true&order=date.desc&limit=${limit}`,
  );
  return rows.map(tidy);
}

export async function getPost(kind: Post["kind"], date: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("posts");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const rows = await query<Post>(
    `posts?select=${POST_FIELDS}&kind=eq.${kind}&date=eq.${date}&lang=eq.${LANG}&published=eq.true&limit=1`,
  );
  return rows[0] ? tidy(rows[0]) : null;
}

export async function getCrossings(): Promise<Crossing[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("crossings");
  // Shown along the border from north to south (sort = 1 is the northernmost).
  return query<Crossing>(
    "crossings?select=slug,name,india_side,myanmar_side,kind,status,status_note,checked_on,source_name,source_url,updated_at&order=sort.asc,name.asc",
  );
}

export async function getTopicCharts(): Promise<TopicChart[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("topics");
  const rows = await query<TopicChart>(
    `topic_charts?select=area,kind,title,unit,points,value,value_label,note,source_name,source_url,updated_on&lang=eq.${LANG}`,
  );
  return rows
    .filter((r) => r && typeof r.area === "string")
    .map((r) => ({
      ...r,
      area: normaliseArea(r.area),
      points: (Array.isArray(r.points) ? r.points : []).filter(
        (p) => p && typeof p.label === "string" && Number.isFinite(p.value),
      ),
    }));
}

// The latest updates for every area, newest first; callers take three per area.
export async function getLatestUpdates(): Promise<Update[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("topics");
  const rows = await query<Update>(
    `updates?select=area,date,headline,source_name,source_url,single_source,analysis&lang=eq.${LANG}&published=eq.true&order=date.desc,created_at.desc,headline.asc&limit=100`,
  );
  return rows.map((r) => ({ ...r, area: normaliseArea(r.area) }));
}

// Every update in one topic area, newest first (the "See more" page).
export async function getAreaUpdates(area: string): Promise<Update[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("topics");
  const rows = await query<Update>(
    `updates?select=area,date,headline,source_name,source_url,single_source,analysis&area=eq.${encodeURIComponent(area)}&lang=eq.${LANG}&published=eq.true&order=date.desc,created_at.desc,headline.asc&limit=300`,
  );
  return rows;
}

// Reports, newest first.
export async function getReports(): Promise<Report[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("reports");
  const rows = await query<Report>(
    `reports?select=slug,title,subtitle,publisher,published_on,period,summary,findings,figures,chart,method,links&lang=eq.${LANG}&published=eq.true&order=published_on.desc`,
  );
  const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
  return rows.map((r) => ({
    ...r,
    findings: list<ReportFinding>(r.findings).filter((f) => f && typeof f.text === "string"),
    figures: list<{ value: string; label: string }>(r.figures).filter((f) => f && f.value && f.label),
    links: list<{ name: string; url: string }>(r.links).filter((l) => l && l.name && l.url),
    chart:
      r.chart && Array.isArray(r.chart.points)
        ? {
            ...r.chart,
            points: r.chart.points.filter((p) => p && typeof p.label === "string" && Number.isFinite(p.value)),
          }
        : null,
  }));
}
