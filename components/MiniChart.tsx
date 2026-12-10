import type { TopicChart } from "@/lib/data";

// Small single-series charts for the topic boxes, drawn in HTML so text stays crisp at any width.
// One colour per chart (the topic's), so there is no legend: the caption names what is plotted.
// Only the first and latest values are labelled; hovering a column shows its value, and a
// visually hidden table gives every value to screen readers.

function fmt(n: number): string {
  return n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
}

// Column labels in a small box: 10,000 and above are shortened (87,800 → 87.8K) so they fit
// over narrow columns. The tooltip and the hidden table keep the full number.
const compact = new Intl.NumberFormat("en-GB", { notation: "compact", maximumFractionDigits: 1 });
function short(n: number): string {
  return Math.abs(n) >= 10000 ? compact.format(n) : fmt(n);
}

function DataTable({ chart }: { chart: TopicChart }) {
  // A table will not shrink to the 1px of .sr-only, so the wrapper is what gets hidden and clipped.
  return (
    <div className="sr-only">
      <table>
        <caption>{chart.title}</caption>
        <thead>
          <tr>
            <th scope="col">{chart.kind === "bars" ? "Place" : "Period"}</th>
            <th scope="col">{chart.unit ? `Value (${chart.unit})` : "Value"}</th>
          </tr>
        </thead>
        <tbody>
          {chart.points.map((p) => (
            <tr key={p.label}>
              <th scope="row">{p.label}</th>
              <td>
                {fmt(p.value)}
                {p.note ? ` (${p.note})` : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MiniChart({ chart, color }: { chart: TopicChart; color: string }) {
  const points = chart.points;
  if (points.length === 0) return null;
  const max = Math.max(...points.map((p) => p.value), 0) || 1;
  const unit = chart.unit ? ` ${chart.unit}` : "";

  if (chart.kind === "bars") {
    return (
      <figure className="mchart">
        <figcaption className="mchart-cap">{chart.title}</figcaption>
        <div className="mbars" aria-hidden="true">
          {points.map((p) => (
            <div key={p.label} className="mbar" title={`${p.label}: ${fmt(p.value)}${unit}`}>
              <span className="mbar-label">{p.label}</span>
              <span className="mbar-track">
                <span
                  className="mbar-fill"
                  style={{ width: `${Math.max(2, (p.value / max) * 100)}%`, background: color }}
                />
                <span className="mbar-val">{fmt(p.value)}</span>
              </span>
            </div>
          ))}
        </div>
        <DataTable chart={chart} />
      </figure>
    );
  }

  const last = points.length - 1;
  return (
    <figure className="mchart">
      <figcaption className="mchart-cap">{chart.title}</figcaption>
      <div className="mcols" aria-hidden="true">
        {points.map((p, i) => (
          <div
            key={p.label}
            className={`mcol${i === 0 || i === last ? " mcol-labelled" : ""}`}
            title={`${p.label}: ${fmt(p.value)}${unit}${p.note ? ` (${p.note})` : ""}`}
          >
            <span className="mcol-val">{short(p.value)}</span>
            <span
              className="mcol-bar"
              style={{ height: `${Math.max(3, (p.value / max) * 100)}%`, background: color }}
            />
          </div>
        ))}
      </div>
      <div className="maxis" aria-hidden="true">
        <span>{points[0].label}</span>
        {last > 0 ? <span>{points[last].label}</span> : null}
      </div>
      <DataTable chart={chart} />
    </figure>
  );
}
