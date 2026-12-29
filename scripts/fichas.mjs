// Genera las fichas técnicas (HTML listo para imprimir) en dist-fichas/. El PDF se saca con scripts/fichas.py.
import { mkdirSync, writeFileSync } from "node:fs";
import { EQUIPOS, GARANTIA } from "../site/content/calentadores.mjs";
import { principio } from "../site/lib/dibujos.mjs";
const css = `@page{size:Letter;margin:0}
@font-face{font-family:Figtree;src:url(/assets/fonts/figtree-latin-400-normal.woff2);font-weight:400}@font-face{font-family:Figtree;src:url(/assets/fonts/figtree-latin-500-normal.woff2);font-weight:500}@font-face{font-family:Figtree;src:url(/assets/fonts/figtree-latin-700-normal.woff2);font-weight:700}@font-face{font-family:"Sole Ola";src:url(/assets/fonts/sole-ola.woff2);font-weight:400 900}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:10.6pt/1.42 Figtree;color:#15172B}
h1,h2,h3,.t{font-family:"Sole Ola";font-weight:600;letter-spacing:-.02em;line-height:1.08}.u{font:inherit;font-feature-settings:"dlig" 1}
.pg{width:8.5in;height:11in;position:relative;overflow:hidden;break-after:page;padding:.55in .65in .75in;background:#fff}.pg:last-child{break-after:auto}
.por{background:#15172B;color:#F0EEF7;margin:-.55in -.65in 0;padding:.45in .65in 0;height:6.1in;position:relative;border-bottom-right-radius:1.3in}
.mk{display:flex;align-items:center;justify-content:space-between}.mk div{display:flex;align-items:center;gap:10pt;font:600 16pt "Sole Ola"}.mk img{width:40pt;height:40pt;border-radius:10pt;background:#fff;padding:3pt}.mk span{font-weight:500;color:#C9C7DE}
.por .c{display:grid;grid-template-columns:3.35in 3.7in;gap:.15in;align-items:center;height:5in}.por h1{font-size:35pt}.por .l{font:600 14.5pt/1.3 "Sole Ola";color:#F5A03A;margin-top:13pt}.por .p{margin-top:12pt}.por svg{width:3.85in;height:4.35in}
.ph{overflow:hidden;background:#fff;border-radius:18pt 70pt 18pt 18pt;height:4.2in;padding:.16in;display:grid;place-items:center}.bajo .ph{height:3.9in}.ph img{max-width:100%;max-height:100%;width:auto;height:auto;display:block}.caps{display:flex;flex-wrap:wrap;gap:5pt;margin-top:15pt}.caps b{background:#6FB8A0;color:#0c1f19;border-radius:99px;padding:4pt 11pt}
.it{font-size:12pt;margin:.3in 0 .26in}.tr{display:grid;grid-template-columns:repeat(3,1fr);gap:.28in}.tr div{border-top:3pt solid #F5A03A;padding-top:9pt}.tr h3{font-size:15pt;margin-bottom:4pt}
.cab{display:flex;justify-content:space-between;align-items:center;border-bottom:1.5pt solid #15172B;padding-bottom:9pt;margin-bottom:15pt}.cab .t{font-size:12.5pt;display:flex;align-items:center;gap:8pt}.cab img{width:25pt;height:25pt}
h2{font-size:19pt;margin-bottom:9pt}.f2{display:grid;grid-template-columns:3.45in 1fr;gap:.24in;align-items:center;margin-bottom:.16in}.pr{width:100%;display:block;background:#15172B;border-radius:14pt;padding:6pt}.nu circle{fill:#fff;stroke:#1D2038;stroke-width:2}.nu text{fill:#15172B;font:700 18px Figtree;text-anchor:middle}
ol{list-style:none;counter-reset:l}ol li{counter-increment:l;display:grid;grid-template-columns:21pt 1fr;margin-bottom:4.5pt;font-size:9.7pt;line-height:1.32}ol li::before{content:counter(l);width:15pt;height:15pt;border-radius:50%;background:#F5A03A;font-weight:700;font-size:8.6pt;display:grid;place-items:center}
table{width:100%;border-collapse:collapse;font-size:9.9pt;font-variant-numeric:tabular-nums}td,th{text-align:left;padding:3.7pt 7pt;border-bottom:.6pt solid #cfccdf;vertical-align:top}thead th{background:#23264A;color:#fff;font:600 11.5pt "Sole Ola";border:0}thead small{display:block;font:500 8pt Figtree;color:#C9C7DE}thead td{background:#23264A;border:0;color:#fff;font:600 11.5pt "Sole Ola"}tbody th{width:32%;font-weight:700}.b{margin-bottom:.1in}.bajo .por{height:5.35in}.bajo .por .c{height:4.4in}.bajo .por svg{height:4in}.bajo .it{margin:.22in 0 .2in}.bajo .dos li{padding-top:3pt;padding-bottom:3pt}
.dos{display:grid;grid-template-columns:1fr 1fr;gap:.35in}.dos h3{font-size:14pt;margin-bottom:6pt}.dos li{padding:4pt 0 4pt 15pt;border-top:.6pt solid #cfccdf;position:relative;list-style:none}.dos li::before{content:"";position:absolute;left:1pt;top:9pt;width:6pt;height:6pt;border-radius:50%;background:#6FB8A0}
.ad{display:grid;grid-template-columns:1fr 1fr;gap:.24in .4in}.ad h3{font-size:14.5pt;color:#B4570B;margin-bottom:5pt}.ad dt{font-weight:700;border-top:.6pt solid #cfccdf;padding-top:5pt}.ad dd{padding-bottom:5pt;line-height:1.35}
.no{font-size:8.8pt;color:#4A4D6B;margin-top:.14in}.pie{position:absolute;left:.65in;right:.65in;bottom:.36in;display:flex;justify-content:space-between;font-size:9pt;border-top:.8pt solid #cfccdf;padding-top:7pt}.pie b{color:#B4570B}`;
const u = (t) => t.replace("solares", 'solar<b class="u">es</b>');
const pie = (n, t) => `<div class="pie"><b>www.gruposole.com.co</b><span>Página ${n} de ${t}</span></div>`;
const cab = (e) => `<div class="cab"><div class="t"><img src="/assets/calentadores/panda.webp" alt="" style="object-fit:contain">${e.nombre}</div><span>Ficha técnica</span></div>`;
mkdirSync(new URL("../dist-fichas/", import.meta.url), { recursive: true });
const lista = [];
for (const e of EQUIPOS) {
  const n = e.adic ? 3 : 2, varias = e.refs.length > 1;
  const dos = `<div class="dos"><div><h3>Incluye</h3><ul>${e.incluye.map((x) => `<li>${x}</li>`).join("")}</ul></div>${e.opcional ? `<div><h3>Opcional</h3><ul>${e.opcional.map((x) => `<li>${x}</li>`).join("")}</ul></div>` : `<div><h3>Usos</h3><ul>${e.para.replace(/\.$/, "").split(/, | y /).map((x) => `<li>${x[0].toUpperCase() + x.slice(1)}</li>`).join("")}</ul></div>`}</div>`;
  const nota = `<p class="no">Medidas nominales del fabricante; pueden cambiar según el lote y se confirman en la cotización. Garantía de ${GARANTIA}. La instalación debe hacerla personal capacitado.</p>`;
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><title>Ficha técnica: ${e.nombre} | Grupo SOLE</title><style>${css}</style><body>
<div class="pg${e.adic ? "" : " bajo"}"><div class="por"><div class="mk"><div><img src="/assets/inicio/logo.png" alt="">Grupo SOLE</div><span>Ficha técnica</span></div><div class="c"><div><h1>${e.nombre}</h1><p class="l">${e.lema}</p><div class="caps">${(e.id === "baja" ? ["40 a 600 L por módulo"] : e.caps).map((c) => `<b>${c}</b>`).join("")}</div></div><div class="ph"><img src="/assets/calentadores/${e.foto}.webp" alt=""></div></div></div>
<p class="it">${e.intro}</p><div class="tr">${e.puntos.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>${e.adic ? "" : `<p class="it"><b>Recomendado para:</b> ${e.para[0].toLowerCase() + e.para.slice(1)}</p>${dos}`}${pie(1, n)}</div>
<div class="pg">${cab(e)}<h2>Cómo funci<b class="u">on</b>a</h2><div class="f2">${principio(e.dib)}<ol>${e.pasos.map(([t, d]) => `<li><span><b>${t}.</b> ${d}</span></li>`).join("")}</ol></div>
<h2>Dat<b class="u">os</b> técnic<b class="u">os</b></h2><table class="b">${varias ? `<thead><tr><td></td>${e.caps.map((c, i) => `<th>${c}<small>${e.refs[i]}</small></th>`).join("")}</tr></thead>` : ""}<tbody>${e.tabla.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((d) => `<td>${d}</td>`).join("")}</tr>`).join("")}${e.comun.map(([k, d]) => `<tr><th>${k}</th><td colspan="${e.refs.length || 1}">${d}</td></tr>`).join("")}</tbody></table>${e.adic ? nota : ""}${pie(2, n)}</div>
${e.adic ? `<div class="pg">${cab(e)}<h2>Lo que se necesita para instalarlo</h2><div class="ad" style="margin-bottom:.3in">${e.adic.map(([t, l]) => `<div>${e.adic.length > 1 ? `<h3>${t}</h3>` : ""}<dl>${l.map(([k, d]) => `<dt>${k}</dt><dd>${d}</dd>`).join("")}</dl></div>`).join("")}</div>${dos}${pie(3, n)}</div>` : ""}</body></html>`;
  const final = e.adic ? html : html.replace(pie(2, n), `${nota}${pie(2, n)}`);
  writeFileSync(new URL(`../dist-fichas/${e.id}.html`, import.meta.url), final);
  lista.push([e.id, e.pdf]);
}
writeFileSync(new URL("../dist-fichas/lista.json", import.meta.url), JSON.stringify(lista));
