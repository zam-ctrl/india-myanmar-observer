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
                {href || item.source || item.single_source || item.analysis || item.date ? (
                  <div className="item-meta">
                    {href ? (
                      <a href={href} className="src" rel="noopener noreferrer" target="_blank">
                        {item.source || "Source"} ↗
                      </a>
                    ) : item.source ? (
                      <span className="muted">{item.source}</span>
                    ) : null}
                    {item.date ? <span className="muted">{dayMonth(item.date)}</span> : null}
                    {item.single_source ? <span className="tag">Single source</span> : null}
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
