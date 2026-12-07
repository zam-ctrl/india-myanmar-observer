import { Suspense } from "react";
import { PostPage } from "@/components/PostPages";

export default function Page({ params }: PageProps<"/daily/[date]">) {
  return (
    <Suspense fallback={<p className="muted">Loading…</p>}>
      <PostPage kind="daily" params={params} />
    </Suspense>
  );
}
