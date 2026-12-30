// Línea "Calentadores solares": página principal, equipos, piscinas, válvulas y mantenimiento.
import { readFileSync } from "node:fs";
import { esc, img, SITE, wa } from "../lib/base.mjs";
import { EQUIPOS, VALVULAS, VALVULAS_MAS, ACCESORIOS, ACCESORIOS_MAS, PISCINA, LINEA, GARANTIA, CRED } from "../content/calentadores.mjs";

const VAL = `${LINEA}valvulas-y-accesorios/`, MAN = `${LINEA}mantenimiento/`, A = "/assets/calentadores/";
const DIM = JSON.parse(readFileSync(new URL("../fotos-calentadores.json", import.meta.url)));
/** Foto real de la línea (assets/calentadores) o del sitio anterior (/wp-content/…). */
const pic = (n, alt, eager = false) => (n[0] === "/" ? img(n, alt) : `<img src="${A}${n}.webp" width="${DIM[n][0]}" height="${DIM[n][1]}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${esc(alt)}">`);
/** Logo de Grupo SOLE, pequeño y con fondo blanco, en la esquina inferior derecha de cada imagen. */
const PAN = `<img class="c-pan-e" src="${A}logo-esquina.webp" width="120" height="120" loading="lazy" decoding="async" alt="">`;
const mar = (h) => `<span class="c-mar">${h}${PAN}</span>`;
const REF = "<small>Foto de referencia</small>";
const galeria = (g) => `<div class="c-gal">${g.map(([n, t]) => `<figure>${mar(pic(n, t))}<figcaption>${t}</figcaption></figure>`).join("")}</div>`;
const credito = (c, antes = "") => (c?.length ? `<p class="c-cred">Fotos de referencia: ${antes}${c.join("; ")}. Vía Wikimedia Commons, con recortes y retoques.</p>` : "");
// Uniones de la fuente Sole Ola
const u = (t) => t.replace(/\{(\w+)\}/g, '<b class="u">$1</b>');
const h2 = (t, cls = "") => `<h2${cls ? ` class="${cls}"` : ""}>${u(t)}</h2>`;
const cot = (txt, msg, origen, cls = "c-b") => `<a class="${cls}" href="${wa(`Hola Grupo SOLE, ${msg}`)}" target="_blank" rel="noopener" data-wa="${esc(origen)}">${txt}</a>`;
const foto = (n, alt, w, h, m = true, eager = false) => `<img src="${A}${n}.webp"${m ? ` srcset="${A}${n}-m.webp 760w, ${A}${n}.webp ${w}w" sizes="(max-width:860px) 100vw, 55vw"` : ""} width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${alt}">`;
const faq = (f) => `<section class="c-sec" id="preguntas">${h2("Pregunt{as} frecu{en}tes")}<div class="c-faq">${f.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
const cierre = (t, p, b, msg, o) => `<section class="c-sec c-fin"><div>${h2(t)}<p>${p}</p></div>${cot(b, msg, o, "c-b osc")}</section>`;
const SUB = [...EQUIPOS.map((e) => [e.corto, e.path]), ["Piscinas", PISCINA.path], ["Válvulas y accesorios", VAL], ["Mantenimiento", MAN]];
const subnav = (path) => `<nav class="c-sub" aria-label="Línea de calentadores solares"><a href="${LINEA}"${path === LINEA ? ' aria-current="page"' : ""}>Todos</a>${SUB.map(([t, h]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>`;
const base = { css: "calentadores", js: "calentadores" };
const faqs = (f) => f.map(([q, a]) => ({ q, a }));
const migas = (...x) => [["Inicio", "/"], ["Calentadores solares", LINEA], ...x];

/** Video 3D de cada producto: archivo video-<id>.mp4 y su portada. */
const VIDEO = {
  presurizado: ["Míralo por dentro", "El recorrido del calor, desde el sol hasta la ducha: tubos de vacío, heat pipe, tanque y conexiones."],
  gravedad: ["Míralo por dentro", "Cómo circula el agua sola entre los tubos y el tanque, y cómo llega a la ducha por gravedad."],
  precalentado: ["Míralo por dentro", "El agua de la red recorre el serpentín de cobre y sale caliente, sin mezclarse con la del tanque."],
  heatpipe: ["Mira el sistema completo", "Colector, bomba, tanque con serpentín y las protecciones del circuito, paso a paso."],
  baja: ["Mira el sistema completo", "Colectores, bomba, tanque abierto y flotador trabajando juntos."],
  piscina: ["Sigue el recorrido del agua", "De la piscina al filtro, del filtro al techo, y de vuelta tibia."],
};
const video = (id, nombre) => `<section class="c-sec c-v3d" id="video"><div>${h2(VIDEO[id][0])}<p>${VIDEO[id][1]}</p><p class="c-nota">Modelo 3D ilustrativo, de medio minuto. Agrandamos algunas piezas para que se vean mejor.</p></div><video controls playsinline preload="none" poster="${A}video-${id}.webp" width="864" height="1080" src="${A}video-${id}.mp4" aria-label="Video 3D: ${esc(nombre)}"></video></section>`;
const videoSchema = (id, nombre) => ({ "@type": "VideoObject", name: `${nombre}: cómo es por dentro`, description: VIDEO[id][1], thumbnailUrl: `${SITE.url}${A}video-${id}.webp`, contentUrl: `${SITE.url}${A}video-${id}.mp4`, uploadDate: "2026-12-30T08:00:00-05:00", duration: id === "presurizado" ? "PT33S" : "PT31S" });

/* ───────── Página principal ───────── */
const FAQ_L = [
  ["¿Cuánto puedo ahorrar?", "Hasta un 80 % de la energía que hoy gastas en calentar agua. El resultado depende del clima, de tu consumo y de cómo uses el agua caliente."],
  ["¿Qué capacidad necesito?", "Como guía, unos 50 litros por persona al día: 100 L para una o dos personas, 200 L para tres o cuatro y 300 L para cinco o seis. En hoteles, hatos y empresas hacemos el cálculo."],
  ["¿Hay agua caliente de noche y en días nublados?", "De noche sí, porque el tanque es aislado y guarda el calor. En días nublados calienta menos: para varios seguidos se recomienda una resistencia de respaldo."],
  ["¿Mi techo aguanta?", "Un equipo de 200 L lleno supera los 200 kg. Antes de cotizar revisamos fotos y medidas de la cubierta, y si hace falta proponemos una estructura de apoyo."],
  ["¿Qué garantía tiene?", "Un año por defectos de fábrica. También hacemos el mantenimiento."],
];
export const linea = {
  ...base, path: LINEA, bodyClass: "c-pag c-inicio",
  title: "Calentadores solares de agua en Colombia | Grupo SOLE",
  description: "Calentadores solares de agua de 100, 200 y 300 litros, colectores y piscinas. Venta, instalación y mantenimiento para casas, hoteles, hatos y empresas.",
  crumbs: migas(), faqs: faqs(FAQ_L),
  schema: [{ "@type": "ItemList", name: "Calentadores solares de agua", itemListElement: EQUIPOS.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.nombre, url: SITE.url + e.path })) }],
  body: `<section class="c-hero"><div class="c-esc"><img class="c-arte" src="${A}entrada-arte.webp" srcset="${A}entrada-arte-m.webp 800w, ${A}entrada-arte.webp 1300w" sizes="(max-width:860px) 100vw, 60vw" width="1300" height="1644" fetchpriority="high" decoding="async" alt="Calentador solar SOLE sobre una cubierta, ilustrado en pop art">${PAN}</div>
<div class="c-txt"><h1>${u("Calentador{es} solar{es} de agua")}</h1><p>Agua caliente con energía del sol. Te ayudamos a elegir el equipo, lo instalamos y lo mantenemos.</p><div class="c-ac"><a class="c-b" href="#elegir">Elegir mi calentador</a>${cot("Cotizar por WhatsApp", "quiero cotizar un calentador solar de agua.", "linea-hero", "c-b sec")}</div>
<ul class="c-dat"><li><strong>100, 200 y 300 L</strong>presurizados y no presurizados</li><li><strong>Hasta 80 %</strong>menos energía para calentar agua</li></ul></div></section>
${subnav(LINEA)}
<section class="c-sec c-elige" id="elegir"><div class="c-cab">${h2("¿Cuál te sirve?")}<p>Responde dos preguntas y te decimos por dónde empezar.</p></div>
<div class="c-qz" data-elige><div class="c-pre"><fieldset><legend>¿Cómo te llega el agua?</legend><label><input type="radio" name="red" value="red" checked><span>Red o motobomba, con presión</span></label><label><input type="radio" name="red" value="tanque"><span>Tanque elevado, por gravedad</span></label><label><input type="radio" name="red" value="fresca"><span>Con presión, y no quiero agua guardada</span></label></fieldset>
<fieldset><legend>¿Para cuántas personas?</legend><div class="c-num"><button type="button" data-menos aria-label="Menos personas">−</button><output data-n>4</output><button type="button" data-mas aria-label="Más personas">+</button></div></fieldset></div>
<div class="c-res" aria-live="polite">${EQUIPOS.slice(0, 4).map((e, i) => `<div data-op="${e.id}"${i ? " hidden" : ""}>${mar(pic(e.foto, e.alt))}</div>`).join("")}<div class="c-rt"><small>Te recomendamos</small><h3 data-nom>Presurizado de 200 L</h3><p data-por>Trabaja con la presión de tu red.</p><div class="c-ac"><a class="c-b" data-cot target="_blank" rel="noopener" data-wa="elegir" href="${wa("Hola Grupo SOLE, quiero cotizar un calentador solar presurizado de 200 L para 4 personas.")}">Cotizar este</a><a class="c-lk" data-ver href="${EQUIPOS[0].path}">Ver el equipo</a></div></div></div></div></section>
<section class="c-sec c-eqs" id="equipos">${h2("Cinco equip{os} para calentar agua con el sol")}<div class="c-grid">${EQUIPOS.map((e, i) => `<article class="c-card${i < 2 ? " g" : ""}"><a class="c-im" href="${e.path}" tabindex="-1" aria-hidden="true">${pic(e.foto, "")}${e.ref ? REF : ""}${PAN}</a><div><h3><a href="${e.path}">${e.nombre}</a></h3><p>${e.lema}</p><p class="c-chips">${(e.id === "baja" ? ["40 a 600 L por módulo"] : e.caps).map((c) => `<span>${c}</span>`).join("")}</p><p class="c-en"><a href="${e.path}">Conocerlo</a><a href="${e.path}#video">Ver video</a></p></div></article>`).join("")}</div></section>
<section class="c-sec c-claro"><div class="c-cab">${h2("Compara antes de decidir")}<p>Los tres guardan el calor del sol. Cambia cómo te llega el agua.</p></div><div class="c-tw"><table class="c-t"><thead><tr><td></td><th scope="col">Presurizado</th><th scope="col">No presurizado</th><th scope="col">Precalentado</th></tr></thead><tbody>${[["Se conecta a", "Red o motobomba, hasta 6 bar", "Tanque elevado o auxiliar", "Red o motobomba"], ["Presión en la ducha", "La de tu red", "La que da la altura", "La de tu red"], ["El agua que usas", "Se guarda en el tanque", "Se guarda en el tanque", "Pasa por un serpentín"], ["Si se rompe un tubo", "Sigue funcionando", "Pierde agua, se cambia pronto", "Pierde agua del tanque, se cambia pronto"], ["Inversión", "Mayor", "Menor", "Intermedia o mayor, según capacidad"]].map((r) => `<tr><th scope="row">${r[0]}</th>${["Presurizado", "No presurizado", "Precalentado"].map((n, k) => `<td data-l="${n}">${r[k + 1]}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
<section class="c-hato"><div class="c-hf">${foto("hato-cordoba", "Dos calentadores solares por gravedad en la cubierta de un hato lechero en Córdoba", 1600, 1200)}${PAN}</div><div class="c-ht">${h2("Agua cali{en}te para hat{os} lecher{os}")}<p>El lavado del equipo de ordeño y del tanque frío pide agua caliente todos los días. Diseñamos sistemas solares térmicos para calentarla con el sol, con uno o varios equipos en serie.</p><p>En la foto, dos equipos no presurizados instalados en un hato de Córdoba.</p>${cot("Cotizar para mi hato", "quiero un sistema solar para calentar agua en un hato lechero.", "hatos")}</div>
<div class="c-vid"><figure><video controls playsinline preload="none" poster="${A}hato-agua.webp" width="480" height="848" src="${A}hato-agua.mp4"></video><figcaption>Agua caliente llegando a la tina de lavado de un hato en Córdoba.</figcaption></figure><figure><video controls playsinline preload="none" poster="${A}hato-3d.webp" width="720" height="936" src="${A}hato-3d.mp4"></video><figcaption>Modelo 3D de dos calentadores de 300 L en serie: así planeamos la instalación antes de subir al techo.</figcaption></figure></div></section>
<section class="c-pis"><div>${h2("Piscin{as} tibi{as} con el sol")}<p>Colectores en el techo que calientan el agua de tu piscina con la misma bomba del filtro, en muchos casos.</p><a class="c-b osc" href="${PISCINA.path}">Ver piscinas</a></div>${mar(pic("p-colectores-piscina", "Colectores solares en la cubierta junto a una piscina"))}</section>
<section class="c-duo"><a href="${VAL}"><div class="c-sim">${["v-alivio", "v-solenoide", "v-corte"].map((n) => mar(pic(n, ""))).join("")}</div>${h2("Válvul{as} y accesori{os}")}<p>Las piezas que protegen tu equipo, y para qué sirve cada una.</p><span class="c-lk">Ver válvulas</span></a><a href="${MAN}">${mar(`<img src="${A}m-tubos.webp" width="1400" height="889" loading="lazy" decoding="async" alt="Tubos de vacío de un calentador solar">`)}${h2("Mant{en}imi{en}to")}<p>¿Ya tienes un calentador solar y nunca le han hecho mantenimiento? También lo revisamos.</p><span class="c-lk">Ver el servicio</span></a></section>
<section class="c-sec c-pasos">${h2("De tu consumo a la ducha")}<ol><li><h3>Nos cuentas</h3><p>Personas, ciudad, cómo te llega el agua y fotos del techo.</p></li><li><h3>Dimensionamos</h3><p>Según demanda, clima, altura y presión disponible.</p></li><li><h3>Cotizamos</h3><p>Equipo, accesorios, transporte e instalación, por separado.</p></li><li><h3>Instalamos</h3><p>Probamos el sistema y te explicamos cómo cuidarlo.</p></li></ol></section>
${faq(FAQ_L)}
${cierre("Calienta tu agua con el sol", "Envíanos tu ciudad, cuántas personas son y una foto del techo.", "Cotizar por WhatsApp", "quiero cotizar un calentador solar de agua. Mi ciudad es: ", "linea-cierre")}${credito([CRED.azotea])}`,
};

/* ───────── Páginas de equipo ───────── */
const tabla = (e) => `<div class="c-tw"><table class="c-t">${e.refs.length > 1 ? `<thead><tr><td></td>${e.caps.map((c, i) => `<th scope="col">${c}<small>${e.refs[i]}</small></th>`).join("")}</tr></thead>` : ""}<tbody>${e.tabla.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((d, i) => `<td${e.refs.length > 1 ? ` data-l="${e.caps[i]}"` : ""}>${d}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const pagEquipo = (e) => ({
  ...base, path: e.path, bodyClass: "c-pag", title: e.title, description: e.description, crumbs: migas([e.nombre, e.path]), faqs: faqs(e.faqs),
  schema: [{ "@type": "Product", name: e.nombre, description: e.description, image: `${SITE.url}/assets/calentadores/${e.foto}.webp`, brand: { "@type": "Brand", name: "Grupo SOLE" }, category: "Calentadores solares de agua" }, videoSchema(e.id, e.nombre)],
  body: `${subnav(e.path)}<section class="c-prod"><div class="c-pt"><h1>${e.h1}</h1><p class="c-lema">${e.lema}</p><p>${e.intro}</p><div class="c-ac">${cot("Cotizar este equipo", `quiero cotizar un ${e.nombre.toLowerCase()}.`, e.path)}<a class="c-b cl" href="#video">Ver video</a><a class="c-lk" href="#datos">Datos técnicos</a></div></div><div class="c-pi ll">${pic(e.foto, e.alt, true)}${e.ref ? REF : ""}${PAN}</div></section>
<section class="c-sec c-gs">${galeria(e.galeria)}</section>
<section class="c-tres">${e.puntos.map(([t, d]) => `<div><h2>${t}</h2><p>${d}</p></div>`).join("")}</section>
${video(e.id, e.nombre)}
<section class="c-sec c-claro" id="datos">${h2("Dat{os} técnic{os}")}${tabla(e)}<dl class="c-dl">${e.comun.map(([k, d]) => `<div><dt>${k}</dt><dd>${d}</dd></div>`).join("")}</dl><p class="c-nota">Medidas nominales del fabricante. Las confirmamos en la cotización. Garantía de ${GARANTIA}.</p></section>
<section class="c-sec c-inc"><div>${h2("Qué incluye")}<ul class="c-li">${e.incluye.map((i) => `<li>${i}</li>`).join("")}</ul></div>${e.opcional ? `<div>${h2("Qué puedes agregar")}<ul class="c-li mas">${e.opcional.map((i) => `<li>${i}</li>`).join("")}</ul></div>` : `<div><p class="c-av">El colector no funciona solo. Abajo está todo lo que lleva el sistema, y te lo cotizamos completo.</p></div>`}</section>
${e.adic ? `<section class="c-sec c-adi">${h2("Lo que se necesita para instalarlo")}<div class="c-adg">${e.adic.map(([t, l]) => `<div><h3>${t}</h3><dl>${l.map(([k, d]) => `<dt>${k}</dt><dd>${d}</dd>`).join("")}</dl></div>`).join("")}</div><a class="c-b" href="${VAL}">Ver válvulas y accesorios</a></section>` : ""}
${faq(e.faqs)}${cierre("¿Lo instalam{os}?", "Cuéntanos en qué ciudad estás y envíanos una foto del techo.", "Cotizar por WhatsApp", `quiero cotizar un ${e.nombre.toLowerCase()}. Mi ciudad es: `, `${e.id}-cierre`)}${credito(e.cred)}`,
});
export const equipos = EQUIPOS.map(pagEquipo);

/* ───────── Piscinas ───────── */
export const piscinas = {
  ...base, path: PISCINA.path, bodyClass: "c-pag", title: "Climatización solar de piscinas en Colombia | Grupo SOLE",
  description: "Calienta tu piscina con energía solar: colectores de polipropileno, mariposa, heat pipe y bombas de calor. Diseño, venta e instalación en Colombia.",
  crumbs: migas(["Piscinas", PISCINA.path]), faqs: faqs(PISCINA.faqs), schema: [videoSchema("piscina", "Climatización solar de piscinas")],
  body: `${subnav(PISCINA.path)}<section class="c-prod agua"><div class="c-pt"><h1>${u("Climatización solar de piscin{as}")}</h1><p class="c-lema">Más días de piscina, sin pagar gas por calentarla.</p><p>El agua sube a los colectores del techo, se calienta con el sol y vuelve tibia a la piscina. Sirve para casas, conjuntos, hoteles, colegios y centros vacacionales.</p><div class="c-ac">${cot("Cotizar mi piscina", "quiero calentar mi piscina con energía solar. Medidas (largo, ancho y profundidad): ", "piscinas")}<a class="c-b cl" href="#video">Ver video</a><a class="c-lk" href="#tecnologias">Ver tecnologías</a></div></div><div class="c-pi ll">${pic("p-conjunto", "Piscina de un conjunto con colectores solares de polipropileno", true)}${PAN}</div></section>
<section class="c-sec c-gs">${galeria([["p-polipropileno-techo", "Colectores de polipropileno en la cubierta"], ["p-manta", "Manta térmica con enrollador"], ["p-finca", "Colectores mariposa en una finca"], ["p-casa", "Casa con piscina y jacuzzi"]])}<p class="c-nota">Proyectos instalados por nuestro proveedor aliado.</p></section>
${video("piscina", "Climatización solar de piscinas")}
<section class="c-sec c-claro" id="tecnologias"><div class="c-cab">${h2("Cinco form{as} de calentarla")}<p>Se elige según el clima, el espacio del techo y la temperatura que buscas. También se combinan.</p></div><ul class="c-tec">${PISCINA.tecs.map(([f, t, d, c, s]) => `<li${s ? ' class="s"' : ""}>${mar(pic(f, ""))}<h3>${t}</h3><p>${d}</p><p><b>${c}</b></p></li>`).join("")}</ul></section>
<section class="c-sec c-calc" data-piscina><div>${h2("Calcula un primer estimado")}<p>Escribe las medidas del espejo de agua. El resultado es una guía para conversar, no el diseño final.</p></div><div class="c-form"><label>Largo (m)<input type="number" inputmode="decimal" min="1" max="60" step="0.5" value="8" data-l></label><label>Ancho (m)<input type="number" inputmode="decimal" min="1" max="30" step="0.5" value="4" data-a></label><p aria-live="polite"><strong data-r>16 a 32 m²</strong> de colectores de polipropileno para una piscina de <span data-m>32 m²</span>.</p><a class="c-b" data-cot data-wa="piscina-calculo" target="_blank" rel="noopener" href="${wa("Hola Grupo SOLE, mi piscina mide 8 x 4 m y quiero calentarla con energía solar.")}">Enviar mis medidas</a></div></section>
<section class="c-sec c-inc"><div>${h2("Qué lleva el sistema")}<ul class="c-li"><li>Colectores solares y soportes</li><li>Bomba, si la actual no alcanza</li><li>Controlador con sensores de temperatura</li><li>Válvula motorizada o manual de desvío</li></ul></div><div>${h2("Qué recom{en}dam{os}")}<ul class="c-li mas"><li>Manta térmica con enrollador</li><li>Bomba de calor de respaldo</li><li>Paneles fotovoltaicos para la bomba</li><li>Calentador solar para duchas y jacuzzi</li></ul></div></section>
${faq(PISCINA.faqs)}${cierre("¿Cuánto mide tu piscina?", "Con las medidas, la ciudad y una foto del techo te preparamos la propuesta.", "Cotizar mi piscina", "quiero calentar mi piscina con energía solar. Mi ciudad es: ", "piscinas-cierre")}${credito([CRED.azotea, CRED.placa, CRED.bomba])}`,
};

/* ───────── Válvulas y accesorios ───────── */
export const valvulas = {
  ...base, path: VAL, bodyClass: "c-pag", title: "Válvulas y accesorios para calentador solar | Grupo SOLE",
  description: "Válvulas de alivio, mezcladoras, cheques, solenoides y repuestos para calentadores solares: para qué sirve cada una y en qué equipo va.",
  crumbs: migas(["Válvulas y accesorios", VAL]),
  body: `${subnav(VAL)}<section class="c-prod corta"><div class="c-pt"><h1>${u("Válvul{as} y accesori{os}")}</h1><p class="c-lema">Pequeñas piezas que evitan daños grandes.</p><p>Te decimos para qué sirve cada una y en qué equipo va. Si no sabes cuál es la tuya, envíanos una foto.</p><div class="c-ac">${cot("Enviar una foto", "necesito una válvula o un repuesto para mi calentador solar. Te envío la foto.", "valvulas")}</div></div></section>
<section class="c-sec c-vals"><ul>${VALVULAS.map(([k, t, d, n, e]) => `<li>${mar(pic(k, `Válvula: ${t.toLowerCase()}`))}<h2>${t}</h2><p>${d}</p><p class="c-dato">${n}</p><p class="c-chips">${e.map((x) => `<span>${x}</span>`).join("")}</p></li>`).join("")}</ul><dl class="c-dl osc">${VALVULAS_MAS.map(([k, d]) => `<div><dt>${k}</dt><dd>${d}</dd></div>`).join("")}</dl></section>
<section class="c-sec c-claro">${h2("Accesori{os} y repuest{os}")}<ul class="c-tec">${ACCESORIOS.map(([f, t, d]) => `<li>${mar(pic(f, ""))}<h3>${t}</h3><p>${d}</p></li>`).join("")}</ul><dl class="c-dl">${ACCESORIOS_MAS.map(([k, d]) => `<div><dt>${k}</dt><dd>${d}</dd></div>`).join("")}</dl></section>
<section class="c-aviso"><h2>Nunca tapes una válvula que gotea</h2><p>Si la válvula de alivio gotea, algo pasa con la presión, la temperatura o la válvula misma. Taparla puede reventar el tanque. Cierra la entrada de agua y pide una revisión.</p>${cot("Pedir una revisión", "la válvula de mi calentador solar gotea y necesito una revisión.", "valvula-gotea", "c-b osc")}</section><p class="c-cred">Fotos de referencia: ${[CRED.ducha, CRED.sala].join("; ")}; válvula de bola, NVgt156; válvula de flotador, 浪速丹治, y purgador, The RedBurn, vía Wikimedia Commons, recortadas, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Cheque: SilverBullet X, CC0.</p>`,
};

/* ───────── Mantenimiento ───────── */
const SINT = ["Calienta menos que antes", "Hay un tubo roto o empañado", "Gotea la válvula o el tanque", "El agua sale turbia o con óxido", "El tanque no llena o se rebosa", "El controlador no prende", "Nunca le han hecho mantenimiento"];
const FAQ_M = [["¿Cada cuánto se hace?", "Una vez al año. Cada seis meses si el agua es dura, viene de pozo o el equipo trabaja todo el día."], ["¿Atienden equipos que no me vendieron ustedes?", "Sí. Con una foto del equipo y de su placa revisamos si hay repuestos antes de la visita."], ["¿A dónde van?", "A Bogotá y a municipios a menos de cuatro horas por tierra. En otros sitios te orientamos por videollamada y enviamos los repuestos."], ["¿Puedo hacerlo yo?", "Puedes mirar desde un lugar seguro si hay fugas o tubos rotos. No subas al techo sin protección ni abras el equipo caliente: el agua puede superar los 90 °C."]];
export const mantenimiento = {
  ...base, path: MAN, bodyClass: "c-pag", title: "Mantenimiento de calentadores solares de agua | Grupo SOLE",
  description: "Mantenimiento y reparación de calentadores solares de agua en Bogotá y alrededores: limpieza, tubos de vacío, ánodo, válvulas y controladores.",
  crumbs: migas(["Mantenimiento", MAN]), faqs: faqs(FAQ_M),
  schema: [{ "@type": "Service", name: "Mantenimiento de calentadores solares de agua", provider: { "@id": `${SITE.url}/#organizacion` }, areaServed: "Bogotá y municipios cercanos" }],
  body: `${subnav(MAN)}<section class="c-prod foto"><div class="c-pt"><h1>${u("Mant{en}imi{en}to de calentador{es} solar{es}")}</h1><p class="c-lema">¿Tu calentador ya no calienta como antes?</p><p>Muchos equipos pasan años en el techo sin una revisión. Limpiamos, medimos y cambiamos lo que haga falta, aunque no te lo hayamos vendido nosotros.</p><div class="c-ac"><a class="c-b" href="#sintomas">Contar qué le pasa</a></div></div><div class="c-pi"><img src="${A}m-tubos.webp" width="1400" height="889" fetchpriority="high" decoding="async" alt="Tubos de vacío de un calentador solar en revisión">${PAN}</div></section>
<section class="c-sec c-sint" id="sintomas" data-sintomas><div class="c-cab">${h2("¿Qué le pasa a tu equipo?")}<p>Marca lo que veas y te llega armado el mensaje de WhatsApp.</p></div><div class="c-chk">${SINT.map((s) => `<label><input type="checkbox" value="${s}"><span>${s}</span></label>`).join("")}</div>${cot("Pedir mantenimiento", "quiero un mantenimiento para mi calentador solar.", "mantenimiento-sintomas")}</section>
<section class="c-sec c-pasos">${h2("Qué revisam{os}")}<ol><li><h3>Tanque</h3><p>Drenaje y limpieza de sedimentos e incrustaciones.</p></li><li><h3>Tubos y heat pipe</h3><p>Vacío, limpieza, empaques y cambio de los dañados.</p></li><li><h3>Ánodo de magnesio</h3><p>Se mide su desgaste y se cambia si hace falta.</p></li><li><h3>Válvulas</h3><p>Prueba de alivio, cheque, mezcladora y flotador.</p></li><li><h3>Control y resistencia</h3><p>Sondas, conexiones y encendido.</p></li><li><h3>Soporte y tubería</h3><p>Anclajes, óxido, aislamiento y fugas.</p></li></ol></section>
<section class="c-sec c-claro"><div class="c-cab">${h2("Al terminar, sabes cómo quedó")}<p>Te entregamos un registro con fotos, lo que se cambió, la temperatura medida y la fecha de la próxima revisión.</p></div></section>
${faq(FAQ_M)}${cierre("Una revisión al año", "Envíanos una foto del equipo y tu ciudad.", "Pedir mantenimiento", "quiero un mantenimiento para mi calentador solar. Mi ciudad es: ", "mantenimiento-cierre")}`,
};
