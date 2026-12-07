import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, findArea } from "@/lib/areas";
import { getAreaUpdates } from "@/lib/data";
import { longDate, safeUrl } from "@/lib/format";
import { TopicIcon } from "./TopicIcon";

// All updates in one topic area, newest first: the page behind each box's "See more" link.
export async function AreaUpdates({ params }: { params: Promise<{ area: string }> }) {
  const { area: key } = await params;
  const area = findArea(key);
  if (!area || area.key !== key) notFound();
  const updates = await getAreaUpdates(area.key);

  return (
    <section aria-labelledby="area-h">
      <p className="small">
        <Link href="/">← Home</Link>
      </p>
      <h1 id="area-h" className="serif page-title area-title">
        <span className="ico" style={{ background: area.bg, color: area.fg }}>
          <TopicIcon area={area.key} size={22} />
        </span>
        {area.name}
      </h1>
      <p className="lead">
        {area.description}. All updates, newest first; each links to its original source.
      </p>

      <nav aria-label="Topic areas" className="area-tabs">
        {AREAS.map((a) => (
          <Link
            key={a.key}
            href={`/updates/${a.key}`}
            className="area-tab"
            aria-current={a.key === area.key ? "page" : undefined}
          >
            {a.name}
          </Link>
        ))}
      </nav>

      {updates.length === 0 ? (
        <p className="empty" style={{ maxWidth: 860 }}>
          No updates in this area yet.
        </p>
      ) : (
        <ol className="upd-list">
          {updates.map((u, i) => {
            const href = safeUrl(u.source_url ?? undefined);
            return (
              <li key={`${u.date}-${i}`} className="upd">
                <time dateTime={u.date} className="upd-date">
                  {longDate(u.date)}
                </time>
                <p className="upd-headline">{u.headline}</p>
                <span className="tbox-meta">
                  {href ? (
                    <a href={href} className="src" rel="noopener noreferrer" target="_blank">
                      {u.source_name || "Source"} ↗
                    </a>
                  ) : u.source_name ? (
                    <span className="muted">{u.source_name}</span>
                  ) : null}
                  {u.single_source ? <span className="tag">Single source</span> : null}
                  {u.analysis ? <span className="tag tag-analysis">Analysis</span> : null}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <p className="small muted" style={{ marginTop: 24 }}>
        For the full picture each day, read the <Link href="/daily">daily summaries</Link>.
      </p>
    </section>
  );
}
