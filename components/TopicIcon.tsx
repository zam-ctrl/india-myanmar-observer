import { findArea, normaliseArea } from "@/lib/areas";

function Paths({ area }: { area: string }) {
  switch (normaliseArea(area)) {
    case "political":
      return (
        <>
          <path d="M3 21h18M4 10h16M12 3l8 5H4z" />
          <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
        </>
      );
    case "security":
      return <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />;
    case "economy":
      return (
        <>
          <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
          <path d="M3 8l9 5 9-5M12 13v8" />
        </>
      );
    case "illicit":
      return (
        <>
          <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-40 12 12)" />
          <path d="M9.7 9.3l4.6 5.4" />
        </>
      );
    case "refugees":
      return (
        <>
          <path d="M3 20L12 4l9 16z" />
          <path d="M9.5 20L12 15l2.5 5" />
        </>
      );
    default:
      return <circle cx="12" cy="12" r="8" />;
  }
}

export function TopicIcon({ area, size = 16 }: { area: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 18 ? 1.8 : 2}
      aria-hidden="true"
    >
      <Paths area={area} />
    </svg>
  );
}

// Icon + name on the area's soft colour.
export function TopicChip({ area }: { area: string }) {
  const a = findArea(area);
  return (
    <span className="chip" style={{ background: a?.bg ?? "#EFEBE2", color: a?.fg ?? "#4E535B" }}>
      <TopicIcon area={area} />
      {a?.name ?? area}
    </span>
  );
}
