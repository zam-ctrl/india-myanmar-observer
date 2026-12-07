import Link from "next/link";
import { getLatestPost } from "@/lib/data";
import { longDate, shortDate } from "@/lib/format";
import { Glance, PostSections } from "@/components/PostBody";
import { CrossingsBoard } from "@/components/CrossingsBoard";
import { TopicBoxes } from "@/components/TopicBoxes";
import { BandContours } from "@/components/Contours";

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export default async function Home() {
  const [daily, weekly] = await Promise.all([getLatestPost("daily"), getLatestPost("weekly")]);

  return (
    <>
      <h1 className="sr-only">India Myanmar Observer: the latest across the India–Myanmar border</h1>
      <TopicBoxes />

      <div className="row">
        <section className="card daily" aria-labelledby="daily-h">
          <div className="meta">
            <span className="eyebrow">Daily summary</span>
            {daily ? (
              <>
                <span className="dot" aria-hidden="true" />
                <span className="small muted">
                  {longDate(daily.date)} · {plural(daily.sections.length, "topic area", "topic areas")}
                  {daily.sources.length > 0
                    ? ` · ${plural(daily.sources.length, "source", "sources")}`
                    : ""}
                </span>
              </>
            ) : null}
          </div>
          {daily ? (
            <>
              <h2 id="daily-h" className="serif daily-title">
                {daily.title}
              </h2>
              {daily.summary ? (
                <p className="lead" style={{ marginBottom: 0 }}>
                  {daily.summary}
                </p>
              ) : null}
              <Glance post={daily} />
              <PostSections post={daily} />
            </>
          ) : (
            <>
              <h2 id="daily-h" className="serif daily-title">
                India–Myanmar news, every day
              </h2>
              <p className="lead" style={{ marginBottom: 0 }}>
                A short, neutral summary of the day across the border, with a link to every
                original report.
              </p>
              <p className="empty">The first daily summary will appear here.</p>
            </>
          )}
          <div className="btn-row">
            <Link href="/daily" className="btn btn-primary">
              Read all daily summaries
            </Link>
            {daily ? (
              <Link href={`/daily/${daily.date}`} className="btn">
                This day&apos;s page and sources
              </Link>
            ) : null}
          </div>
        </section>

        <aside className="aside">
          <CrossingsBoard />
          <section className="card" aria-labelledby="fb-h" style={{ padding: "24px 28px" }}>
            <h2 id="fb-h" style={{ fontSize: 17, margin: "0 0 6px" }}>
              Suggest or correct
            </h2>
            <p style={{ margin: "0 0 14px", fontSize: 15, lineHeight: 1.55, color: "var(--soft)" }}>
              Spotted an error or a missing story? A person reads every message.
            </p>
            <Link href="/feedback" className="btn">
              Send feedback
            </Link>
          </section>
        </aside>
      </div>

      <section className="band" aria-labelledby="weekly-h">
        <BandContours />
        <div className="band-text">
          <span className="band-eyebrow">
            Weekly issue{weekly ? ` · week of ${shortDate(weekly.date)}` : ""}
          </span>
          <h2 id="weekly-h" className="serif band-title">
            {weekly ? weekly.title : "The week across the border"}
          </h2>
          <p className="band-lead">
            {weekly
              ? weekly.summary ?? ""
              : "A weekly round-up of all five topic areas will appear here."}
          </p>
        </div>
        {weekly ? (
          <Link href={`/weekly/${weekly.date}`} className="band-btn">
            Read the weekly issue
          </Link>
        ) : null}
      </section>
    </>
  );
}
