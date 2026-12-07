import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, type Post } from "@/lib/data";
import { longDate } from "@/lib/format";
import { Glance, PostSections, SourceList } from "./PostBody";

const LABEL: Record<Post["kind"], { one: string; many: string; empty: string }> = {
  daily: {
    one: "Daily summary",
    many: "Daily summaries",
    empty: "The first daily summary will appear here.",
  },
  weekly: {
    one: "Weekly issue",
    many: "Weekly issues",
    empty: "The first weekly issue will appear here.",
  },
};

// List of posts, newest first.
export async function PostList({ kind }: { kind: Post["kind"] }) {
  const posts = await getPosts(kind);
  const label = LABEL[kind];
  return (
    <section aria-labelledby="list-h">
      <h1 id="list-h" className="serif page-title">
        {label.many}
      </h1>
      <p className="lead">Newest first. Every item links to its original source.</p>
      {posts.length === 0 ? (
        <p className="empty" style={{ maxWidth: 860 }}>
          {label.empty}
        </p>
      ) : (
        <ul className="post-list">
          {posts.map((p) => (
            <li key={p.date}>
              <Link href={`/${kind}/${p.date}`} className="card post-link">
                <span className="small muted">{longDate(p.date)}</span>
                <div className="serif post-link-title">{p.title}</div>
                {p.summary ? <p>{p.summary}</p> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// One post in full.
export async function PostPage({
  kind,
  params,
}: {
  kind: Post["kind"];
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const post = await getPost(kind, date);
  if (!post) notFound();
  const label = LABEL[kind];
  return (
    <article className="card daily" style={{ maxWidth: 860 }}>
      <div className="meta">
        <Link href={`/${kind}`} className="eyebrow" style={{ textDecoration: "none" }}>
          ← {label.many}
        </Link>
        <span className="dot" aria-hidden="true" />
        <span className="small muted">{longDate(post.date)}</span>
      </div>
      <h1 className="serif daily-title">{post.title}</h1>
      {post.summary ? (
        <p className="lead" style={{ marginBottom: 0 }}>
          {post.summary}
        </p>
      ) : null}
      <Glance post={post} />
      <PostSections post={post} />
      <SourceList post={post} />
    </article>
  );
}
