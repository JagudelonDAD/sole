#!/usr/bin/env node
// Genera el sitio estático en dist/. Sin dependencias: `node scripts/build.mjs`.
// Cloudflare lo ejecuta automáticamente antes de cada despliegue (ver wrangler.jsonc → build).
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { render } from "../site/lib/layout.mjs";
import { paginaServicio } from "../site/lib/components.mjs";
import { SERVICIOS } from "../site/content/servicios.mjs";
import inicio from "../site/pages/inicio.mjs";
import * as generales from "../site/pages/generales.mjs";
import * as sect from "../site/pages/sectores.mjs";
import * as solar from "../site/pages/solar.mjs";
import * as cal from "../site/pages/calentadores.mjs";
import { DUE_DILIGENCE } from "../site/pages/due-diligence.mjs";
import { SITE } from "../site/lib/base.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(RAIZ, "dist");
const STATIC = join(RAIZ, "site/static");

const PAGINAS = [
  inicio,
  generales.servicios,
  ...SERVICIOS.map(paginaServicio).map((p) =>
    p.path === "/servicios/asesoria-auditoria/due-diligence-ambiental/" ? { ...p, ...DUE_DILIGENCE } : p),
  sect.sectores,
  sect.hidrocarburos,
  generales.diagnostico,
  generales.nosotros,
  generales.contacto,
  generales.recursos,
  generales.anlaOCar,
  generales.checklist,
  generales.glosario,
  generales.privacidad,
  solar.energiaSolar,
  cal.linea,
  ...cal.equipos,
  cal.piscinas,
  cal.valvulas,
  cal.mantenimiento,
  generales.noEncontrada,
];

// Redirecciones 301 (URLs del sitio WordPress que ya no existen)
const REDIRECCIONES = [
  ["/quienes-somos/", "/nosotros/"],
  ["/quienes-somos", "/nosotros/"],
  ["/shop/", "/calentadores-de-agua-solares/"],
  ["/shop", "/calentadores-de-agua-solares/"],
  ["/tienda/", "/calentadores-de-agua-solares/"],
  ["/author/*", "/"],
  ["/feed/", "/"],
  ["/comments/feed/", "/"],
  ["/inicio/", "/"],
  ["/blog/", "/recursos/"],
  ["/servicio/*", "/servicios/"],
  ["/sitemap.rss", "/sitemap.xml"],
  ["/page-sitemap.xml", "/sitemap.xml"],
  ["/sitemap_index.xml", "/sitemap.xml"],
  ["/wp-sitemap.xml", "/sitemap.xml"],
];

/* ── Sol con halos, igual que en las ilustraciones ──────────────────── */
function halos() {
  let puntos = "";
  for (let y = 380, f = 0; y < 520; y += 13, f++)
    for (let x = 280 + (f % 2) * 7.5; x < 520; x += 15)
      if (Math.hypot(x - 400, y - 400) < 112) puntos += `<circle cx="${x}" cy="${y}" r="${(1 + ((y - 380) / 140) * 4.6).toFixed(1)}"/>`;
  const aro = (r, o) => `<circle cx="400" cy="400" r="${r}" fill="#6FB8A0" fill-opacity="${o}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">${aro(396, 0.1)}${aro(308, 0.14)}${aro(218, 0.22)}<circle cx="400" cy="400" r="124" fill="#1D2038"/><circle cx="400" cy="400" r="119" fill="#F7C04A"/><g fill="#F09A3A">${puntos}</g></svg>`;
}

/* ── Utilidades ─────────────────────────────────────────────────────── */
const archivoDe = (path) => (path.endsWith(".html") ? join(DIST, path) : join(DIST, path, "index.html"));
function listar(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listar(p) : [p];
  });
}

/* ── Build ──────────────────────────────────────────────────────────── */
rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
cpSync(STATIC, DIST, { recursive: true });
writeFileSync(join(DIST, "assets/img/halos.svg"), halos());

const HUELLAS = {};
const huella = (u) => (HUELLAS[u] ||= createHash("sha1").update(readFileSync(join(STATIC, u))).digest("hex").slice(0, 8));
const version = createHash("sha1")
  .update(readFileSync(join(STATIC, "assets/css/site.css")))
  .update(readFileSync(join(STATIC, "assets/js/site.js")))
  .update(readFileSync(join(STATIC, "assets/css/calentadores.css")))
  .update(readFileSync(join(STATIC, "assets/js/calentadores.js")))
  .digest("hex")
  .slice(0, 8);

const rutas = new Set();
for (const p of PAGINAS) {
  if (rutas.has(p.path)) throw new Error(`Ruta duplicada: ${p.path}`);
  rutas.add(p.path);
  if (!p.noindex && (p.title.length > 70 || p.description.length > 170))
    console.warn(`  ! SEO largo en ${p.path}: title ${p.title.length}, description ${p.description.length}`);
  // Cada foto y video lleva la huella de su contenido, para que el navegador no muestre una versión vieja
  const html = render({ ...p, version }).replace(/\/assets\/calentadores\/[\w-]+\.(?:webp|mp4)/g, (u) => `${u}?v=${huella(u)}`);
  const f = archivoDe(p.path);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, html);
}

// Validación de enlaces internos y recursos
const destinos = new Set([...rutas, ...REDIRECCIONES.map((r) => r[0])]);
let rotos = 0;
for (const f of listar(DIST).filter((x) => x.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (url.startsWith("//")) continue;
    const enDisco = existsSync(join(DIST, url)) && statSync(join(DIST, url)).isFile();
    if (!enDisco && !destinos.has(url)) {
      console.error(`  ✗ ${f.replace(DIST, "")}: enlace roto ${url}`);
      rotos++;
    }
  }
}
if (rotos) process.exit(1);

// sitemap.xml, robots.txt, _redirects, _headers
const hoy = new Date().toISOString().slice(0, 10);
const prioridad = (p) => (p === "/" ? "1.0" : p.split("/").length <= 3 ? "0.8" : "0.6");
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGINAS.filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(p.path)}</priority></url>`)
    .join("\n")}\n</urlset>\n`
);
writeFileSync(join(DIST, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
writeFileSync(
  join(DIST, "_redirects"),
  `# Generado por scripts/build.mjs — URLs viejas de WordPress\n${REDIRECCIONES.map(([a, b]) => `${a} ${b} 301`).join("\n")}\n/wp-admin/* / 302\n/wp-login.php / 302\n`
);
writeFileSync(
  join(DIST, "_headers"),
  `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/assets/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/assets/*\n  Cache-Control: public, max-age=2592000\n\n/wp-content/*\n  Cache-Control: public, max-age=2592000\n`
);

console.log(`✓ ${PAGINAS.length} páginas generadas en dist/ (versión ${version})`);
