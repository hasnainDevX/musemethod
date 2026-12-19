import { PAGES, SITE_URL } from "./lib/site";

// sitemap.xml: every page, Home first
export default function sitemap() {
  return PAGES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path === "/privacy" ? 0.3 : 0.8,
  }));
}
