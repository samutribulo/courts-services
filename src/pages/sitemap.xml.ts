import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const home = site ? new URL("/", site).href : "";
  const entry = home ? `  <url><loc>${home}</loc></url>\n` : "";
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entry}</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
