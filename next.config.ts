import type { NextConfig } from "next";

// Report files (PDFs, datasets) sit in the public Supabase Storage bucket "reports" and are
// served from the site's own address at /files/<name>.
const supabaseUrl = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    if (!supabaseUrl) return [];
    return [
      {
        source: "/files/:name",
        destination: `${supabaseUrl}/storage/v1/object/public/reports/:name`,
      },
    ];
  },
};

export default nextConfig;
