// The site's own address, for link previews, the sitemap and robots.txt.
// On Vercel it follows the production domain by itself
// (VERCEL_PROJECT_PRODUCTION_URL), so connecting a custom domain needs no code
// change. NEXT_PUBLIC_SITE_URL overrides it if ever needed.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : "https://musemethod.vercel.app");

export const PAGES = ["/", "/about", "/services", "/portfolio", "/plan", "/booking", "/privacy"];
