import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { loadEnv } from "vite";
const raw = loadEnv("production", process.cwd(), "SITE_URL").SITE_URL;
const site = raw && new URL(raw);
if (site && (site.protocol !== "https:" || site.username || site.password))
  throw Error("Use a public HTTPS origin");
const pages = [
  "",
  "About",
  "Competitions",
  "Tracks",
  "Agenda",
  "Speakers",
  "Workshops",
  "Venue",
  "FAQ",
  "Register",
  "Highlights",
];
const source = readFileSync("dist/index.html", "utf8");
const entries = [];
for (const name of pages) {
  const path = name ? name.toLowerCase() + "/" : "";
  let html = source.replace(
    '<script type="module" crossorigin',
    '<script type="module" blocking="render" crossorigin',
  );
  if (name) {
    html = html
      .replace(/<link\s+rel="preload"\s+href="\/(?:portrait|horizon)\.webp"[\s\S]*?\/>/g, "")
      .replace(
        /<title>.*?<\/title>/,
        "<title>" + name + " | 2nd Global AI Summit 2027 | GLA University</title>",
      )
      .replace(
        /<div id="root">[\s\S]*?<\/body>/,
        '<div id="root"><noscript>Enable JavaScript to view ' +
          name +
          ".</noscript></div></body>",
      );
    mkdirSync("dist/" + path, { recursive: true });
  }
  if (site) {
    const url = site.origin + "/" + path;
    entries.push("<url><loc>" + url + "</loc></url>");
    html = html
      .replace("/horizon.webp", site.origin + "/horizon.webp")
      .replace(
        "</head>",
        '<link rel="canonical" href="' +
          url +
          '"><meta property="og:url" content="' +
          url +
          '"></head>',
      );
  }
  assert.match(html, /<script [^>]*type="module"[^>]*src="\/assets\//);
  if (name) {
    assert.doesNotMatch(html, /rel="preload"\s+href="\/(?:portrait|horizon)\.webp"/);
    assert.ok(
      html.includes("<title>" + name + " |") && !html.includes('class="intro"'),
    );
  }
  writeFileSync("dist/" + path + "index.html", html);
}
if (site) {
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      entries.join("") +
      "</urlset>",
  );
  writeFileSync(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + site.origin + "/sitemap.xml\n",
  );
}
