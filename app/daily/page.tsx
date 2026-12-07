import type { Metadata } from "next";
import { PostList } from "@/components/PostPages";

export const metadata: Metadata = { title: "Daily summaries" };

export default function Page() {
  return <PostList kind="daily" />;
}
