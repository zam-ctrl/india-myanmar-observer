import { getCrossings } from "@/lib/data";
import { safeUrl, shortDate } from "@/lib/format";
import { CrossingsRoute, type RouteStop } from "./CrossingsRoute";
import { normaliseStatus, StatusBadge, STATUS_KEY } from "./StatusBadge";

// The crossings board, drawn as a route along the border from north to south. The route
// and its status key are interactive (CrossingsRoute); the data is prepared here.
export async function CrossingsBoard() {
  const crossings = await getCrossings();
  const stops: RouteStop[] = crossings.map((c) => ({
    slug: c.slug,
    name: c.name,
    place: `${c.india_side} · ${c.myanmar_side}${c.kind ? ` · ${c.kind}` : ""}`,
    status: normaliseStatus(c.status),
    checked: c.checked_on ? shortDate(c.checked_on) : null,
    sourceName: c.source_name,
    sourceHref: safeUrl(c.source_url),
    note: c.status_note,
  }));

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

      {stops.length === 0 ? (
        <>
          <p className="empty">The crossings board will appear here once the database is connected.</p>
          <div className="status-key">
            <div className="key-title">Status key</div>
            <div className="key-badges">
              {STATUS_KEY.map((s) => (
                <StatusBadge key={s} status={s} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <CrossingsRoute stops={stops} />
      )}
    </section>
  );
}
