// Every page a search engine should list: the public pages and one page per model. Saved, Compare, the estimator
// and sign-in are tools, not content, so they are left out. A new kind of page is added here when it is built.
import { CATALOG, brandUrl } from "../lib/catalog";

const PAGES = ["/", "/explore", "/collections", "/brands/", "/how-it-works", "/pricing", "/taxes-and-fees", "/upgrade", "/privacy", "/terms"];

export const GET = ({ site }: { site?: URL }) => {
  const urls = [...PAGES, ...[...new Set(CATALOG.map((car) => car.make))].sort().map(brandUrl), ...CATALOG.map((car) => `/cars/${car.key}/`)].map((path) => new URL(path, site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};
