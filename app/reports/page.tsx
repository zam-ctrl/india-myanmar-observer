import type { Metadata } from "next";
import { AREAS } from "@/lib/areas";
import { getReports, type Report, type TopicChart } from "@/lib/data";
import { longDate, safeUrl, sitePath } from "@/lib/format";
import { MiniChart } from "@/components/MiniChart";
import { TopicChip } from "@/components/TopicIcon";

export const metadata: Metadata = {
  title: "Reports",
  description: "Longer research on India–Myanmar relations, with the findings and figures behind this site's charts.",
};

function Findings({ report }: { report: Report }) {
  if (report.findings.length === 0) return null;
  const order = AREAS.map((a) => a.key as string);
  const groups = new Map<string, Report["findings"]>();
  for (const f of report.findings) {
    const k = f.area ?? "";
    groups.set(k, [...(groups.get(k) ?? []), f]);
  }
  const keys = [...groups.keys()].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  return (
    <div className="report-findings">
      <h3 className="eyebrow report-h">Key findings</h3>
      {keys.map((k) => (
        <div key={k || "general"} className="report-group">
          {k ? <TopicChip area={k} /> : null}
          <ul>
            {groups.get(k)!.map((f, i) => {
              const href = safeUrl(f.url);
              return (
                <li key={i}>
                  {f.text}{" "}
                  {href ? (
                    <a href={href} className="src" rel="noopener noreferrer" target="_blank">
                      {f.source || "Source"} ↗
                    </a>
                  ) : f.source ? (
                    <span className="muted">({f.source})</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Files on this site (/files/<name>, served from Supabase Storage): PDFs open in a new tab,
// other files download. Other links open in a new tab.
function ReportLinks({ report }: { report: Report }) {
  const links = report.links
    .map((l) => {
      const path = sitePath(l.url);
      const href = path ?? safeUrl(l.url);
      if (!href) return null;
      const file = path?.startsWith("/files/") ?? false;
      return { name: l.name, href, file, pdf: file && /\.pdf$/i.test(path!) };
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);
  if (links.length === 0) return null;
  const hasFiles = links.some((l) => l.file);
  return (
    <div className="report-links">
      <h3 className="eyebrow report-h">{hasFiles ? "Download" : "Links"}</h3>
      <div className="btn-row">
        {links.map((l, i) => {
          const cls = i === 0 ? "btn btn-primary" : "btn";
          return l.file && !l.pdf ? (
            <a key={i} href={l.href} className={cls} download>
              <DownloadIcon />
              {l.name}
            </a>
          ) : (
            <a key={i} href={l.href} className={cls} rel="noopener noreferrer" target="_blank">
              {l.file ? <DownloadIcon /> : null}
              {l.name}
              {l.pdf ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          );
        })}
      </div>
    </div>
  );
}

function ReportCard({ report }: { report: Report }) {
  const chart: TopicChart | null =
    report.chart && report.chart.points.length > 0
      ? {
          area: "",
          kind: "columns",
          title: report.chart.title,
          unit: report.chart.unit ?? null,
          points: report.chart.points,
          value: "",
          value_label: "",
          note: null,
          source_name: null,
          source_url: null,
          updated_on: null,
        }
      : null;

  return (
    <article id={report.slug} className="card report" aria-labelledby={`${report.slug}-h`}>
      <div className="meta">
        <span className="eyebrow">Report</span>
        <span className="dot" aria-hidden="true" />
        <span className="small muted">
          <time dateTime={report.published_on}>{longDate(report.published_on)}</time>
          {report.publisher ? ` · ${report.publisher}` : ""}
          {report.period ? ` · covers ${report.period}` : ""}
        </span>
      </div>
      <h2 id={`${report.slug}-h`} className="serif report-title">
        {report.title}
      </h2>
      {report.subtitle ? <p className="report-sub">{report.subtitle}</p> : null}
      <p className="lead report-summary">{report.summary}</p>

      {report.figures.length > 0 || chart ? (
        <div className="report-data">
          {report.figures.length > 0 ? (
            <ul className="report-figs">
              {report.figures.map((f, i) => (
                <li key={i} className={i === 0 ? "report-fig report-fig-main" : "report-fig"}>
                  <span className="report-fig-val">{f.value}</span>
                  <span className="report-fig-label">{f.label}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {chart ? (
            <div className="report-chart">
              <MiniChart chart={chart} color="var(--accent)" />
            </div>
          ) : null}
        </div>
      ) : null}

      <Findings report={report} />

      {report.method ? (
        <p className="report-method">
          <strong>How records are counted.</strong> {report.method}
        </p>
      ) : null}

      <ReportLinks report={report} />
    </article>
  );
}

export default async function Reports() {
  const reports = await getReports();
  return (
    <section aria-labelledby="reports-h">
      <h1 id="reports-h" className="serif page-title">
        Reports
      </h1>
      <p className="lead">
        Longer research on India–Myanmar relations, newest first. Each finding links to an open
        source.
      </p>
      {reports.length === 0 ? (
        <p className="empty" style={{ maxWidth: 860 }}>
          Reports will be listed here.
        </p>
      ) : (
        <div className="reports">
          {reports.map((r) => (
            <ReportCard key={r.slug} report={r} />
          ))}
        </div>
      )}
    </section>
  );
}
