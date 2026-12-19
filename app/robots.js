import { SITE_URL } from "./lib/site";

// robots.txt: the whole site may be crawled; points to the sitemap
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
