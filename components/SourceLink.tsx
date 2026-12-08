import Link from "next/link";
import { safeUrl, sitePath } from "@/lib/format";

// A source name, linked when there is a link: this site's own pages open in the same tab,
// other sites in a new one.
export function SourceLink({ name, url }: { name: string; url: string | null | undefined }) {
  const path = sitePath(url);
  if (path) return <Link href={path}>{name}</Link>;
  const href = safeUrl(url);
  if (href)
    return (
      <a href={href} rel="noopener noreferrer" target="_blank">
        {name}
      </a>
    );
  return <>{name}</>;
}
