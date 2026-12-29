// Dibujos propios de la línea de calentadores: equipos con el logo SOLE y principios de funcionamiento (SVG).
const PANDA = "/assets/calentadores/panda.webp";
// Sello del panda: la marca visible en todos los equipos
const sello = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF7E4" stroke="#1D2038" stroke-width="${(r * 0.07).toFixed(1)}"/><image href="${PANDA}" x="${x - r * 0.7}" y="${y - r * 0.78}" width="${r * 1.4}" height="${r * 1.5}"/>`;
let n = 0;
const T = "#1D2038", CR = "#FFF4DA", AZ = "#58A9E0", RO = "#F0643C", CO = "#D98A4E", GR = "#9AA3BD", ME = "#6FB8A0", SO = "#F5A03A";

const defs = (k) => `<defs>
<linearGradient id="ac${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AEB5C8"/><stop offset=".22" stop-color="#FBFCFE"/><stop offset=".5" stop-color="#D3D8E4"/><stop offset="1" stop-color="#7D869F"/></linearGradient>
<linearGradient id="tu${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0D1436"/><stop offset=".3" stop-color="#3E64C8"/><stop offset=".45" stop-color="#A9C4FF"/><stop offset=".6" stop-color="#253F94"/><stop offset="1" stop-color="#0A0F2A"/></linearGradient>
<linearGradient id="th${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1436"/><stop offset=".3" stop-color="#3E64C8"/><stop offset=".45" stop-color="#A9C4FF"/><stop offset=".6" stop-color="#253F94"/><stop offset="1" stop-color="#0A0F2A"/></linearGradient></defs>`;

/** Vista frontal del equipo. tipo: presurizado | gravedad | precalentado | heatpipe | baja */
export function equipo(tipo, tubos = 20, alt = "") {
  const k = `e${++n}`;
  const paso = tipo === "baja" ? 15 : 17;
  let s = "", W, H = 470;
  if (tipo === "baja") {
    // colector sin presión: múltiple central y tubos horizontales a ambos lados
    const f = Math.max(8, Math.round(tubos / 2));
    W = 620; const y0 = 60, h = f * 28;
    s += `<rect x="24" y="${y0 - 6}" width="12" height="${h + 14}" rx="4" fill="${GR}"/><rect x="584" y="${y0 - 6}" width="12" height="${h + 14}" rx="4" fill="${GR}"/>`;
    for (let i = 0; i < f; i++) s += `<rect x="30" y="${y0 + i * 28}" width="560" height="20" rx="10" fill="url(#th${k})"/>`;
    s += `<rect x="262" y="${y0 - 24}" width="96" height="${h + 48}" rx="12" fill="url(#ac${k})" stroke="${T}" stroke-width="2"/>${sello(310, y0 + h / 2, 40)}
    <rect x="296" y="${y0 - 44}" width="28" height="22" rx="4" fill="#B7793F"/><rect x="296" y="${y0 + h + 22}" width="28" height="22" rx="4" fill="#B7793F"/>`;
    H = y0 + h + 60;
  } else {
    const an = tubos * paso; W = an + 110; const x0 = 55, hp = tipo === "heatpipe";
    const ty = hp ? 34 : 92, th = hp ? 46 : 108, by = 424;
    // soporte
    s += `<path d="M${x0 + 6} ${ty + th}V${by + 14}M${x0 + an - 6} ${ty + th}V${by + 14}" stroke="${GR}" stroke-width="9"/><path d="M${x0 + 8} ${by - 40}L${x0 + an - 8} ${ty + th + 50}M${x0 + an - 8} ${by - 40}L${x0 + 8} ${ty + th + 50}" stroke="#6B748F" stroke-width="5"/>`;
    for (let i = 0; i < tubos; i++) s += `<rect x="${x0 + i * paso + 2}" y="${ty + th - 8}" width="${paso - 4}" height="${by - ty - th + 8}" rx="6" fill="url(#tu${k})"/>`;
    if (tipo === "presurizado" || hp) for (let i = 0; i < tubos; i++) s += `<rect x="${x0 + i * paso + 1}" y="${by - 16}" width="${paso - 2}" height="18" rx="4" fill="#11131F"/>`;
    s += `<rect x="${x0 - 14}" y="${by}" width="${an + 28}" height="12" rx="4" fill="url(#ac${k})" stroke="${T}" stroke-width="1.5"/>`;
    s += `<path d="M${x0 - 8} ${by + 12}l-10 16h26zM${x0 + an + 8} ${by + 12}l10 16h-26z" fill="#6B748F"/>`;
    if (tipo === "gravedad" || tipo === "precalentado") {
      const ax = x0 + an - 66;
      s += `<rect x="${ax + 18}" y="66" width="10" height="30" fill="${GR}"/><rect x="${ax}" y="14" width="46" height="60" rx="7" fill="url(#ac${k})" stroke="${T}" stroke-width="2"/><path d="M${ax + 46} 34h16v-8" fill="none" stroke="${GR}" stroke-width="6"/><path d="M${x0 + 26} 94V44" stroke="${GR}" stroke-width="7"/>`;
    }
    if (tipo === "presurizado") s += `<path d="M${x0 + an - 40} 94V74h16" fill="none" stroke="#C9953F" stroke-width="10"/><rect x="${x0 + an - 48}" y="58" width="16" height="20" rx="3" fill="#C9953F"/><rect x="${x0 + an - 51}" y="52" width="22" height="7" rx="3" fill="#D81E45"/>`;
    s += `<rect x="${x0 - 28}" y="${ty}" width="${an + 56}" height="${th}" rx="${hp ? 10 : 22}" fill="url(#ac${k})" stroke="${T}" stroke-width="2.5"/>`;
    if (!hp) s += `<path d="M${x0 - 10} ${ty + 2}v${th - 4}M${x0 + an + 10} ${ty + 2}v${th - 4}" stroke="${T}" stroke-opacity=".35" stroke-width="2"/>`;
    else s += `<rect x="${x0 - 44}" y="${ty + 14}" width="18" height="16" rx="3" fill="#B7793F"/><rect x="${x0 + an + 26}" y="${ty + 14}" width="18" height="16" rx="3" fill="#B7793F"/>`;
    const sr = hp ? 19 : 43;
    if (tipo === "precalentado") {
      const cw = Math.min(150, an * 0.42);
      s += `${sello(x0 + an - 50, ty + th / 2, sr)}<rect x="${x0}" y="${ty + 16}" width="${cw}" height="${th - 32}" rx="10" fill="#5B2A24"/>`;
      for (let i = 0; i < Math.floor((cw - 18) / 13); i++) s += `<ellipse cx="${x0 + 15 + i * 13}" cy="${ty + th / 2}" rx="7" ry="${th / 2 - 23}" fill="none" stroke="#E4E8F2" stroke-width="5"/>`;
    } else s += sello(x0 + an / 2, ty + th / 2, sr);
  }
  return `<svg class="eq" viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}">${defs(k)}${s}</svg>`;
}

const num = (i, x, y) => `<g class="nu"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y + 6}">${i}</text></g>`;
const sol = (x = 84, y = 78) => `<circle cx="${x}" cy="${y}" r="58" fill="${SO}" opacity=".2"/><circle cx="${x}" cy="${y}" r="38" fill="${SO}"/>`;
const fl = (d, c, w = 7, cls = "f") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" class="${cls}"/>`;
const cano = (d, c = "#47508A", w = 16) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const ducha = (x, y) => `<path d="M${x} ${y}v14h-20" fill="none" stroke="${GR}" stroke-width="9"/><path d="M${x - 40} ${y + 26}q20 -24 40 0z" fill="${GR}"/><g class="got" stroke="${AZ}" stroke-width="4" stroke-linecap="round"><path d="M${x - 34} ${y + 38}v12M${x - 20} ${y + 42}v12M${x - 6} ${y + 38}v12"/></g>`;
const caja = (vb, s, alt) => `<svg class="pr" viewBox="0 0 ${vb}" role="img" aria-label="${alt}">${s}</svg>`;
const rayos = `<g class="ray" stroke="${SO}" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 14"><path d="M126 118L190 254"/><path d="M144 104L250 214"/><path d="M152 86L312 172"/></g>`;

function lateral(tipo) {
  const g = tipo !== "presurizado";
  let s = sol() + rayos;
  s += `<path d="M452 206L520 420M430 214L330 420M112 420H560" stroke="#6B748F" stroke-width="9" fill="none"/><path d="M360 218L96 398" stroke="#6B748F" stroke-width="9"/>`;
  // tubo de vacío
  s += `<path d="M404 160L112 364" stroke="#8FB4F2" stroke-opacity=".35" stroke-width="50" stroke-linecap="round"/><path d="M404 160L112 364" stroke="#101A48" stroke-width="36" stroke-linecap="round"/>`;
  // tanque en corte
  s += `<circle cx="440" cy="138" r="86" fill="#C9CFDD"/><circle cx="440" cy="138" r="82" fill="#E9C98A"/><circle cx="440" cy="138" r="64" fill="#F2A07A"/><path d="M380 160a64 64 0 0 0 120 0q-30 -12 -60 0t-60 0z" fill="#7FB6E0"/>`;
  if (!g) {
    s += cano("M438 136L126 354", CO, 9) + `<path d="M446 130L414 153" stroke="${CO}" stroke-width="20" stroke-linecap="round"/>`;
    s += fl("M136 338L404 151", RO, 5) + fl("M412 162L142 351", AZ, 4, "f lento");
    s += cano("M600 372H470V200", "#2F6FA8") + fl("M600 372H470V200", "#BFE3FF", 5) + cano("M470 80V34H604V60", "#B8472A") + fl("M470 80V34H604V60", "#FFD0B8", 5) + ducha(604, 60);
    s += `<path d="M424 58V36" stroke="#C9953F" stroke-width="12"/><rect x="412" y="18" width="24" height="20" rx="4" fill="#C9953F"/><rect x="408" y="10" width="32" height="9" rx="4" fill="#D81E45"/>`;
    s += num(1, 226, 246) + num(2, 300, 262) + num(3, 440, 160) + num(4, 566, 396) + num(5, 386, 28) + num(6, 540, 58);
  } else {
    s += fl("M130 344L410 148", RO, 7) + fl("M418 170L134 368", AZ, 7) + `<g class="gira" stroke="${RO}" stroke-width="5" fill="none"><path d="M416 122q24 -30 50 0" stroke-linecap="round"/></g>`;
    s += cano("M414 78V60", GR, 10) + `<rect x="380" y="4" width="68" height="58" rx="8" fill="#C9CFDD" stroke="${T}" stroke-width="2"/><rect x="386" y="28" width="56" height="28" rx="4" fill="${AZ}"/><circle cx="430" cy="27" r="7" fill="#D81E45"/><path d="M448 24H470" stroke="#C9953F" stroke-width="6"/>`;
    s += cano("M610 128V22H470", "#2F6FA8", 12) + fl("M610 128V22H470", "#BFE3FF", 4) + `<rect x="566" y="128" width="78" height="70" rx="8" fill="#2C4C86"/><rect x="572" y="150" width="66" height="42" rx="4" fill="${AZ}"/>`;
    s += cano("M480 206V300H604V320", "#B8472A") + fl("M480 206V300H604V320", "#FFD0B8", 5) + ducha(604, 320) + cano("M484 66V20", GR, 8);
    s += num(1, 226, 246) + num(2, 300, 262) + num(3, 440, 138) + num(4, 354, 40) + num(5, 540, 166) + num(6, 540, 326);
  }
  return caja("660 440", s, g ? "Corte de un calentador solar por gravedad: el agua circula por los tubos y sube caliente al tanque" : "Corte de un calentador solar presurizado: el heat pipe lleva el calor del tubo de vacío al tanque");
}

function serpentin() {
  let s = sol(70, 70), k = `s${++n}`;
  s += `<defs><linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="0" y1="212" x2="0" y2="128"><stop offset="0" stop-color="${AZ}"/><stop offset="1" stop-color="#E23B22"/></linearGradient></defs>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${176 + i * 24}" y="222" width="18" height="180" rx="8" fill="#101A48" stroke="#5E7FCB" stroke-width="2"/>` + fl(`M${185 + i * 24} 390V240`, RO, 4);
  s += `<rect x="140" y="98" width="360" height="132" rx="34" fill="#E9C98A" stroke="#C9CFDD" stroke-width="5"/><rect x="156" y="112" width="328" height="104" rx="22" fill="#F0B08A"/>`;
  const S = "M470 230V204H180a8 8 0 0 1 0 -16H462a8 8 0 0 0 0 -16H180a8 8 0 0 1 0 -16H462a8 8 0 0 0 0 -16H180V122";
  s += `<path d="${S}" fill="none" stroke="#fff" stroke-width="13"/><path d="${S}" fill="none" stroke="url(#${k})" stroke-width="9"/>` + fl(S, "#fff", 3);
  s += cano("M620 380V262H470V230", "#2F6FA8", 14) + fl("M620 380V262H470V230", "#BFE3FF", 4) + cano("M180 122V74H112V288H70V300", "#B8472A", 14) + fl("M180 122V74H112V288H70V300", "#FFD0B8", 4) + ducha(70, 300);
  s += cano("M424 98V74", GR, 10) + `<rect x="392" y="18" width="66" height="58" rx="8" fill="#C9CFDD"/><rect x="398" y="42" width="54" height="28" rx="4" fill="${AZ}"/>` + cano("M620 262V34H458", "#2F6FA8", 8) + `<path d="M596 380h48l-24 -26z" fill="${GR}"/>` + cano("M240 98V50", GR, 8);
  s += num(1, 330, 330) + num(2, 520, 130) + num(3, 330, 172) + num(4, 566, 240) + num(5, 84, 200) + num(6, 490, 46);
  return caja("660 420", s, "Calentador precalentado: el agua de la red pasa por un serpentín dentro del tanque caliente");
}

function sistema(baja) {
  let s = sol(70, 60);
  // colector inclinado
  s += `<g transform="translate(60 330) rotate(-34)">`;
  for (let i = 0; i < 5; i++) s += `<rect x="0" y="${-i * 19}" width="190" height="13" rx="6" fill="#101A48" stroke="#5E7FCB" stroke-width="2"/>`;
  s += `<rect x="186" y="-86" width="28" height="108" rx="8" fill="#C9CFDD" stroke="${T}" stroke-width="2"/></g><path d="M52 372H330" stroke="#6B748F" stroke-width="8"/><path d="M238 216V370" stroke="#6B748F" stroke-width="8"/>`;
  s += `<g class="ray" stroke="${SO}" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 14"><path d="M90 114L110 212"/><path d="M116 98L156 180"/></g>`;
  // tanque
  s += `<rect x="452" y="${baja ? 86 : 70}" width="122" height="${baja ? 262 : 278}" rx="${baja ? 8 : 34}" fill="#E9C98A" stroke="#C9CFDD" stroke-width="5"/><rect x="466" y="${baja ? 130 : 86}" width="94" height="${baja ? 204 : 246}" rx="${baja ? 4 : 24}" fill="#F0A07A"/><rect x="466" y="250" width="94" height="${baja ? 84 : 82}" rx="${baja ? 4 : 20}" fill="#7FB6E0"/>`;
  const ida = baja ? "M179 150V96H400V146H466" : "M179 150V44H400V190H474", vue = baja ? "M466 312H300V262H240V236" : "M474 306H300V262H240V236";
  s += cano(ida, "#B8472A", 13) + fl(ida, "#FFD0B8", 4) + cano(vue, "#2F6FA8", 13) + fl(vue, "#BFE3FF", 4);
  if (!baja) s += `<path d="M470 190H548q12 0 12 12t-12 12H486q-12 0 -12 12t12 12H548q12 0 12 12t-12 12H486q-12 0 -12 12t12 12H548V306H470" fill="none" stroke="${CO}" stroke-width="8"/>`;
  s += `<g class="bom"><circle cx="372" cy="${baja ? 312 : 306}" r="20" fill="${ME}" stroke="${T}" stroke-width="3"/><path d="M364 ${baja ? 300 : 294}l-0 24 l-8 -12z" transform="translate(6 0)" fill="${T}"/></g>`;
  if (!baja) s += `<path d="M330 306V346" stroke="#47508A" stroke-width="8"/><ellipse cx="330" cy="366" rx="20" ry="24" fill="#D9694F" stroke="${T}" stroke-width="2"/><path d="M300 262V240" stroke="#C9953F" stroke-width="10"/><rect x="290" y="222" width="20" height="18" rx="4" fill="#C9953F"/><rect x="171" y="24" width="16" height="20" rx="4" fill="#C9953F"/>`;
  else s += cano("M513 86V44", GR, 9) + `<circle cx="540" cy="134" r="10" fill="#D81E45"/><path d="M540 128L586 116" stroke="#C9953F" stroke-width="6"/>` + cano("M640 116H586", "#2F6FA8", 10);
  s += `<rect x="330" y="${baja ? 172 : 150}" width="54" height="42" rx="6" fill="#23264A" stroke="${ME}" stroke-width="3"/><path d="M340 ${baja ? 186 : 164}h34M340 ${baja ? 198 : 176}h20" stroke="${ME}" stroke-width="4"/><path d="M357 ${baja ? 214 : 192}V286" stroke="${ME}" stroke-width="2" stroke-dasharray="5 5"/>`;
  s += (baja ? "" : cano("M640 350H513V340", "#2F6FA8", 13) + fl("M640 350H513V340", "#BFE3FF", 4));
  s += cano(baja ? "M574 316H622V330" : "M513 70V40H622V60", "#B8472A", 13) + ducha(622, baja ? 330 : 60);
  if (baja) s += num(1, 130, 292) + num(2, 300, 70) + num(3, 513, 226) + num(4, 372, 350) + num(5, 306, 192) + num(6, 604, 90);
  else s += num(1, 130, 292) + num(2, 230, 28) + num(3, 594, 226) + num(4, 404, 334) + num(5, 306, 170) + num(6, 292, 366) + num(7, 264, 226);
  return caja("660 410", s, baja ? "Colector sin presión conectado a un tanque abierto" : "Colector heat pipe conectado a un tanque con serpentín, bomba, controlador y vaso de expansión");
}

export function piscina() {
  let s = sol(80, 66) + `<path d="M300 176L470 76L652 176V206H300z" fill="#8C4A3C"/><rect x="322" y="200" width="310" height="176" fill="#2C3060"/><rect x="560" y="286" width="46" height="90" rx="4" fill="#15172B"/><path d="M296 182L470 78L656 182" fill="none" stroke="#C9CFDD" stroke-width="8" stroke-linejoin="round"/>`;
  s += `<g class="ray" stroke="${SO}" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 14"><path d="M136 78L372 118"/><path d="M130 98L350 150"/></g>`;
  s += `<path d="M330 176L452 104L492 104L614 176z" fill="#0B0D18" stroke="${GR}" stroke-width="3"/>`;
  for (let i = 1; i < 12; i++) s += `<path d="M${330 + i * 23.7} 175L${452 + i * 3.3} 105" stroke="#3B4270" stroke-width="2"/>`;
  s += sello(472, 146, 22);
  s += `<path d="M20 376H652V410H20z" fill="#3A3F6B"/><path d="M36 372H262V404q-60 -2 -112 -2T36 396z" fill="#2B83C6"/><path d="M36 372q14 -9 28 0t28 0t28 0t28 0t28 0t28 0t28 0t30 0" fill="none" stroke="#BFE3FF" stroke-width="5" class="ola"/>`;
  const f = "M232 388V330H372V176", c = "M612 176V232H290V304H70V368";
  s += cano(c, "#B8472A", 12) + fl(c, "#FFD0B8", 4) + cano(f, "#2F6FA8", 12) + fl(f, "#BFE3FF", 4);
  s += `<circle cx="276" cy="330" r="20" fill="${ME}" stroke="${T}" stroke-width="3"/><path d="M270 319v22l14 -11z" fill="${T}"/><rect x="318" y="304" width="34" height="50" rx="14" fill="${SO}" stroke="${T}" stroke-width="2"/><rect x="430" y="262" width="60" height="46" rx="6" fill="#15172B" stroke="${ME}" stroke-width="3"/><path d="M442 278h36M442 291h22" stroke="${ME}" stroke-width="4"/>`;
  s += num(1, 562, 122) + num(2, 372, 260) + num(3, 276, 366) + num(4, 335, 288) + num(5, 510, 285) + num(6, 180, 304) + num(7, 110, 390);
  return caja("660 414", s, "Piscina climatizada con colectores solares de polipropileno en el techo");
}

/** Colector de polipropileno para piscina */
export function colectorPP() {
  let s = `<defs><linearGradient id="pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A5070"/><stop offset=".35" stop-color="#14162A"/><stop offset="1" stop-color="#2A2E4A"/></linearGradient></defs><rect x="60" y="46" width="300" height="340" rx="6" fill="url(#pp)" stroke="#6B748F" stroke-width="2"/>`;
  for (let i = 1; i < 30; i++) s += `<path d="M${60 + i * 10} 48V384" stroke="#07080F" stroke-width="2.4"/><path d="M${62.5 + i * 10} 48V384" stroke="#555C82" stroke-width="1"/>`;
  s += [36, 376].map((y) => `<rect x="30" y="${y}" width="360" height="24" rx="12" fill="#0D0F1C" stroke="#7D86A8" stroke-width="2"/>`).join("") + sello(210, 216, 62);
  return `<svg class="eq" viewBox="0 0 420 430" role="img" aria-label="Colector solar de polipropileno para piscina">${s}</svg>`;
}

export const principio = (t) => (t === "presurizado" || t === "gravedad" ? lateral(t) : t === "precalentado" ? serpentin() : sistema(t === "baja"));

/* Símbolos de válvulas (norma de planos hidráulicos, simplificados) */
const v = (s) => `<svg class="va" viewBox="0 0 120 84" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${s}</g></svg>`;
const cuerpo = `<path d="M4 54h22M94 54h22M26 38v32l68 -32v32z"/>`;
export const VALV = {
  alivio: v(`<path d="M44 80l-14 -28h28zM44 52l34 -16v32z"/><path d="M44 80M78 52h30"/><path d="M44 52V12M34 20l20 6M34 30l20 6M34 40l20 6"/>`),
  mezcla: v(`<path d="M4 34h22M94 34h22M26 18v32l34 -16zM94 18v32l-34 -16zM60 34l-16 32h32zM60 66v14"/><circle cx="60" cy="12" r="8"/><path d="M60 20v14"/>`),
  cheque: v(`<path d="M4 44h26M90 44h26M30 24v40M30 24l60 40M90 24v40"/><path d="M42 12h34M68 5l8 7l-8 7"/>`),
  corte: v(`${cuerpo}<circle cx="60" cy="54" r="9" fill="currentColor"/><path d="M60 45V20M42 20h36"/>`),
  solenoide: v(`${cuerpo}<path d="M60 54V32"/><rect x="44" y="8" width="32" height="24"/><path d="M50 26l20 -12"/>`),
  flotador: v(`<path d="M6 24h34M40 10v28l24 -14zM64 24l34 24"/><circle cx="104" cy="54" r="11"/><path d="M52 74q8 -7 16 0t16 0t16 0t16 0"/>`),
  purga: v(`<path d="M4 72h112M60 72V54M44 54h32V24q-16 -14 -32 0z"/><path d="M60 14V4M52 8l8 -6l8 6"/>`),
  reductora: v(`${cuerpo}<path d="M60 54V28M40 28q20 -26 40 0zM80 28h20v26"/>`),
  vacio: v(`<path d="M4 70h112M60 70V44M40 44h40M46 44V20h28v24"/><path d="M60 4v14M52 12l8 8l8 -8"/>`),
};
