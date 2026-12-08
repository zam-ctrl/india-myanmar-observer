import { getCrossings } from "@/lib/data";
import { safeUrl, shortDate } from "@/lib/format";
import {
  normaliseStatus,
  StatusBadge,
  StatusNode,
  STATUS_KEY,
  STATUS_LABELS,
} from "./StatusBadge";

// The crossings board, drawn as a route along the border from north to south.
export async function CrossingsBoard() {
  const crossings = await getCrossings();

  return (
    <section className="card" aria-labelledby="board-h">
      <span className="eyebrow">Status board</span>
      <h2 id="board-h" className="serif board-title">
        Active Border Crossings
      </h2>
      <p className="board-intro">
        Along the border from north to south. Each status shows the date and source of its last
        check.
      </p>

      {crossings.length === 0 ? (
        <p className="empty">The crossings board will appear here once the database is connected.</p>
      ) : (
        <>
          <div className="compass" aria-hidden="true">
            North
          </div>
          <ol className="route" aria-label="Crossings from north to south">
            {crossings.map((c) => {
              const status = normaliseStatus(c.status);
              const href = safeUrl(c.source_url);
              return (
                <li key={c.slug} className="stop">
                  <StatusNode status={status} />
                  <div className="stop-text">
                    <div className="stop-name">{c.name}</div>
                    <div className="small muted">
                      {c.india_side} · {c.myanmar_side}
                      {c.kind ? ` · ${c.kind}` : ""}
                    </div>
                    <div className={`stop-status tx-${status}`}>
                      {STATUS_LABELS[status]}
                      {status !== "unknown" && c.checked_on ? (
                        <span className="muted" style={{ fontWeight: 400 }}>
                          {" "}
                          · {shortDate(c.checked_on)}
                          {c.source_name ? (
                            <>
                              {" · "}
                              {href ? (
                                <a href={href} rel="noopener noreferrer" target="_blank">
                                  {c.source_name}
                                </a>
                              ) : (
                                c.source_name
                              )}
                            </>
                          ) : null}
                        </span>
                      ) : null}
                    </div>
                    {c.status_note ? <div className="stop-note">{c.status_note}</div> : null}
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="compass compass-south" aria-hidden="true">
            South
          </div>
        </>
      )}

      <div className="status-key">
        <div className="key-title">Status key</div>
        <div className="key-badges">
          {STATUS_KEY.map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
