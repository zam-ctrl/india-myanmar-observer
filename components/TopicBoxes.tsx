import Link from "next/link";
import { AREAS } from "@/lib/areas";
import { getLatestUpdates, getTopicCharts, type Update } from "@/lib/data";
import { dayMonth, safeUrl } from "@/lib/format";
import { MiniChart } from "./MiniChart";
import { TopicIcon } from "./TopicIcon";

// Kept short on the home page; "See more" lists every update in the area.
const PER_AREA = 1;

function UpdateItem({ u }: { u: Update }) {
  const href = safeUrl(u.source_url ?? undefined);
  return (
    <li className="tbox-update">
      <span className="tbox-meta">
        <time dateTime={u.date} className="tbox-date">
          {dayMonth(u.date)}
        </time>
        {u.source_name ? <span aria-hidden="true">·</span> : null}
        {u.source_name ? <span className="tbox-outlet">{u.source_name}</span> : null}
        {u.single_source ? <span className="tag">Single source</span> : null}
        {u.analysis ? <span className="tag tag-analysis">Analysis</span> : null}
      </span>
      {href ? (
        <a href={href} className="tbox-headline" rel="noopener noreferrer" target="_blank" title={u.headline}>
          {u.headline}
          <span className="sr-only"> (opens the original report)</span>
        </a>
      ) : (
        <span className="tbox-headline">{u.headline}</span>
      )}
    </li>
  );
}

// The five topic areas side by side: a headline figure, a small chart and the latest update, with "See more" for the rest.
export async function TopicBoxes() {
  const [charts, updates] = await Promise.all([getTopicCharts(), getLatestUpdates()]);

  return (
    <section aria-labelledby="areas-h">
      <div className="section-head">
        <h2 id="areas-h" className="serif h2">
          Five areas we follow
        </h2>
        <span className="muted" style={{ fontSize: 14 }}>
          A key figure and the latest news in each area
        </span>
      </div>
      <div className="tboxes">
        {AREAS.map((area) => {
          const chart = charts.find((c) => c.area === area.key);
          const latest = updates.filter((u) => u.area === area.key).slice(0, PER_AREA);
          const href = safeUrl(chart?.source_url ?? undefined);
          return (
            <article key={area.key} className="card tbox" aria-labelledby={`box-${area.key}`}>
              <header className="tbox-head">
                <span className="ico" style={{ background: area.bg, color: area.fg }}>
                  <TopicIcon area={area.key} size={20} />
                </span>
                <h3 id={`box-${area.key}`} className="tbox-name">
                  {area.name}
                </h3>
              </header>

              {chart ? (
                <>
                  <div className="tbox-stat">
                    <span className="tbox-value">{chart.value}</span>
                    <span className="tbox-vlabel">{chart.value_label}</span>
                  </div>
                  <MiniChart chart={chart} color={area.fg} />
                  <p className="tbox-src">
                    {chart.source_name ? (
                      <>
                        Source:{" "}
                        {href ? (
                          <a href={href} rel="noopener noreferrer" target="_blank">
                            {chart.source_name}
                          </a>
                        ) : (
                          chart.source_name
                        )}
                      </>
                    ) : null}
                  </p>
                </>
              ) : (
                <p className="tbox-empty">The chart for this area will appear here.</p>
              )}

              <div className="tbox-latest">
                <h4 className="tbox-sub">Latest</h4>
                {latest.length > 0 ? (
                  <>
                    <ol className="tbox-updates">
                      {latest.map((u, i) => (
                        <UpdateItem key={`${u.date}-${i}`} u={u} />
                      ))}
                    </ol>
                    <Link href={`/updates/${area.key}`} className="tbox-more">
                      See more<span className="sr-only"> {area.name} updates</span>{" "}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </>
                ) : (
                  <p className="tbox-none">No updates yet.</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
