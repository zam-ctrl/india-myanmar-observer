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

function OpenView({ area, data, onClose, onGo, peek = false, onTabHover }: {
  area: Area;
  data: AreaData;
  onClose: () => void;
  onGo: (i: number) => void;
  /** Rendered in the in-place view that opens while a card is pointed at (not the dialog). */
  peek?: boolean;
  onTabHover?: (i: number | null) => void;
}) {
  const { chart, updates } = data;
  const idx = AREAS.findIndex((a) => a.key === area.key);
  const idp = peek ? "tpeek" : "tdlg";
  return (
    <div className="tdlg-inner">
      <header className="tdlg-head">
        <span className="ico" style={{ background: area.bg, color: area.fg }}>
          <TopicIcon area={area.key} size={22} />
        </span>
        <div className="tdlg-headtext">
          <h2 id={`${idp}-title`} className="serif tdlg-title">
            {area.name}
          </h2>
          <p className="tdlg-desc">{area.description}</p>
        </div>
        <button type="button" className="tdlg-close" onClick={onClose} autoFocus={!peek}>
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
            onMouseEnter={onTabHover ? () => onTabHover(i) : undefined}
            onMouseLeave={onTabHover ? () => onTabHover(null) : undefined}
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

        <section className="tdlg-news" aria-labelledby={`${idp}-news-h`}>
          <h3 id={`${idp}-news-h`} className="tbox-sub">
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

// Timings for pointing at a card (mouse only)
const OPEN_DELAY = 200; // rest on a card this long before it grows into its full view
const LEAVE_GRACE = 120; // the view shrinks back once the pointer has been off it this long
const TAB_DELAY = 220; // rest on an area tab in the view this long to switch to that area

const canHover = () => window.matchMedia("(hover: hover)").matches;
const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The clip that makes the in-place view look exactly like the card it grows out of.
function cardClip(card: HTMLElement, view: HTMLElement): string {
  const c = card.getBoundingClientRect();
  const v = view.getBoundingClientRect();
  const t = Math.max(0, c.top - v.top);
  const r = Math.max(0, v.right - c.right);
  const b = Math.max(0, v.bottom - c.bottom);
  const l = Math.max(0, c.left - v.left);
  return `inset(${t}px ${r}px ${b}px ${l}px round 14px)`;
}
const FULL_CLIP = "inset(-80px round 18px)"; // wide enough to show the view's shadow

// The five topic areas. Each card is short: the key figure, a small chart and its source.
// With a mouse, resting on a card grows it, in place, into the full view (larger chart,
// area tabs, latest news), and moving the pointer off the view shrinks it back into the card.
// Pressing a card with a keyboard or a touch screen opens the same view as a dialog.
export function TopicExplorer({ items }: { items: AreaData[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  // ----- The dialog (keyboard and touch) -----
  function show(i: number) {
    cancelHover();
    closePeek(false, true);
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
  const close = () => dlg.current?.close();

  // ----- The in-place view (mouse) -----
  const [peek, setPeek] = useState<number | null>(null);
  const peekEl = useRef<HTMLDivElement>(null);
  const peekOpen = useRef(false);
  const origin = useRef(0); // the card the view grew out of, and shrinks back into
  const anim = useRef<Animation | null>(null);
  const point = useRef<{ x: number; y: number } | null>(null);
  const quiet = useRef<number | null>(null); // a card that should not reopen until left
  const hoverTimer = useRef<number | null>(null);
  const leaveTimer = useRef<number | null>(null);
  const tabTimer = useRef<number | null>(null);

  function clear(t: { current: number | null }) {
    if (t.current !== null) {
      window.clearTimeout(t.current);
      t.current = null;
    }
  }
  function cancelHover() {
    clear(hoverTimer);
  }

  function openPeek(i: number) {
    clear(hoverTimer);
    clear(leaveTimer);
    clear(tabTimer);
    const card = cards.current[i];
    if (!card) return;
    const growing = !peekOpen.current;
    peekOpen.current = true;
    origin.current = i;
    flushSync(() => setPeek(i));
    const el = peekEl.current;
    if (!el) return;
    if (!growing) return;
    anim.current?.cancel();
    el.style.pointerEvents = "";
    // Line the view up with the card's row, a little taller than the card, so the pointer
    // (which is on the card) is inside it.
    el.style.top = `${Math.max(0, card.offsetTop - 6)}px`;
    el.style.minHeight = `${card.offsetHeight + 12}px`;
    if (lessMotion()) return;
    anim.current = el.animate(
      [
        { clipPath: cardClip(card, el), opacity: 0.6 },
        { clipPath: FULL_CLIP, opacity: 1 },
      ],
      { duration: 240, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }

  function closePeek(quietUnder: boolean, instant = false) {
    clear(leaveTimer);
    clear(tabTimer);
    if (!peekOpen.current) return;
    peekOpen.current = false;
    if (quietUnder && point.current) {
      // Closed with × or Esc while the pointer is over a card: keep that card from
      // growing again until the pointer has left it.
      const p = point.current;
      const under = cards.current.findIndex((c) => {
        const r = c?.getBoundingClientRect();
        return !!r && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom;
      });
      quiet.current = under >= 0 ? under : null;
    }
    const el = peekEl.current;
    const card = cards.current[origin.current];
    anim.current?.cancel();
    if (el) el.style.pointerEvents = "none"; // while it shrinks away, let the cards under it react
    if (instant || !el || !card || lessMotion()) {
      setPeek(null);
      return;
    }
    const a = el.animate(
      [
        { clipPath: FULL_CLIP, opacity: 1 },
        { clipPath: cardClip(card, el), opacity: 0 },
      ],
      { duration: 170, easing: "cubic-bezier(0.4, 0, 0.7, 1)", fill: "forwards" },
    );
    anim.current = a;
    const done = () => {
      if (!peekOpen.current) setPeek(null);
    };
    a.onfinish = done;
    window.setTimeout(done, 240); // in case the browser is slow to run the animation
  }

  function switchPeek(i: number) {
    clear(tabTimer);
    setPeek(i);
  }
  function tabHover(i: number | null) {
    clear(tabTimer);
    if (i !== null) tabTimer.current = window.setTimeout(() => switchPeek(i), TAB_DELAY);
  }

  function hoverIn(i: number) {
    if (!canHover() || quiet.current === i) return;
    clear(hoverTimer);
    hoverTimer.current = window.setTimeout(() => openPeek(i), OPEN_DELAY);
  }
  function hoverOut(i: number) {
    clear(hoverTimer);
    if (quiet.current === i) quiet.current = null;
  }

  // While the in-place view is open: Esc or a press outside it closes it, and so does a
  // change of window size (its position would be out of date).
  const peekShown = peek !== null;
  useEffect(() => {
    if (!peekShown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePeek(true);
    };
    const onDown = (e: PointerEvent) => {
      if (peekEl.current && !peekEl.current.contains(e.target as Node)) closePeek(false);
    };
    const onResize = () => closePeek(false, true);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
    };
    // closePeek only touches refs and state setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peekShown]);
  useEffect(() => {
    // Follow the pointer page-wide. While the in-place view is open, the view shrinks back
    // once the pointer is off it (judged by position, which also works when the view grew
    // under a pointer that had not moved yet). The position also tells which card is under
    // the pointer after a close.
    const onMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      point.current = { x, y };
      const el = peekEl.current;
      if (!el || !peekOpen.current) return;
      const r = el.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        clear(leaveTimer);
      } else if (leaveTimer.current === null) {
        clear(tabTimer);
        leaveTimer.current = window.setTimeout(() => closePeek(false), LEAVE_GRACE);
      }
    };
    const onPress = (e: PointerEvent) => {
      point.current = { x: e.clientX, y: e.clientY };
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onPress, { capture: true, passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onPress, { capture: true });
      [hoverTimer, leaveTimer, tabTimer].forEach(clear);
    };
    // closePeek only touches refs and state setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After the dialog closes, the card under the pointer stays quiet until the pointer leaves.
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const openedBy = useRef<number | null>(null);
  function closed() {
    setOpen(null);
    clear(hoverTimer);
    const p = lastPoint.current;
    const fallback = openedBy.current;
    lastPoint.current = null;
    openedBy.current = null;
    const el = p ? document.elementFromPoint(p.x, p.y)?.closest<HTMLElement>(".tbox") : null;
    const idx = el ? cards.current.indexOf(el) : -1;
    quiet.current = idx >= 0 ? idx : p ? null : fallback;
  }

  const area = open === null ? null : AREAS[open];
  const data = area ? items.find((d) => d.key === area.key) : undefined;
  const peekArea = peek === null ? null : AREAS[peek];
  const peekData = peekArea ? items.find((d) => d.key === peekArea.key) : undefined;

  return (
    <>
      <div className="tstage">
        <div className="tboxes">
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
                onMouseEnter={() => hoverIn(i)}
                onMouseLeave={() => hoverOut(i)}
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
                      onClick={(e) => {
                        // A mouse click grows the card in place at once; a key press or a
                        // tap opens the dialog.
                        if (e.detail > 0 && canHover()) openPeek(i);
                        else show(i);
                      }}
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
              </article>
            );
          })}
        </div>

        {peekArea && peekData ? (
          <div
            ref={peekEl}
            className="tpeek"
            role="region"
            aria-labelledby="tpeek-title"
          >
            <OpenView
              peek
              area={peekArea}
              data={peekData}
              onClose={() => closePeek(true)}
              onGo={switchPeek}
              onTabHover={tabHover}
            />
          </div>
        ) : null}
      </div>

      <dialog
        ref={dlg}
        className="tdlg"
        aria-labelledby="tdlg-title"
        onClose={closed}
        onPointerMove={(e) => {
          lastPoint.current = { x: e.clientX, y: e.clientY };
        }}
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
