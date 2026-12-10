"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AREAS, type Area } from "@/lib/areas";
import type { TopicChart, Update } from "@/lib/data";
import { dayMonth, safeUrl } from "@/lib/format";
import { MiniChart } from "./MiniChart";
import { SourceLink } from "./SourceLink";
import { TopicIcon } from "./TopicIcon";

export type AreaData = { key: string; chart: TopicChart | null; updates: Update[] };

function fmt(n: number): string {
  return n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
}

// The larger chart in the open view. Every column (or bar) is a button: pointing at it,
// tabbing to it or tapping it shows its value in the readout above the chart.
function BigChart({ chart, color }: { chart: TopicChart; color: string }) {
  const points = chart.points;
  const [sel, setSel] = useState(points.length - 1);
  if (points.length === 0) return null;
  const cur = points[Math.min(sel, points.length - 1)];
  const max = Math.max(...points.map((p) => p.value), 0) || 1;
  const unit = chart.unit ? ` ${chart.unit}` : "";
  const pick = (i: number) => () => setSel(i);

  return (
    <figure className="bchart">
      <figcaption className="bchart-cap">{chart.title}</figcaption>
      <p className="bchart-read" aria-live="polite">
        <strong>{cur.label}</strong>: {fmt(cur.value)}
        {unit}
        {cur.note ? <span className="muted"> ({cur.note})</span> : null}
      </p>
      {chart.kind === "bars" ? (
        <div className="bbars" role="group" aria-label={chart.title}>
          {points.map((p, i) => (
            <button
              key={p.label}
              type="button"
              className="bbar"
              aria-pressed={i === sel}
              onClick={pick(i)}
              onFocus={pick(i)}
              onMouseEnter={pick(i)}
            >
              <span className="bbar-label">{p.label}</span>
              <span className="bbar-track">
                <span
                  className="bbar-fill"
                  style={{ width: `${Math.max(2, (p.value / max) * 100)}%`, background: color }}
                />
                <span className="bbar-val">{fmt(p.value)}</span>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="bcols" role="group" aria-label={chart.title}>
          {points.map((p, i) => (
            <button
              key={p.label}
              type="button"
              className="bcol"
              aria-pressed={i === sel}
              aria-label={`${p.label}: ${fmt(p.value)}${unit}`}
              onClick={pick(i)}
              onFocus={pick(i)}
              onMouseEnter={pick(i)}
            >
              <span className="bcol-plot">
                <span className="bcol-val">{fmt(p.value)}</span>
                <span
                  className="bcol-bar"
                  style={{ height: `${Math.max(3, (p.value / max) * 128)}px`, background: color }}
                />
              </span>
              <span className="bcol-label">{p.label}</span>
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}

function ChartSource({ chart, withNote }: { chart: TopicChart; withNote: boolean }) {
  if (!chart.source_name && !(withNote && chart.note)) return null;
  return (
    <p className="tbox-src">
      {withNote && chart.note ? <>{chart.note} </> : null}
      {chart.source_name ? (
        <>
          Source: <SourceLink name={chart.source_name} url={chart.source_url} />
        </>
      ) : null}
    </p>
  );
}

function OpenView({ area, data, onClose, onGo }: {
  area: Area;
  data: AreaData;
  onClose: () => void;
  onGo: (i: number) => void;
}) {
  const { chart, updates } = data;
  const idx = AREAS.findIndex((a) => a.key === area.key);
  return (
    <div className="tdlg-inner">
      <header className="tdlg-head">
        <span className="ico" style={{ background: area.bg, color: area.fg }}>
          <TopicIcon area={area.key} size={22} />
        </span>
        <div className="tdlg-headtext">
          <h2 id="tdlg-title" className="serif tdlg-title">
            {area.name}
          </h2>
          <p className="tdlg-desc">{area.description}</p>
        </div>
        <button type="button" className="tdlg-close" onClick={onClose} autoFocus>
          <span aria-hidden="true">×</span>
          <span className="sr-only">Close</span>
        </button>
      </header>

      <nav className="tdlg-tabs" aria-label="Other areas">
        {AREAS.map((a, i) => (
          <button
            key={a.key}
            type="button"
            className="area-tab"
            aria-pressed={i === idx}
            onClick={() => onGo(i)}
          >
            {a.name}
          </button>
        ))}
      </nav>

      <div className="tdlg-grid">
        <section className="tdlg-chart" aria-label="Key figure and chart">
          {chart ? (
            <>
              <div className="tbox-stat">
                <span className="tbox-value tdlg-value">{chart.value}</span>
                <span className="tbox-vlabel">{chart.value_label}</span>
              </div>
              <BigChart key={area.key} chart={chart} color={area.fg} />
              <ChartSource chart={chart} withNote />
            </>
          ) : (
            <p className="tbox-empty">The chart for this area will appear here.</p>
          )}
        </section>

        <section className="tdlg-news" aria-labelledby="tdlg-news-h">
          <h3 id="tdlg-news-h" className="tbox-sub">
            Latest news
          </h3>
          {updates.length > 0 ? (
            <ol className="tdlg-list">
              {updates.map((u, i) => {
                const href = safeUrl(u.source_url ?? undefined);
                return (
                  <li key={`${u.date}-${i}`} className="tdlg-item">
                    <span className="tbox-meta">
                      <time dateTime={u.date} className="tbox-date">
                        {dayMonth(u.date)}
                      </time>
                      {u.source_name ? <span aria-hidden="true">·</span> : null}
                      {u.source_name ? <span className="tbox-outlet">{u.source_name}</span> : null}
                      {u.analysis ? <span className="tag tag-analysis">Analysis</span> : null}
                    </span>
                    {href ? (
                      <a href={href} className="tdlg-headline" rel="noopener noreferrer" target="_blank">
                        {u.headline}
                        <span className="sr-only"> (opens the original report)</span>
                      </a>
                    ) : (
                      <span className="tdlg-headline">{u.headline}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="tbox-src">No updates in this area yet.</p>
          )}
          <Link href={`/updates/${area.key}`} className="btn btn-primary tdlg-more">
            See more for latest<span className="sr-only"> {area.name} news</span>
            <span aria-hidden="true">&nbsp;→</span>
          </Link>
        </section>
      </div>
    </div>
  );
}

// The five topic areas. Each card is short: the key figure, a small chart and its source.
// Pressing a card enlarges it into an open view with a larger chart to explore, the latest
// news and a link to every update in that area.
export function TopicExplorer({ items }: { items: AreaData[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  function show(i: number) {
    const d = dlg.current;
    if (!d) return;
    // Render the chosen area first, so the dialog has its real size when it opens.
    flushSync(() => setOpen(i));
    if (!d.open) d.showModal();
    // On phones the area tabs scroll sideways: bring the current one into view.
    const nav = d.querySelector<HTMLElement>(".tdlg-tabs");
    const tab = nav?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (nav && tab && nav.scrollWidth > nav.clientWidth) {
      // Layout offsets, not on-screen positions: the dialog is still scaled down as it opens.
      nav.scrollLeft = Math.max(0, tab.offsetLeft - 18);
    }
    // Grow out of the card that was pressed.
    const c = cards.current[i]?.getBoundingClientRect();
    const r = d.getBoundingClientRect();
    if (c && r.width > 0) {
      d.style.transformOrigin = `${c.left + c.width / 2 - r.left}px ${c.top + c.height / 2 - r.top}px`;
    }
  }

  // Place a card's pop-up centred on the card, but kept inside the row of boxes, and make it
  // grow out of the card's centre.
  function place(i: number) {
    const card = cards.current[i];
    const pop = card?.querySelector<HTMLElement>(".tbox-pop");
    const row = grid.current;
    if (!card || !pop || !row) return;
    const c = card.getBoundingClientRect();
    const g = row.getBoundingClientRect();
    const w = pop.offsetWidth;
    const left = Math.min(Math.max(c.left + c.width / 2 - w / 2, g.left), Math.max(g.left, g.right - w));
    pop.style.left = `${Math.round(left - c.left)}px`;
    pop.style.right = "auto";
    pop.style.setProperty("--pop-ox", `${Math.round(c.left + c.width / 2 - left)}px`);
  }

  // A placement is only right for the current width: on resize, put every pop-up back to
  // its unplaced position (extending left), which never widens the page.
  useEffect(() => {
    const reset = () => {
      for (const card of cards.current) {
        const pop = card?.querySelector<HTMLElement>(".tbox-pop");
        if (pop) {
          pop.style.left = "";
          pop.style.right = "";
        }
      }
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, []);

  const close = () => dlg.current?.close();
  const area = open === null ? null : AREAS[open];
  const data = area ? items.find((d) => d.key === area.key) : undefined;

  return (
    <>
      <div className="tboxes" ref={grid}>
        {AREAS.map((a, i) => {
          const d = items.find((x) => x.key === a.key);
          const chart = d?.chart ?? null;
          return (
            <article
              key={a.key}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="card tbox"
              aria-labelledby={`box-${a.key}`}
              onMouseEnter={() => place(i)}
            >
              <header className="tbox-head">
                <span className="ico" style={{ background: a.bg, color: a.fg }}>
                  <TopicIcon area={a.key} size={20} />
                </span>
                <h3 id={`box-${a.key}`} className="tbox-name">
                  <button
                    type="button"
                    className="tbox-open"
                    aria-haspopup="dialog"
                    onClick={() => show(i)}
                  >
                    {a.name}
                    <span className="sr-only">: open the chart and latest news</span>
                  </button>
                </h3>
                <svg className="tbox-expand" width="16" height="16" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </header>

              {chart ? (
                <>
                  <div className="tbox-stat">
                    <span className="tbox-value">{chart.value}</span>
                    <span className="tbox-vlabel">{chart.value_label}</span>
                  </div>
                  <MiniChart chart={chart} color={a.fg} />
                  <ChartSource chart={chart} withNote={false} />
                </>
              ) : (
                <p className="tbox-empty">The chart for this area will appear here.</p>
              )}

              <Link href={`/updates/${a.key}`} className="tbox-more">
                See more for latest<span className="sr-only"> {a.name} news</span>{" "}
                <span aria-hidden="true">→</span>
              </Link>

              {/* Pointer only: while the card is pointed at, a near-square card pops up over it
                  with the figure and chart beside the latest news. Keyboard and screen-reader
                  users get the same content from the open view, so this copy is hidden from
                  them and its links are left out of the tab order. Pressing it opens the area. */}
              {d && d.updates.length > 0 ? (
                <div
                  className="tbox-pop"
                  aria-hidden="true"
                  style={{ "--pop-accent": a.fg } as React.CSSProperties}
                  onClick={(e) => {
                    if (!(e.target as HTMLElement).closest("a")) show(i);
                  }}
                >
                  <div className="tbox-head">
                    <span className="ico" style={{ background: a.bg, color: a.fg }}>
                      <TopicIcon area={a.key} size={20} />
                    </span>
                    <span className="tbox-name">{a.name}</span>
                    <svg className="tbox-expand" width="16" height="16" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </div>
                  <div className="tpop-grid">
                    <div className="tpop-fig">
                      {chart ? (
                        <>
                          <div className="tbox-stat">
                            <span className="tbox-value">{chart.value}</span>
                            <span className="tbox-vlabel">{chart.value_label}</span>
                          </div>
                          <MiniChart chart={chart} color={a.fg} />
                          {chart.source_name ? (
                            <p className="tbox-src">
                              Source:{" "}
                              {safeUrl(chart.source_url ?? undefined) ? (
                                <a href={safeUrl(chart.source_url ?? undefined)!} tabIndex={-1}
                                  rel="noopener noreferrer" target="_blank">
                                  {chart.source_name}
                                </a>
                              ) : (
                                chart.source_name
                              )}
                            </p>
                          ) : null}
                        </>
                      ) : null}
                    </div>
                    <div className="tpop-news">
                      <p className="tbox-sub">Latest news</p>
                      <ol className="tbox-news">
                        {d.updates.map((u, j) => {
                          const href = safeUrl(u.source_url ?? undefined);
                          return (
                            <li key={`${u.date}-${j}`}>
                              <span className="tbox-meta">
                                <time dateTime={u.date} className="tbox-date">
                                  {dayMonth(u.date)}
                                </time>
                                {u.source_name ? <span>·</span> : null}
                                {u.source_name ? <span className="tbox-outlet">{u.source_name}</span> : null}
                              </span>
                              {href ? (
                                <a href={href} className="tbox-headline" tabIndex={-1}
                                  rel="noopener noreferrer" target="_blank">
                                  {u.headline}
                                </a>
                              ) : (
                                <span className="tbox-headline">{u.headline}</span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </div>
                  <div className="tpop-foot">
                    <Link href={`/updates/${a.key}`} className="tbox-more" tabIndex={-1}>
                      See more for latest →
                    </Link>
                    <span className="tpop-hint">Click for the full view</span>
                  </div>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <dialog
        ref={dlg}
        className="tdlg"
        aria-labelledby="tdlg-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          // A click on the dimmed backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) close();
        }}
      >
        {area && data ? <OpenView area={area} data={data} onClose={close} onGo={show} /> : null}
      </dialog>
    </>
  );
}
