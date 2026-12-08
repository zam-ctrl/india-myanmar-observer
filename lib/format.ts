// Dates are stored as YYYY-MM-DD and always shown in UTC so they never shift a day.
export function longDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function shortDate(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function dayMonth(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

// Only plain web links are ever rendered from the database.
export function safeUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

// Links to this site's own pages (for example a chart sourced from a report on /reports)
// open in the same tab; this returns the path, or null for any other site.
const SITE_HOSTS = new Set(["indiamyanmarobserver.org", "www.indiamyanmarobserver.org"]);

export function sitePath(url: string | null | undefined): string | null {
  const safe = safeUrl(url);
  if (!safe) return null;
  const u = new URL(safe);
  return SITE_HOSTS.has(u.hostname) ? `${u.pathname}${u.search}${u.hash}` : null;
}
