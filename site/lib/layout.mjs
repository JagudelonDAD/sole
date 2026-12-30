// Plantilla común: <head>, encabezado con menú, pie de página y datos estructurados.
import { SITE, esc, wa } from "./base.mjs";

const ORG_ID = `${SITE.url}/#organizacion`;

export const ORGANIZACION = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: "Grupo SOLE Consultoría Ambiental",
  description:
    "Environmental due diligence para hidrocarburos y generación eléctrica, licenciamiento y cumplimiento ambiental ante la ANLA y las CAR, y calentadores solares de agua en Colombia.",
  url: `${SITE.url}/`,
  logo: `${SITE.url}/wp-content/uploads/2024/02/cropped-grupo-sole-panda.png`,
  image: `${SITE.url}/assets/img/og-grupo-sole-v2.jpg`,
  areaServed: { "@type": "Country", name: "Colombia" },
  knowsAbout: [
    "Licenciamiento ambiental",
    "Permisos ambientales",
    "Plan de Manejo Ambiental",
    "Informe de Cumplimiento Ambiental",
    "Due diligence ambiental",
    "Residuos peligrosos",
  ],
};

const MENU = [
  ["Inicio", "/", (p) => p === "/"],
  ["Consultoría ambiental", "/servicios/", (p) => /^\/(servicios|sectores|recursos|diagnostico-ambiental)\//.test(p)],
  ["Calentadores solares", "/calentadores-de-agua-solares/", (p) => /^\/calentador/.test(p)],
  ["Piscinas", "/climatizacion-solar-de-piscinas/", (p) => /^\/climatizacion/.test(p)],
  ["Fotovoltaica", "/#fotovoltaica", (p) => p === "/energia-solar/"],
  ["Aguas residuales", "/#aguas", () => false],
  ["Agua lluvia", "/#lluvia", () => false],
  ["Contacto", "/contacto/", (p) => p === "/contacto/"],
];

function header(path) {
  return `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="n-top" data-header>
  <a class="n-marca" href="/"><img src="/assets/inicio/logo.png" width="46" height="46" alt="">Grupo SOLE</a>
  <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" data-nav-toggle>Menú</button>
  <nav id="nav" class="n-nav" aria-label="Principal">${MENU.map(([t, h, on]) => `<a href="${h}"${on(path) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
</header>`;
}

const PIE = [
  ["Consultoría ambiental", [["Todos los servicios", "/servicios/"], ["Hidrocarburos", "/sectores/hidrocarburos/"], ["Sectores", "/sectores/"], ["Autodiagnóstico", "/diagnostico-ambiental/"]]],
  ["Energía solar", [["Calentadores solares", "/calentadores-de-agua-solares/"], ["Piscinas", "/climatizacion-solar-de-piscinas/"], ["Mantenimiento de calentadores", "/calentadores-de-agua-solares/mantenimiento/"], ["Proyectos solares", "/energia-solar/"]]],
  ["Grupo SOLE", [["Nosotros", "/nosotros/"], ["Recursos", "/recursos/"], ["Formulario de contacto", "/contacto/"], ["Privacidad", "/politica-de-privacidad/"]]],
];
/** Enlaces del pie, en tres columnas con título. También los usan las plantillas propias ({{PIE}}). */
export const pieNav = () => `<nav class="fn" aria-label="Más páginas">${PIE.map(([t, l]) => `<div><p class="ft">${t}</p>${l.map(([n, h]) => `<a href="${h}">${n}</a>`).join("")}</div>`).join("")}</nav>`;

function footer() {
  return `<footer class="n-pie">
  <div class="fm"><img src="/assets/inicio/logo.png" width="68" height="68" alt="" loading="lazy"><p><b>Grupo SOLE</b>Consultoría ambiental y energía solar</p></div>
  <a class="btn btn-signal" href="${wa("Hola Grupo SOLE, quiero más información.")}" target="_blank" rel="noopener" data-wa="footer">Escríbenos por WhatsApp</a>
  ${pieNav()}
  <small>© ${new Date().getFullYear()} Grupo SOLE, Colombia.</small>
</footer>
<a class="wb" href="${wa("Hola Grupo SOLE, vengo desde su página web y quiero más información.")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp" data-wa="flotante"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9"/><path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg></a>`;
}

function breadcrumbs(crumbs) {
  if (!crumbs || crumbs.length < 2) return "";
  return `<nav class="crumbs mono" aria-label="Ruta de navegación"><div class="wrap"><ol>${crumbs
    .map(([n, p], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`))
    .join("")}</ol></div></nav>`;
}

function schemaGraph(page) {
  const url = SITE.url + page.path;
  const graph = [
    ORGANIZACION,
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: "es-CO", publisher: { "@id": ORG_ID } },
    {
      "@type": page.tipoPagina || "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: "es-CO",
      isPartOf: { "@id": `${SITE.url}/#website` },
      ...(page.crumbs ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    },
  ];
  if (page.crumbs && page.crumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: page.crumbs.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE.url + p })),
    });
  }
  if (page.faqs && page.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  for (const s of page.schema || []) graph.push(s);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export function render(page) {
  const url = SITE.url + page.path;
  const ogImage = page.ogImage || `${SITE.url}/assets/img/og-grupo-sole-v2.jpg`;
  // Página con plantilla propia (portada): solo se le inserta la cabecera SEO.
  if (page.plantilla) {
    const seo = `<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${page.noindex ? "" : `<link rel="canonical" href="${url}">`}
<meta property="og:locale" content="es_CO">
<meta property="og:site_name" content="Grupo SOLE · Consultoría Ambiental">
<meta property="og:type" content="${page.ogType || "website"}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#15172B">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/sole-ola.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${schemaGraph(page)}</script>
<!-- Etiqueta de Google (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gtag}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("set","linker",{"domains":["gruposole.com.co"]});gtag("config","${SITE.gtag}");</script>`;
    return page.plantilla.replace("<!--SEO-->", () => seo).replace("{{PIE}}", pieNav).replaceAll("{{ANIO}}", String(new Date().getFullYear()));
  }
  return `<!doctype html>
<html lang="es-CO">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${page.noindex ? "" : `<link rel="canonical" href="${url}">`}
<meta property="og:locale" content="es_CO">
<meta property="og:site_name" content="Grupo SOLE · Consultoría Ambiental">
<meta property="og:type" content="${page.ogType || "website"}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#15172B">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/assets/img/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/sole-ola.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/figtree-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${page.version}">${page.css ? `\n<link rel="stylesheet" href="/assets/css/${page.css}.css?v=${page.version}">` : ""}
<script type="application/ld+json">${schemaGraph(page)}</script>
<!-- Etiqueta de Google (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gtag}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("set","linker",{"domains":["gruposole.com.co"]});gtag("config","${SITE.gtag}");</script>
</head>
<body class="${page.bodyClass || ""}">
${header(page.path)}
${breadcrumbs(page.crumbs)}
<main id="contenido">
${page.body}
</main>
${footer()}
<script src="/assets/js/site.js?v=${page.version}" defer></script>${page.js ? `<script src="/assets/js/${page.js}.js?v=${page.version}" defer></script>` : ""}
</body>
</html>
`;
}
