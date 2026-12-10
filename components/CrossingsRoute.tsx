"use client";

import { useState } from "react";
import type { CrossingStatus } from "@/lib/data";
import { StatusBadge, StatusIcon, StatusNode, STATUS_KEY, STATUS_LABELS } from "./StatusBadge";

// One crossing, prepared on the server (dates formatted there, links checked).
export type RouteStop = {
  slug: string;
  name: string;
  place: string;
  status: CrossingStatus;
  checked: string | null;
  sourceName: string | null;
  sourceHref: string | null;
  note: string | null;
};

// What each status means. Shown when its key button is pressed.
const MEANINGS: Record<CrossingStatus, string> = {
  open: "crossing works on its usual terms.",
  restricted: "open with extra limits, such as border passes only or no trade.",
  serious: "disrupted by fighting or a security alert; crossing is risky or irregular.",
  closed: "no regular crossing for people or goods, whether shut or not yet opened.",
  unknown: "no recent source yet.",
};

function listNames(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

// The route along the border plus a status key that works as a filter: pressing a
// status picks out the crossings that have it and says what it means.
export function CrossingsRoute({ stops }: { stops: RouteStop[] }) {
  const [picked, setPicked] = useState<CrossingStatus | null>(null);

  const keys: CrossingStatus[] = stops.some((s) => s.status === "unknown")
    ? [...STATUS_KEY, "unknown"]
    : STATUS_KEY;
  const count = (s: CrossingStatus) => stops.filter((c) => c.status === s).length;
  const pickedNames = picked ? stops.filter((c) => c.status === picked).map((c) => c.name) : [];

  return (
    <>
      <div className="compass" aria-hidden="true">
        North
      </div>
      <ol className={picked ? "route route-picked" : "route"} aria-label="Crossings from north to south">
        {stops.map((c) => (
          <li key={c.slug} className={picked && c.status !== picked ? "stop stop-dim" : "stop"}>
            <StatusNode status={c.status} />
            <div className="stop-text">
              <div className="stop-name">{c.name}</div>
              <div className="small muted">{c.place}</div>
              {/* The status chip, the same as in the key below, beside the message. */}
              <div className="stop-status">
                <StatusBadge status={c.status} small />
                {c.note ? <p className="stop-note">{c.note}</p> : null}
              </div>
              {c.status !== "unknown" && c.checked ? (
                <div className="stop-checked small muted">
                  Checked {c.checked}
                  {c.sourceName ? (
                    <>
                      {" · "}
                      {c.sourceHref ? (
                        <a href={c.sourceHref} rel="noopener noreferrer" target="_blank">
                          {c.sourceName}
                        </a>
                      ) : (
                        c.sourceName
                      )}
                    </>
                  ) : null}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      <div className="compass compass-south" aria-hidden="true">
        South
      </div>

      <div className="status-key">
        <div className="key-title" id="key-h">
          Status key <span className="key-hint">· press one to pick out its crossings</span>
        </div>
        <div className="key-badges" role="group" aria-labelledby="key-h">
          {keys.map((s) => {
            const n = count(s);
            return (
              <button
                key={s}
                type="button"
                className={`chip key-btn st-${s}`}
                aria-pressed={picked === s}
                onClick={() => setPicked(picked === s ? null : s)}
              >
                <StatusIcon status={s} />
                {STATUS_LABELS[s]}
                <span className="key-count">
                  {n}
                  <span className="sr-only">{n === 1 ? " crossing" : " crossings"}</span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="key-desc" aria-live="polite">
          {picked ? (
            <>
              <strong>{STATUS_LABELS[picked]}:</strong> {MEANINGS[picked]}{" "}
              {pickedNames.length > 0
                ? `${listNames(pickedNames)} ${pickedNames.length === 1 ? "has" : "have"} this status.`
                : "No crossing has this status now."}
            </>
          ) : null}
        </p>
      </div>
    </>
  );
}
