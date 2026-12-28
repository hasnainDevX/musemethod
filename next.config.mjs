/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF first (smaller), WebP where it isn't supported. 50 is for the
    // paper and linen textures, 75 for photos.
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
    minimumCacheTTL: 2678400, // 31 days
  },
  // The Work page was /portfolio until 28 Dec 2026: old links still arrive
  async redirects() {
    return [{ source: "/portfolio", destination: "/work", permanent: true }];
  },
  // Clips and feed tiles are kept by the browser for 30 days. Give a changed
  // clip a new file name, or returning visitors keep the old one.
  async headers() {
    return ["/videos/:path*", "/feeds/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
    }));
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
