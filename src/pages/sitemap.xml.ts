// Plan du site pour Google, avec la version française et anglaise de chaque page.
import type { APIRoute } from "astro";
import { albums } from "../data/albums";
import { routes } from "../i18n";

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const pairs: [string, string][] = [
    [routes.home("fr"), routes.home("en")],
    [routes.portfolio("fr"), routes.portfolio("en")],
    [routes.about("fr"), routes.about("en")],
    [routes.contact("fr"), routes.contact("en")],
    ...albums.map((a): [string, string] => [routes.album("fr", a.slug), routes.album("en", a.slug)]),
    [routes.legal("fr"), routes.legal("en")],
  ];

  const entries = pairs.flatMap(([fr, en]) =>
    [fr, en].map(
      (loc) => `  <url>
    <loc>${url(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${url(fr)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(fr)}"/>
  </url>`,
    ),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
