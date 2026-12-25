import { groups } from "../lib/site";
import { articles } from "../lib/articles";
import { work } from "../components/Shared";
import { base } from "../lib/seo";
export default function sitemap() {
  const routes = new Set([
    "/",
    "/pricing",
    "/tools/ai-cost-calculator",
    "/tools/offboarding-checklist",
    ...Object.values(groups)
      .flat()
      .map(([, href]) => href),
    ...articles.map((a) => "/blog/" + a.slug),
    ...work.map((w) => w[3]),
  ]);
  return Array.from(routes, (path) => ({ url: base + path }));
}
