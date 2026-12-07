import { Suspense } from "react";
import { PostPage } from "@/components/PostPages";

export default function Page({ params }: PageProps<"/weekly/[date]">) {
  return (
    <Suspense fallback={<p className="muted">Loading…</p>}>
      <PostPage kind="weekly" params={params} />
    </Suspense>
  );
}
