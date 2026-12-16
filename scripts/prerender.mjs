// Pré-rendu des pages après `vite build` : chaque page reçoit son HTML,
// son titre, sa description, ses liens canoniques et ses données
// structurées. Les moteurs de recherche et les aperçus de liens lisent
// ainsi le contenu sans exécuter JavaScript. Génère aussi sitemap.xml
// et robots.txt. Les réécritures de vercel.json servent ces fichiers.
import { build } from "vite";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const site = read("src/company.json").website;
const domainIds = read("src/domains.json").map((domain) => domain.id);

await build({
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: "dist-ssr", emptyOutDir: true },
});
const { render } = await import(
  pathToFileURL(`${process.cwd()}/dist-ssr/entry-server.js`).href
);

const pages = [
  { path: "/", file: "home" },
  { path: "/solutions", file: "solutions" },
  ...domainIds.map((id) => ({
    path: `/solutions?categorie=${id}`,
    file: `solutions-${id}`,
  })),
  { path: "/ressources", file: "ressources" },
  { path: "/societe", file: "societe" },
];
const withLanguage = (path, language) =>
  language === "en" ? path + (path.includes("?") ? "&" : "?") + "lang=en" : path;

const template = readFileSync("dist/index.html", "utf8");
function fill(source, marker, value) {
  if (!source.includes(marker)) throw new Error(`Marqueur absent : ${marker}`);
  return source.replace(marker, () => value);
}

for (const language of ["fr", "en"]) {
  mkdirSync(`dist/_pages/${language}`, { recursive: true });
  for (const page of pages) {
    const result = render(withLanguage(page.path, language));
    let html = fill(template, '<html lang="fr">', `<html lang="${result.language}">`);
    html = fill(html, "<!--app-head-->", result.head);
    html = fill(html, '<div id="root"></div>', `<div id="root">${result.html}</div>`);
    writeFileSync(`dist/_pages/${language}/${page.file}.html`, html);
    if (language === "fr" && page.file === "home")
      writeFileSync("dist/index.html", html);
  }
}

const escapeXml = (value) => value.replace(/&/g, "&amp;");
const urls = pages
  .map((page) => {
    const fr = site + page.path;
    const en = site + withLanguage(page.path, "en");
    const links = [
      ["fr", fr],
      ["en", en],
      ["x-default", fr],
    ]
      .map(
        ([lang, href]) =>
          `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(href)}" />`,
      )
      .join("\n");
    return [fr, en]
      .map((loc) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n${links}\n  </url>`)
      .join("\n");
  })
  .join("\n");
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`,
);
writeFileSync(
  "dist/robots.txt",
  `User-agent: *
Allow: /
Disallow: /api/
Disallow: /_pages/

Sitemap: ${site}/sitemap.xml
`,
);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Pré-rendu : ${pages.length * 2} pages, sitemap.xml, robots.txt`);
