import { esc, icon, img, waButton, SITE } from "../lib/base.mjs";
import { faqList } from "../lib/components.mjs";
import { LINEAS, servicio } from "../content/servicios.mjs";
import { PRODUCTOS } from "../content/productos.mjs";

const U = "/wp-content/uploads/2024";
const DD = "/servicios/asesoria-auditoria/due-diligence-ambiental/";
const agregar = (msg, cons = false) =>
  `<button type="button" class="btn btn-line" data-add="${esc(msg)}"${cons ? " data-cons" : ""} aria-pressed="false">Agregar a mi cotización</button>`;

const CALENTADORES = [
  { n: "Presurizado", href: "/calentador-de-agua-solar-presurizado/", src: `${U}/10/calentador-de-agua-solar-presurizado-grupo-sole.webp`, alt: "Calentador de agua solar presurizado Grupo Sole",
    p: "El agua no pasa por los tubos de vacío: si uno se rompe, el sistema sigue funcionando. Resiste climas muy fríos.",
    pdf: `${U}/11/Calentador-de-agua-solar-presurizado.pdf`, msg: "Calentador solar de agua presurizado" },
  { n: "Despresurizado", href: "/calentador-de-agua-solar-sin-presion/", src: `${U}/10/venta-de-calentador-de-agua-solar-despresurizado-grupo-sole.webp`, alt: "Calentador de agua solar despresurizado Grupo Sole",
    p: "Trabaja por termosifón: el agua caliente sube sola al tanque. Requiere poco mantenimiento.",
    pdf: `${U}/11/Calentador-de-agua-solar-despresurizado.pdf`, msg: "Calentador solar de agua despresurizado" },
];

const DIBUJO = {
  lluvia: `<svg viewBox="0 0 400 250" role="img" aria-label="Esquema: la lluvia cae al techo, baja por la canal, pasa por un filtro y llega al tanque"><rect width="400" height="250" fill="#c9dbe0"/><path d="M0 214h400v36H0z" fill="#8a9a72"/><g stroke="#4d8296" stroke-width="3" stroke-linecap="round"><path d="M70 18l-6 20M120 34l-6 20M170 12l-6 20M222 32l-6 20M272 14l-6 20M322 36l-6 20M362 12l-6 20"/></g><path d="M62 122h166v92H62z" fill="#f3efe6"/><path d="M44 124L145 66l101 58z" fill="#a34b00"/><path d="M122 164h38v50h-38z" fill="#1c4a36"/><path d="M240 124h20v44h34" fill="none" stroke="#12201a" stroke-width="7"/><rect x="250" y="138" width="20" height="24" fill="#f07b13"/><path d="M290 126h74v88h-74z" fill="#1c4a36"/><path d="M297 162h60v45h-60z" fill="#6fb0c4"/><path d="M284 118h86v11h-86z" fill="#12201a"/></svg>`,
  bio: `<svg viewBox="0 0 400 250" role="img" aria-label="Esquema: raíces de una planta y microorganismos en el suelo"><rect width="400" height="250" fill="#dfe6cf"/><path d="M0 112h400v138H0z" fill="#5b4231"/><path d="M0 112h400v16H0z" fill="#3a9e1e"/><path d="M200 116V52" stroke="#1c4a36" stroke-width="7"/><path d="M200 82c-46 2-62-20-66-46 40 0 64 14 66 46zM200 66c40 0 56-18 60-42-36 0-58 12-60 42z" fill="#1c4a36"/><g fill="none" stroke="#e9e3d5" stroke-width="4" stroke-linecap="round"><path d="M200 126v92M200 146c-30 8-46 26-58 56M200 146c30 8 46 26 58 56M200 178c-14 10-20 20-24 42M200 178c14 10 20 20 24 42"/></g><g fill="#f07b13"><rect x="72" y="156" width="38" height="16" rx="8"/><rect x="292" y="150" width="38" height="16" rx="8"/><rect x="318" y="204" width="34" height="15" rx="7"/></g><g fill="#9fcf86"><circle cx="58" cy="208" r="11"/><circle cx="76" cy="216" r="8"/><circle cx="284" cy="212" r="10"/><circle cx="352" cy="172" r="9"/></g></svg>`,
};

const OBLIGACIONES = [
  ["Monitoreo de calidad del agua", "Licencia ambiental", "Permanente", "Cumplida", "Informe de laboratorio acreditado"],
  ["Informe de Cumplimiento Ambiental", "Licencia ambiental", "Permanente", "Pendiente", "ICA del periodo con sus anexos"],
  ["Manejo de residuos peligrosos", "Plan de Manejo Ambiental", "Permanente", "Cumplida", "Certificados de disposición final"],
  ["Restauración de la zona intervenida", "Plan de Manejo Ambiental", "Temporal", "Pendiente", "Registro fotográfico y acta de cierre"],
  ["Respuesta a un requerimiento", "Auto de seguimiento", "Temporal", "Pendiente", "Radicado con los soportes técnicos"],
];

const ASPECTOS = [
  "Estado de avance del proyecto", "Plan de Manejo Ambiental (PMA)", "Plan de Seguimiento y Monitoreo (PSM)", "Permisos y uso de recursos naturales",
  "Plan de contingencias", "Compensaciones e inversión del 1 %", "Desmantelamiento y abandono", "Obligaciones de los actos administrativos",
];

const OBRAS = [
  [`${U}/08/Instalacion-de-calentadores-solares-de-agua-en-empresa-1.webp`, "Varios calentadores solares instalados en la cubierta de un edificio", "Batería de calentadores en cubierta"],
  [`${U}/08/Clientes-satisfechos-con-calentadores-solares-de-GRUPO-SOLE.webp`, "Filas de colectores solares en la azotea de un edificio en la ciudad", "Colectores en azotea"],
  [`${U}/08/Mantenimiento-de-calentadores-solares-de-agua.webp`, "Dos calentadores solares junto a una zona verde", "Calentadores en vivienda"],
  [`${U}/08/Tecnico-instalando-calentador-solar-de-agua.webp`, "Calentadores solares sobre un techo de lámina", "Instalación sobre techo de lámina"],
];

const FAQ = [
  { q: "¿Venden solo el calentador o también lo instalan?", a: "Las dos cosas. Vendemos el equipo, hacemos la instalación profesional y damos soporte técnico." },
  { q: "¿Qué calentador solar me conviene?", a: "Depende del número de personas, del clima y de la presión de agua que necesites. Con esos datos te recomendamos el modelo y la capacidad." },
  { q: "¿Para quién es el Environmental Due Diligence?", a: "Para titulares de una licencia ambiental que necesitan saber qué obligaciones tienen y cuáles les faltan, y para quien va a comprar, ceder o financiar un proyecto licenciado." },
  { q: "¿Qué recibo al final del Environmental Due Diligence?", a: "El expediente organizado, la matriz de obligaciones con su tipo y estado, y el paso a paso para presentar los soportes que acreditan el cumplimiento." },
  { q: "¿Atienden en todo el país?", a: "Sí. Enviamos equipos a todo el país, y las instalaciones y visitas de campo se cotizan según la ubicación." },
];

const otros = PRODUCTOS.slice(1);

export default {
  path: "/",
  title: "Calentadores Solares y Consultoría Ambiental | Grupo Sole",
  description: "Calentadores solares de agua, sistemas fotovoltaicos, agua lluvia y biotecnologías. Consultoría y due diligence ambiental para proyectos con licencia ANLA.",
  bodyClass: "home",
  faqs: FAQ,
  body: `
<section class="puertas-sec">
  <div class="wrap">
    <h1>Productos sostenibles y consultoría ambiental</h1>
    <div class="puertas">
      <article class="puerta puerta-sol">
        ${img(`${U}/10/calentadores-de-agua-en-bogota-grupo-sole.webp`, "Calentador solar de agua instalado por Grupo Sole en un techo", { eager: true })}
        <div class="puerta-b">
          <h2>Calentadores solares de agua</h2>
          <p>El producto con el que nació Grupo Sole. También sistemas fotovoltaicos, agua lluvia y biotecnologías.</p>
          <div class="acts"><a class="btn btn-ink" href="/calentadores-de-agua-solares/"><span>Ver calentadores</span></a><a class="btn btn-line" href="#productos"><span>Todos los productos</span></a></div>
        </div>
      </article>
      <article class="puerta puerta-con">
        <div class="mini" aria-hidden="true">
          <p>Expediente ambiental</p>
          <ul><li>Obligaciones permanentes<b class="st st-ok">Al día</b></li><li>Obligaciones temporales<b class="st st-warn">Por vencer</b></li><li>Requerimientos de la ANLA<b class="st st-todo">Pendiente</b></li></ul>
        </div>
        <div class="puerta-b">
          <h2>Environmental Due Diligence</h2>
          <p>Organizamos tu proyecto licenciado por la ANLA y definimos qué debes cumplir, qué falta y cómo acreditarlo.</p>
          <div class="acts"><a class="btn btn-signal" href="#due-diligence"><span>Ver cómo funciona</span></a><a class="btn btn-line-inv" href="#consultoria"><span>Toda la consultoría</span></a></div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="sec" id="productos">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-sec">Productos para el desarrollo sostenible</h2><p>Agrega lo que te interese a tu cotización y envíala por WhatsApp en un solo mensaje.</p></div>
    <div class="estrella">
      <div class="estrella-t">
        <h3>Calentadores solares de agua</h3>
        <p>Calientan el agua con el sol y reducen el consumo de gas o electricidad. Para viviendas, hoteles, restaurantes, gimnasios, piscinas e industria.</p>
        <ul class="list-check"><li>${icon.check}<span>Venta, instalación y soporte técnico</span></li><li>${icon.check}<span>Envíos a todo el país</span></li><li>${icon.check}<span>Más de 10 años de experiencia</span></li></ul>
        <div class="acts">${waButton("Pedir asesoría", "Hola, quiero comprar un calentador solar de agua. ¿Me pueden asesorar?", { cls: "btn btn-signal", num: SITE.waSolar, origen: "home-calentadores" })}</div>
      </div>
      ${CALENTADORES.map((c) => `<article class="modelo">
        <a href="${c.href}" tabindex="-1" aria-hidden="true">${img(c.src, c.alt)}</a>
        <h4><a href="${c.href}">${c.n}</a></h4>
        <p>${c.p}</p>
        <a class="text-link" href="${c.pdf}" target="_blank" rel="noopener">Ficha técnica (PDF)</a>
        ${agregar(c.msg)}
      </article>`).join("")}
    </div>
    <div class="otros">
      ${otros.map((p) => `<article class="otro" id="${p.id}">
        <div class="otro-i">${p.img ? img(p.img, p.alt) : DIBUJO[p.dibujo]}</div>
        <h3>${esc(p.nombre)}</h3><p>${esc(p.corto)}</p>${agregar(p.msg)}
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="obras">
  <div class="wrap"><h2 class="h-sec">Instalaciones de calentadores solares</h2></div>
  <div class="wrap obras-g">${OBRAS.map(([s, a, t]) => `<figure>${img(s, a)}<figcaption>${t}</figcaption></figure>`).join("")}</div>
</section>

<section class="sec sec-ink topo-bg-inv" id="due-diligence">
  <div class="wrap">
    <div class="dd-head">
      <h2 class="h-sec">Environmental Due Diligence: todo lo que tu licencia te obliga a cumplir, en orden</h2>
      <p class="lead">Una licencia ambiental acumula resoluciones, autos y actas durante años. Leemos el expediente completo ante la Autoridad Nacional de Licencias Ambientales (ANLA) y lo convertimos en una matriz clara de obligaciones.</p>
    </div>
    <div class="matriz">
      <div class="matriz-top">
        <p><strong>Matriz de obligaciones</strong> Ejemplo ilustrativo</p>
        <div class="filtros" role="group" aria-label="Filtrar obligaciones">${[["todas", "Todas"], ["permanente", "Permanentes"], ["temporal", "Temporales"], ["pendiente", "Pendientes"]].map(([v, t], i) => `<button type="button" data-fil="${v}" aria-pressed="${i ? "false" : "true"}">${t}</button>`).join("")}</div>
      </div>
      <table class="tabla"><thead><tr><th scope="col">Obligación</th><th scope="col">De dónde viene</th><th scope="col">Tipo</th><th scope="col">Estado</th><th scope="col">Soporte que la acredita</th></tr></thead>
      <tbody>${OBLIGACIONES.map(([o, a, t, e, s]) => `<tr data-ob="${t.toLowerCase()} ${e.toLowerCase()}"><th scope="row">${o}</th><td data-l="De dónde viene">${a}</td><td data-l="Tipo">${t}</td><td data-l="Estado"><span class="st ${e === "Cumplida" ? "st-ok" : "st-warn"}">${e}</span></td><td data-l="Soporte">${s}</td></tr>`).join("")}</tbody></table>
    </div>
    <ol class="dd-pasos">
      <li><h3>Organizamos el expediente</h3><p>Licencia, modificaciones, autos, actas, ICA y conceptos técnicos.</p></li>
      <li><h3>Definimos a qué estás obligado</h3><p>Separamos obligaciones permanentes y temporales.</p></li>
      <li><h3>Identificamos lo pendiente</h3><p>Qué está cumplido, qué falta y qué es más urgente.</p></li>
      <li><h3>Trazamos el paso a paso</h3><p>Qué soportes presentar y cómo, para acreditar el cumplimiento.</p></li>
    </ol>
    <div class="dd-ct">
      <div><h3>Revisamos lo mismo que revisa la autoridad</h3><p>Seguimos los aspectos que se evalúan en un Concepto Técnico de seguimiento ambiental.</p>
        <div class="acts">${waButton("Consultar mi proyecto", "Hola, tengo un proyecto con licencia ambiental y quiero información sobre el Environmental Due Diligence.", { cls: "btn btn-signal", origen: "home-dd" })}${agregar("Environmental Due Diligence", true).replace("btn-line", "btn-line-inv")}</div><div class="acts" style="margin-top:14px"><a class="text-link text-link-inv" href="${DD}">Ver el servicio completo</a></div></div>
      <ul>${ASPECTOS.map((a) => `<li>${icon.check}<span>${a}</span></li>`).join("")}</ul>
    </div>
  </div>
</section>

<section class="sec sec-paper2" id="consultoria">
  <div class="wrap">
    <div class="sec-head"><h2 class="h-sec">Más servicios de consultoría ambiental</h2><p>Para empresas y proyectos ante la ANLA, las corporaciones autónomas regionales y las autoridades urbanas.</p></div>
    <div class="lineas">${LINEAS.map((l) => `<div><h3><a href="${l.path}">${esc(l.menu)}</a></h3><ul>${l.hijos.map((p) => `<li><a href="${p}">${esc(servicio(p).menu)}</a></li>`).join("")}</ul></div>`).join("")}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap quien">
    <h2 class="h-sec">Te atiende directamente el ingeniero a cargo</h2>
    <div><p class="lead">Julián Ricardo Agudelo Niño, ingeniero ambiental y sanitario. Trabajó 10 años en la ANLA en el seguimiento ambiental de proyectos licenciados del sector hidrocarburos.</p>
    <a class="text-link" href="/nosotros/">Conoce Grupo Sole</a></div>
  </div>
</section>

<section class="sec sec-paper2"><div class="wrap faq-wrap"><h2 class="h-sec">Preguntas frecuentes</h2>${faqList(FAQ)}</div></section>

<section class="cta-final"><div class="wrap cta-in">
  <div><h2 class="cta-t">Cuéntanos qué necesitas</h2><p class="cta-p">Te respondemos por WhatsApp.</p></div>
  <div class="cta-acts">${waButton("Quiero un producto", "Hola, quiero información sobre sus productos para el desarrollo sostenible.", { cls: "btn btn-signal btn-lg", num: SITE.waSolar, origen: "home-cta-productos" })}${waButton("Necesito consultoría", "Hola, necesito consultoría ambiental para mi empresa o proyecto.", { cls: "btn btn-line-inv btn-lg", origen: "home-cta-consultoria" })}</div>
</div></section>

<div class="cot" data-cot data-ventas="${SITE.waSolar}" hidden role="region" aria-label="Mi cotización">
  <div aria-live="polite"><strong>Mi cotización: <span data-cot-n></span></strong><p data-cot-l></p></div>
  <button type="button" class="cot-x" data-cot-x>Vaciar</button>
  <a class="btn btn-signal" data-cot-wa data-wa="mi-cotizacion" href="#" target="_blank" rel="noopener">${icon.whatsapp}<span>Enviar por WhatsApp</span></a>
</div>
`,
};
