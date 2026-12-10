import type { CrossingStatus } from "@/lib/data";

// Colour is never the only signal: every status has an icon and a word.
export const STATUS_LABELS: Record<CrossingStatus, string> = {
  open: "Open",
  restricted: "Restricted",
  serious: "Serious",
  closed: "Closed",
  unknown: "To be checked",
};

export function normaliseStatus(status: string): CrossingStatus {
  return status in STATUS_LABELS ? (status as CrossingStatus) : "unknown";
}

export function StatusIcon({ status, size = 14 }: { status: CrossingStatus; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "aria-hidden": true,
  } as const;
  switch (status) {
    case "open":
      return (
        <svg {...common} strokeWidth={2.6}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      );
    case "restricted":
      return (
        <svg {...common} strokeWidth={2.2}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
        </svg>
      );
    case "serious":
      return (
        <svg {...common} strokeWidth={2.2}>
          <path d="M12 3.5L22 20H2z" />
          <path d="M12 10v4.5M12 17.2v.3" />
        </svg>
      );
    case "closed":
      return (
        <svg {...common} strokeWidth={2.6}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
    default:
      return (
        <svg {...common} strokeWidth={2.2}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
  }
}

export function StatusBadge({ status, small = false }: { status: CrossingStatus; small?: boolean }) {
  const s = normaliseStatus(status);
  return (
    <span className={`chip st-${s}${small ? " chip-sm" : ""}`}>
      <StatusIcon status={s} size={small ? 12 : 14} />
      {STATUS_LABELS[s]}
    </span>
  );
}

// The round marker on the border route.
export function StatusNode({ status }: { status: CrossingStatus }) {
  const s = normaliseStatus(status);
  return (
    <span className={`node st-${s}`}>
      <StatusIcon status={s} size={16} />
    </span>
  );
}

export const STATUS_KEY: CrossingStatus[] = ["open", "restricted", "serious", "closed"];
