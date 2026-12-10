// The five fixed topic areas. Every daily and weekly post, every update and every
// chart is organised by these keys. Each area has a soft background (bg) and a dark
// colour (fg) that passes contrast on the cream cards, and always appears with its
// icon and name, never colour alone.
export const AREAS = [
  {
    key: "political",
    name: "Diplomatic Engagement",
    description: "Official contacts and diplomacy, aid and development projects",
    bg: "#ECE7F3",
    fg: "#4A3A6B",
  },
  {
    key: "security",
    name: "Military and Security",
    description: "Defence ties, armed conflict, border security",
    bg: "#F3E4E1",
    fg: "#9A3B2F",
  },
  {
    key: "economy",
    name: "Economic and Trade",
    description: "Trade, crossings, Kaladan and other connectivity, investment",
    bg: "#E4EFE8",
    fg: "#2E6B4A",
  },
  {
    key: "illicit",
    name: "Drugs and Illicit Activities",
    description: "Drug seizures, smuggling, scam centres",
    bg: "#E3ECF5",
    fg: "#2C5A86",
  },
  {
    key: "refugees",
    name: "Refugees and IDPs",
    description: "Myanmar nationals in India: refugees, new arrivals, detention and deportation",
    bg: "#F6EBDD",
    fg: "#9A5A16",
  },
] as const;

export type Area = (typeof AREAS)[number];
export type AreaKey = Area["key"];

// Keys used before December 2026, mapped to the current areas so older posts still show.
const LEGACY: Record<string, AreaKey> = {
  "border-trade": "economy",
  connectivity: "economy",
  policy: "political",
};

export function normaliseArea(key: string): string {
  return LEGACY[key] ?? key;
}

export function findArea(key: string): Area | undefined {
  const k = normaliseArea(key);
  return AREAS.find((a) => a.key === k);
}

export function areaName(key: string): string {
  return findArea(key)?.name ?? key;
}
