// The live site lets search engines in and points them to the sitemap. A preview build tells them to stay out,
// so a test address never shows up in search results.
import { PREVIEW_BUILD } from "../site";

export const GET = ({ site }: { site?: URL }) => {
  const body = PREVIEW_BUILD
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\nDisallow: /saved\nDisallow: /compare\nDisallow: /estimate\nDisallow: /sign-in\n\nSitemap: ${new URL("/sitemap.xml", site).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
};
