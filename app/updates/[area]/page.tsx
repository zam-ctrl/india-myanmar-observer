import type { Metadata } from "next";
import { Suspense } from "react";
import { AreaUpdates } from "@/components/AreaUpdates";
import { AREAS, findArea } from "@/lib/areas";

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.key }));
}

export async function generateMetadata({ params }: PageProps<"/updates/[area]">): Promise<Metadata> {
  const { area } = await params;
  const found = findArea(area);
  return { title: found ? `${found.name}: all updates` : "Updates" };
}

export default function Page({ params }: PageProps<"/updates/[area]">) {
  return (
    <Suspense fallback={<p className="muted">Loading…</p>}>
      <AreaUpdates params={params} />
    </Suspense>
  );
}
