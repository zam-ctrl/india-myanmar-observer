import type { Post } from "@/lib/data";
import { safeUrl, dayMonth } from "@/lib/format";
import { TopicChip } from "./TopicIcon";

// "At a glance": up to three one-line takeaways.
export function Glance({ post }: { post: Post }) {
  if (post.highlights.length === 0) return null;
  return (
    <div className="glance">
      <div className="eyebrow">At a glance</div>
      <ul>
        {post.highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>
    </div>
  );
}

// One post's sections, in the fixed topic-area order, each item linked to its source.
export function PostSections({ post }: { post: Post }) {
  if (post.sections.length === 0) {
    return <p className="empty">No items in this issue.</p>;
  }
  return (
    <div className="sections">
      {post.sections.map((section) => (
        <div key={section.area} className="section">
          <h2 style={{ margin: 0, fontSize: "inherit" }}>
            <TopicChip area={section.area} />
          </h2>
          {section.items.map((item, i) => {
            const href = safeUrl(item.url);
            return (
              <div key={i}>
                <p className="item">{item.text}</p>
                {href || item.source || item.analysis || item.date ? (
                  <div className="item-meta">
                    {href ? (
                      <a href={href} className="src" rel="noopener noreferrer" target="_blank">
                        {item.source || "Source"} ↗
                      </a>
                    ) : item.source ? (
                      <span className="muted">{item.source}</span>
                    ) : null}
                    {item.date ? <span className="muted">{dayMonth(item.date)}</span> : null}
                    {item.analysis ? <span className="tag tag-analysis">Analysis</span> : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// The most recent items of a post, newest first, for the home page. Items without their
// own date take the post's date; items from the same day keep the post's order.
export function LatestItems({ post, limit = 3 }: { post: Post; limit?: number }) {
  const items = post.sections
    .flatMap((s) => s.items.map((item) => ({ area: s.area, item })))
    .map((x, order) => ({ ...x, order, date: (x.item.date ?? post.date).slice(0, 10) }))
    .sort((a, b) => (a.date === b.date ? a.order - b.order : a.date < b.date ? 1 : -1))
    .slice(0, limit);
  if (items.length === 0) return <p className="empty">No items in this summary.</p>;
  return (
    <div className="latest">
      <h3 className="eyebrow latest-h">Latest news</h3>
      <ol className="latest-list">
        {items.map(({ area, item }, i) => {
          const href = safeUrl(item.url);
          return (
            <li key={i} className="latest-item">
              <TopicChip area={area} />
              <p className="item">{item.text}</p>
              <div className="item-meta">
                {href ? (
                  <a href={href} className="src" rel="noopener noreferrer" target="_blank">
                    {item.source || "Source"} ↗
                  </a>
                ) : item.source ? (
                  <span className="muted">{item.source}</span>
                ) : null}
                {item.date ? <span className="muted">{dayMonth(item.date)}</span> : null}
                {item.analysis ? <span className="tag tag-analysis">Analysis</span> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function SourceList({ post }: { post: Post }) {
  if (post.sources.length === 0) return null;
  return (
    <div className="source-list">
      <h2>Sources</h2>
      <ul>
        {post.sources.map((s, i) => {
          const href = safeUrl(s.url);
          return (
            <li key={i}>
              {href ? (
                <a href={href} rel="noopener noreferrer" target="_blank">
                  {s.name}
                </a>
              ) : (
                s.name
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
