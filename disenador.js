/* Diseñador de productos: arma la tapa en un lienzo y la muestra en 3D. */

/* ---------- Opciones ---------- */
const FORMAS = {
  'porta-titulos': { medida:[2.30,3.17], grosor:.17, tamanos:{ A4:[2.30,3.17], A3:[3.17,4.40], A5:[1.68,2.30], Oficio:[2.36,3.50], Carta:[2.36,3.00] }, orientacion:true, material:true, dos:true, colores:['Azul marino','Negro','Vino','Verde','Blanco'] },
  'agendas': { medida:[1.50,2.15], grosor:.30, modelos:['Aún no sé','71272','71273','71274','71275','71276','71277','71222'], broche:'fijo', colores:['Café','Negro','Azul','Verde','Vino','Gris','Rosado','Morado','Beige'] },
  'carpetas-ejecutivas': { medida:[2.50,3.30], grosor:.18, cierre:true, dos:true, colores:['Camel','Negro','Azul marino','Vino'] },
  'porta-menus': { medida:[2.40,3.20], grosor:.20, hojas:['2','4','6','8','10','12','14','16','Más de 16'], colores:['Camel','Negro','Vino'] },
  'porta-cuentas': { medida:[1.28,2.30], grosor:.11, uso:['Porta cuentas','Carta de vinos'], dos:true, colores:['Negro','Azul marino','Café'] },
  'portafotos': { medida:[2.30,3.17], grosor:.15, orientacion:true, material:true, colores:['Azul marino','Negro','Vino','Verde'] }
};
const ACABADOS = {
  'Dorado':  { c:'#f2b440', m:.62, r:.3, muestra:'linear-gradient(120deg,#a8700f,#f8d987 45%,#c98a1d)' },
  'Plateado':{ c:'#e4e8eb', m:.55, r:.3, muestra:'linear-gradient(120deg,#8b9297,#fafcfd 45%,#a3abb0)' },
  'Blanco':  { c:'#f6f4ee', m:0, r:.6,  muestra:'#fff' },
  'Negro':   { c:'#141416', m:0, r:.5,  muestra:'#1d1d20' },
  'Relieve': { hundido:true, m:0, r:.5, muestra:'linear-gradient(135deg,#6d7f7a,#b9c8c3)' }
};
const LETRAS = { 'Clásica':'400 100px "Young Serif"', 'Imperial':'600 100px Cinzel', 'Cursiva':'400 100px "Great Vibes"', 'Moderna':'700 100px "Hanken Grotesk"' };
const COSTURAS = { 'Del mismo tono':'', 'Blanca':'#efece4', 'Beige':'#cfa873' };
const POSICIONES = ['Arriba','Centro','Abajo','Esquina'];
const IDEAS = {
  'Graduación': { p:'porta-titulos', c:'Azul marino', a:'Dorado', f:'Imperial', sim:'Birrete', pos:'Centro', ej:['Unidad Educativa','Promoción 2027','Nombre del graduado'] },
  'Restaurante':{ p:'porta-menus', c:'Camel', a:'Plateado', f:'Moderna', sim:'Cubiertos', pos:'Centro', ej:['Tu restaurante','Carta',''] },
  'Empresa':    { p:'carpetas-ejecutivas', c:'Negro', a:'Blanco', f:'Moderna', sim:'Edificio', pos:'Arriba', ej:['Tu empresa','Capacitación 2027',''] },
  'Regalo':     { p:'agendas', c:'Café', a:'Dorado', f:'Cursiva', sim:'', pos:'Esquina', ej:['','','Tu nombre'] }
};
const sinEjemplo = ({ ej, p, ...r }) => r;
const PUNTO_DE_PARTIDA = { 'porta-titulos':sinEjemplo(IDEAS['Graduación']), 'agendas':sinEjemplo(IDEAS.Regalo), 'carpetas-ejecutivas':sinEjemplo(IDEAS.Empresa), 'porta-menus':sinEjemplo(IDEAS.Restaurante),
  'porta-cuentas':{ c:'Negro', a:'Blanco', f:'Moderna', sim:'Cubiertos', pos:'Centro' }, 'portafotos':{ c:'Vino', a:'Dorado', f:'Clásica', sim:'Birrete', pos:'Centro' } };
const EJEMPLOS = { 'porta-titulos':IDEAS['Graduación'].ej, 'porta-menus':IDEAS.Restaurante.ej, 'carpetas-ejecutivas':IDEAS.Empresa.ej, 'agendas':IDEAS.Regalo.ej, 'porta-cuentas':['Tu local','',''], 'portafotos':['Mi graduación','2027',''] };

const hojaLaurel = () => { let d = ''; for (const s of [-1,1]) for (let i = 0; i < 8; i++) { const a = (100 + i * 19) * Math.PI / 180, x = 50 + s * Math.cos(a - Math.PI / 2 + .1) * -34, y = 50 - Math.sin(a - Math.PI / 2 + .1) * -34, g = s * (60 - i * 17) * Math.PI / 180, ux = Math.cos(g) * s, uy = Math.sin(g) * s, L = 11, w = 4.5; d += `M${x - ux * L} ${y - uy * L}Q${x - uy * w * 1.6} ${y + ux * w * 1.6} ${x + ux * L} ${y + uy * L}Q${x + uy * w * 1.6} ${y - ux * w * 1.6} ${x - ux * L} ${y - uy * L}z`; } return d; };
const estrella = () => 'M' + Array.from({ length:10 }, (_, i) => { const r = i % 2 ? 18 : 44, a = i * Math.PI / 5 - Math.PI / 2; return `${50 + r * Math.cos(a)} ${50 + r * Math.sin(a)}`; }).join('L') + 'z';
const SIMBOLOS = {
  'Birrete':'M50 20 4 41l46 21 46-21zM24 56v15c0 7 12 13 26 13s26-6 26-13V56L50 68zM88 46v22l-4 12h12l-4-12V44z',
  'Laurel':hojaLaurel(),
  'Libro':'M48 26C38 18 22 17 6 20v54c16-3 32-2 42 6zM52 26c10-8 26-9 42-6v54c-16-3-32-2-42 6z',
  'Cubiertos':'M22 8h5v24h4V8h5v24h4V8h5v30c0 6-4 9-8 11v43h-7V49c-4-2-8-5-8-11zM62 8c12 4 16 20 16 38l-8 6v40h-8z',
  'Taza':'M14 38h58v6c18-3 22 26-2 29-4 9-11 13-20 13H36c-14 0-22-9-22-24zm58 13v15c12-2 10-17 0-15zM28 30c-6-8 6-11 0-21 12 9 1 13 6 21zM46 30c-6-8 6-11 0-21 12 9 1 13 6 21z',
  'Copa':'M12 14h76L54 52v30h18v7H28v-7h18V52zM28 21l8 9h28l8-9z',
  'Balanza':'M47 10h6v8l32 6v6l-32-6v58h18v8H29v-8h18V24l-32 6v-6l32-6zM18 30l14 32H4zM82 30l14 32H68zM4 64h28c-1 9-27 9-28 0zM68 64h28c-1 9-27 9-28 0z',
  'Salud':'M36 8h28v28h28v28H64v28H36V64H8V36h28z',
  'Edificio':'M14 90V34l30-14v70zM50 90V8l36 16v66zM22 42v9h7v-9zM22 58v9h7v-9zM60 28v9h6v-9zM72 28v9h6v-9zM60 46v9h6v-9zM72 46v9h6v-9zM60 64v9h6v-9zM72 64v9h6v-9z',
  'Estrella':estrella()
};

/* ---------- Estado ---------- */
const BASE = { p:'porta-titulos', t:'A4', o:'Vertical', x:'', h:'8', mat:'Cuerina', c:'Azul marino', c2:'', cos:'Del mismo tono', ci:'Con broche', l1:'', l2:'', l3:'', f:'Imperial', a:'Dorado', te:100, pos:'Centro', sim:'Birrete', al:'Como el grabado', tl:100, m:'Por unidad', n:1, dl:[0,0], dt:[0,0] };
const E = { ...BASE };
let cfg, host, logo = null, nombres = [], iNombre = 0, abierto = false, escena = null, pestana = 'producto', montado = false;
const $ = s => host.querySelector(s);
const F = () => FORMAS[E.p];
const hex = c => c[0] === '#' ? c : cfg.COLORES[c];
const nombreColor = c => c[0] === '#' ? `otro tono, parecido a ${c}` : c.toLowerCase();

const cambiarProducto = p => {
  E.p = p; const f = F(); abierto = false;
  if (E.c[0] !== '#' && !f.colores.includes(E.c)) E.c = f.colores[0];
  if (f.tamanos && !f.tamanos[E.t]) E.t = 'A4';
  if (!f.orientacion) E.o = 'Vertical';
  if (!f.material) E.mat = 'Cuerina';
  if (!f.dos) E.c2 = '';
  const xs = f.modelos || f.uso; E.x = xs ? (xs.includes(E.x) ? E.x : xs[0]) : '';
  E.dl = [0,0]; E.dt = [0,0];
};
const aplicarIdea = n => { Object.assign(E, sinEjemplo(IDEAS[n]), { c2:'', te:100, tl:100 }); cambiarProducto(IDEAS[n].p); };

/* El diseño viaja en el enlace, sin el logo ni la lista de nombres. Al leerlo solo se aceptan valores conocidos. */
const CLAVES = ['p','t','o','x','h','mat','c','c2','cos','ci','l1','l2','l3','f','a','te','pos','sim','al','tl','m','n','dl','dt'];
export const codificar = () => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(CLAVES.map(k => k === 'sim' && logo ? '' : E[k]))))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const decodificar = s => {
  try {
    const v = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0))));
    const d = Object.fromEntries(CLAVES.map((k, i) => [k, v[i]])), f = FORMAS[d.p]; if (!f) return false;
    const uno = (k, lista) => { if (!lista.includes(d[k])) d[k] = BASE[k]; };
    const col = k => { if (!(typeof d[k] === 'string' && (/^#[0-9a-f]{6}$/i.test(d[k]) || cfg.COLORES[d[k]] || (k === 'c2' && !d[k])))) d[k] = k === 'c' ? f.colores[0] : ''; };
    const num = (k, a, b) => { d[k] = Math.min(b, Math.max(a, +d[k] || BASE[k])); };
    uno('t', Object.keys(f.tamanos || { A4:1 })); uno('o',['Vertical','Horizontal']); uno('h', FORMAS['porta-menus'].hojas); uno('mat',['Cuerina','Percalina']);
    uno('cos',Object.keys(COSTURAS)); uno('ci',['Con broche','Sin broche']); uno('f',Object.keys(LETRAS)); uno('a',Object.keys(ACABADOS)); uno('pos',POSICIONES);
    uno('sim',['',...Object.keys(SIMBOLOS)]); uno('al',['Como el grabado','Con sus colores']); uno('m',['Por unidad','Por docena','Por mayor']);
    uno('x', f.modelos || f.uso || ['']); col('c'); col('c2'); num('te',50,160); num('tl',40,200); num('n',1,99999);
    for (const k of ['l1','l2','l3']) d[k] = String(d[k] ?? '').slice(0,60);
    for (const k of ['dl','dt']) d[k] = [0,1].map(i => Math.min(.5, Math.max(-.5, +d[k]?.[i] || 0)));
    Object.assign(E, d); return true;
  } catch { return false; }
};

/* ---------- Dibujo de la tapa ---------- */
const lienzo = (w, h) => Object.assign(document.createElement('canvas'), { width:w, height:h });
const cuero = new Image(); cuero.src = 'img/cuerina.jpg';
const tela = lienzo(12,12); { const t = tela.getContext('2d'); t.fillStyle = '#7d7d7d'; t.fillRect(0,0,12,12); t.fillStyle = '#b5b5b5'; t.fillRect(0,0,6,5); t.fillRect(6,6,6,5); t.fillStyle = '#4b4b4b'; t.fillRect(0,5,6,1); t.fillRect(6,11,6,1); }
const mezcla = (a, b, k) => { const n = s => [1,3,5].map(i => parseInt(s.slice(i, i + 2), 16)), x = n(a), y = n(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join()})`; };
const claro = c => { const [r,g,b] = [1,3,5].map(i => parseInt(c.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 > 140; };
const redondo = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };

const medida = () => { const f = F(); let [w,h] = f.tamanos ? f.tamanos[E.t] : f.medida; if (E.o === 'Horizontal') [w,h] = [h,w]; return [w,h]; };
const lineas = () => {
  const l = [E.l1, E.l2, nombres.length ? nombres[iNombre] : E.l3].map(s => s.trim());
  return l.some(Boolean) ? l : EJEMPLOS[E.p];
};
const esEjemplo = () => ![E.l1, E.l2, E.l3].some(s => s.trim()) && !nombres.length;
const marcas = { logo:null, texto:null };

const partir = (c, s, max) => {
  if (c.measureText(s).width <= max || !s.includes(' ')) return [s];
  const p = s.split(/\s+/); let mejor = null;
  for (let i = 1; i < p.length; i++) { const a = p.slice(0,i).join(' '), b = p.slice(i).join(' '), k = Math.max(c.measureText(a).width, c.measureText(b).width); if (!mejor || k < mejor[0]) mejor = [k,a,b]; }
  return mejor.slice(1);
};
const fuente = px => LETRAS[E.f].replace('100px', px + 'px');

function grabado(W, H) {
  /* Devuelve la capa del texto y la del logo, ya colocadas. */
  const texto = lienzo(W,H), imagen = lienzo(W,H), c = texto.getContext('2d'), g = imagen.getContext('2d');
  const esquina = E.pos === 'Esquina', izq = E.c2 ? W * .23 : 0, ancho = W - izq, u = Math.min(ancho, H), max = ancho * (esquina ? .46 : .78);
  const k = E.te / 100 * (esquina ? .62 : 1) * (E.f === 'Cursiva' ? 1.35 : 1), filas = [];
  lineas().forEach((s, i) => {
    if (!s) return;
    let px = u * [.092,.052,.068][i] * k; c.font = fuente(px);
    for (const r of partir(c, s, max)) { c.font = fuente(px); const real = c.measureText(r).width, q = Math.min(1, max / real); filas.push({ r, px:px * q, w:real * q, alto:px * q * 1.28, aire:0 }); }
    if (filas.length) filas.at(-1).aire = u * .022;
  });
  const altoT = filas.reduce((a, f) => a + f.alto + f.aire, 0);
  let lw = 0, lh = 0; const fig = logo ? logo.color : E.sim ? { width:100, height:100 } : null;
  if (fig) { const lado = u * .3 * E.tl / 100 * (esquina ? .6 : 1), z = Math.min(lado * 1.5 / fig.width, lado / fig.height); lw = fig.width * z; lh = fig.height * z; }
  const aire = fig && altoT ? u * .05 : 0, total = lh + aire + altoT;
  const cy = esquina ? H * .92 - total / 2 : H * { Arriba:.3, Centro:.48, Abajo:.7 }[E.pos], y0 = Math.max(H * .07, Math.min(H * .93 - total, cy - total / 2));
  const cxDe = w => esquina ? W - ancho * .09 - w / 2 : izq + ancho / 2;
  const lx = cxDe(lw) + E.dl[0] * W, ly = y0 + lh / 2 + E.dl[1] * H;
  if (fig) {
    if (logo) g.drawImage(E.al === 'Con sus colores' ? logo.color : logo.mascara, lx - lw / 2, ly - lh / 2, lw, lh);
    else { g.save(); g.translate(lx - lw / 2, ly - lh / 2); g.scale(lw / 100, lh / 100); g.fill(new Path2D(SIMBOLOS[E.sim]), 'evenodd'); g.restore(); }
    marcas.logo = [lx - lw / 2, ly - lh / 2, lw, lh];
  } else marcas.logo = null;
  let y = y0 + lh + aire + E.dt[1] * H, wmax = 0; const ty = y; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const f of filas) { c.font = fuente(f.px); c.fillText(f.r, cxDe(f.w) + E.dt[0] * W, y + f.alto / 2); y += f.alto + f.aire; wmax = Math.max(wmax, f.w); }
  marcas.texto = filas.length ? [cxDe(wmax) + E.dt[0] * W - wmax / 2, ty, wmax, altoT] : null;
  return { texto, imagen, aColor:!!logo && E.al === 'Con sus colores' };
}
const tenir = (capa, color) => { const t = lienzo(capa.width, capa.height), c = t.getContext('2d'); c.drawImage(capa,0,0); c.globalCompositeOperation = 'source-in'; c.fillStyle = color; c.fillRect(0,0,t.width,t.height); return t; };

function tapa() {
  const [w,h] = medida(), esc = 1400 / Math.max(w,h), W = Math.round(w * esc), H = Math.round(h * esc);
  const color = lienzo(W,H), brillo = lienzo(W,H), relieve = lienzo(W,H), c = color.getContext('2d'), b = brillo.getContext('2d'), r = relieve.getContext('2d');
  const base = hex(E.c), hilo = COSTURAS[E.cos] || (claro(base) ? mezcla(base,'#000000',.22) : mezcla(base,'#ffffff',.26)), patron = (x, e) => { const p = x.createPattern(E.mat === 'Percalina' ? tela : cuero, 'repeat'); p.setTransform(new DOMMatrix().scale(E.mat === 'Percalina' ? .8 : e)); return p; };
  c.fillStyle = base; c.fillRect(0,0,W,H);
  const banda = W * .23; if (E.c2) { c.fillStyle = hex(E.c2); c.fillRect(0,0,banda,H); }
  if (cuero.naturalWidth || E.mat === 'Percalina') { c.globalAlpha = .4; c.globalCompositeOperation = 'soft-light'; c.fillStyle = patron(c,.5); c.fillRect(0,0,W,H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; r.fillStyle = patron(r,.5); r.fillRect(0,0,W,H); }
  b.fillStyle = E.mat === 'Percalina' ? 'rgb(0,205,0)' : 'rgb(0,140,0)'; b.fillRect(0,0,W,H);
  const puntada = (x, trazo) => { x.setLineDash([]); x.lineWidth = 9; x.strokeStyle = x === r ? '#3a3a3a' : '#00000030'; trazo(x); x.stroke(); x.lineCap = 'round'; x.setLineDash([13,12]); x.lineWidth = 4.5; x.strokeStyle = x === r ? '#e8e8e8' : hilo; x.stroke(); x.setLineDash([]); };
  for (const x of [c,r]) {
    puntada(x, z => redondo(z, 26, 26, W - 52, H - 52, 16));
    if (E.c2) { x.fillStyle = x === r ? '#101010' : '#00000066'; x.fillRect(banda - 2,0,4,H); puntada(x, z => { z.beginPath(); z.moveTo(banda + 14,0); z.lineTo(banda + 14,H); }); }
  }
  const lisa = lienzo(W,H), lisaR = lienzo(W,H); lisa.getContext('2d').drawImage(color,0,0); lisaR.getContext('2d').drawImage(relieve,0,0);
  const g = grabado(W,H), a = ACABADOS[E.a];
  const estampar = capa => {
    if (a.hundido) {
      c.globalAlpha = claro(base) ? .3 : .5; c.drawImage(tenir(capa,'#ffffff'),0,2.5); c.globalAlpha = 1; c.drawImage(tenir(capa, mezcla(base,'#000000', claro(base) ? .22 : .5)),0,0);
      r.filter = 'blur(2px)'; r.drawImage(tenir(capa,'#000'),0,0); r.filter = 'none';
    } else { c.drawImage(tenir(capa,a.c),0,0); b.drawImage(tenir(capa,`rgb(0,${Math.round(a.r * 255)},${a.m * 255})`),0,0); r.drawImage(tenir(capa,'#5a5a5a'),0,0); }
  };
  estampar(g.texto);
  if (g.aColor) { c.drawImage(g.imagen,0,0); r.drawImage(tenir(g.imagen,'#6a6a6a'),0,0); } else estampar(g.imagen);
  return { W, H, color, brillo, relieve, lisa, lisaR };
}

/* ---------- Dibujo del interior ---------- */
function interiores(W, H) {
  const base = hex(E.c), claroB = claro(base), forro = claroB ? mezcla(base,'#8a8375',.25) : mezcla(base,'#5b6164',.3), piel = claroB ? mezcla(base,'#000000',.1) : mezcla(base,'#000000',.25);
  const par = [lienzo(W,H), lienzo(W,H)], [i,d] = par.map(x => x.getContext('2d'));
  for (const c of [i,d]) { c.fillStyle = forro; c.fillRect(0,0,W,H); c.globalAlpha = .22; c.globalCompositeOperation = 'overlay'; c.fillStyle = c.createPattern(tela,'repeat'); c.fillRect(0,0,W,H); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
  const hoja = (c, x, y, w, h, tono = '#fdfcf8') => { c.save(); c.shadowColor = '#0006'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.fillStyle = tono; c.fillRect(x,y,w,h); c.restore(); };
  const txt = (c, s, x, y, px, f = '"Young Serif"', col = '#2b3a36', al = 'center') => { c.font = `400 ${px}px ${f}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s,x,y); };
  const rayas = (c, x, y, w, n, paso, col = '#c9d2cf') => { c.fillStyle = col; for (let k = 0; k < n; k++) c.fillRect(x, y + k * paso, w, 2); };
  const poli = (c, pts, col) => { c.save(); c.shadowColor = '#0007'; c.shadowBlur = 12; c.fillStyle = col; c.beginPath(); pts.forEach(([x,y], k) => c[k ? 'lineTo' : 'moveTo'](x * W, y * H)); c.closePath(); c.fill(); c.restore(); c.save(); c.setLineDash([9,8]); c.lineWidth = 3; c.strokeStyle = claroB ? '#0003' : '#fff5'; c.stroke(); c.restore(); };
  const plastico = (c, x, y, w, h) => { const g = c.createLinearGradient(x,y,x + w,y + h); g.addColorStop(0,'#ffffff50'); g.addColorStop(.3,'#ffffff08'); g.addColorStop(.55,'#ffffff38'); g.addColorStop(.62,'#ffffff05'); g.addColorStop(1,'#ffffff20'); c.fillStyle = g; c.fillRect(x,y,w,h); c.strokeStyle = '#ffffff80'; c.lineWidth = 2; c.strokeRect(x,y,w,h); };
  const quien = nombres[iNombre] || E.l3.trim() || 'Tu nombre', lugar = E.l1.trim() || EJEMPLOS[E.p][0] || 'Victorinos';
  const u = Math.min(W,H), ajusta = (c, s, px, f, max) => { c.font = `400 ${px}px ${f}`; return Math.min(px, px * max / c.measureText(s).width); };
  const diploma = (c, x, y, w, h) => { hoja(c,x,y,w,h); c.strokeStyle = '#c69a3b'; c.lineWidth = 4; c.strokeRect(x + u * .035, y + u * .035, w - u * .07, h - u * .07); const m = x + w / 2; txt(c, lugar, m, y + h * .2, ajusta(c, lugar, u * .055, '"Young Serif"', w * .75)); txt(c,'Otorga el presente título a', m, y + h * .33, u * .03, '"Hanken Grotesk"', '#5c6b67'); txt(c, quien, m, y + h * .47, ajusta(c, quien, u * .1, '"Great Vibes"', w * .78), '"Great Vibes"', '#1a2f5c'); rayas(c, x + w * .22, y + h * .6, w * .56, 3, u * .035); c.fillStyle = '#d9a441'; c.beginPath(); c.arc(m, y + h * .82, u * .045, 0, 7); c.fill(); };
  const esquinas = (c, x, y, w, h) => { const e = u * .13, s = claroB ? '#b9b2a2' : piel; for (const [px,py,sx,sy] of [[x,y,1,1],[x + w,y,-1,1],[x,y + h,1,-1],[x + w,y + h,-1,-1]]) { const g = c.createLinearGradient(px,py,px + sx * e,py + sy * e); g.addColorStop(0,s); g.addColorStop(.45,claroB ? '#efe9dc' : mezcla(base,'#ffffff',.25)); g.addColorStop(.6,s); c.fillStyle = g; c.beginPath(); c.moveTo(px - sx * 6,py - sy * 6); c.lineTo(px + sx * e,py - sy * 6); c.lineTo(px - sx * 6,py + sy * e); c.fill(); } };
  const mx = W * .07, my = H * .06, w = W - 2 * mx, h = H - 2 * my;
  if (E.p === 'porta-titulos') { hoja(i,mx,my,w,h,'#f6f3ea'); esquinas(i,mx,my,w,h); diploma(d,mx,my,w,h); esquinas(d,mx,my,w,h); }
  else if (E.p === 'agendas') {
    hoja(d,W * .03,H * .025,W * .94,H * .95,'#fbf6e6'); txt(d,'4',W * .13,H * .1,u * .13,'"Young Serif"','#2b3a36','left'); txt(d,'Enero 2027',W * .27,H * .085,u * .045,'"Hanken Grotesk"','#2b3a36','left'); txt(d,'Lunes',W * .27,H * .12,u * .04,'"Hanken Grotesk"','#7a857f','left');
    for (let k = 0; k < 14; k++) { txt(d,`${7 + k}:00`,W * .1,H * (.2 + k * .053),u * .03,'"Hanken Grotesk"','#8a948f','left'); } rayas(d,W * .22,H * .215,W * .68,14,H * .053,'#d8d0b8'); d.fillStyle = '#7d1f2e'; d.fillRect(W * .8,0,W * .03,H);
    hoja(i,W * .05,H * .025,W * .92,H * .95,'#fbf6e6'); txt(i,'Datos personales',W * .5,H * .12,u * .07); ['Nombre','Teléfono','Correo','Empresa'].forEach((s,k) => { txt(i,s,W * .14,H * (.26 + k * .13),u * .04,'"Hanken Grotesk"','#7a857f','left'); i.fillStyle = '#d8d0b8'; i.fillRect(W * .14,H * (.31 + k * .13),W * .72,2); }); if (E.l3.trim() || nombres.length) txt(i,quien,W * .16,H * .295,u * .075,'"Great Vibes"','#1a2f5c','left');
  } else if (E.p === 'carpetas-ejecutivas') {
    poli(i,[[.03,.3],[.62,.3],[.86,.48],[.86,.975],[.03,.975]],piel); i.fillStyle = '#0008'; for (let k = 0; k < 3; k++) { i.fillRect(W * .16,H * (.5 + k * .04),W * .52,5); } redondo(i,W * .16,H * .7,W * .5,H * .18,10); i.fillStyle = '#e9eeee'; i.fill(); plastico(i,W * .16,H * .7,W * .5,H * .18);
    hoja(d,W * .1,H * .06,W * .83,H * .88); rayas(d,W * .16,H * .15,W * .71,17,H * .045); txt(d,lugar,W * .16,H * .105,ajusta(d,lugar,u * .05,'"Young Serif"',W * .7),'"Young Serif"','#2b3a36','left');
  } else if (E.p === 'porta-menus') {
    for (const c of [i,d]) { hoja(c,mx,my,w,h,'#fffaf0'); const s = c === i ? 'Entradas' : 'Platos fuertes'; if (c === i) txt(c,lugar,W / 2,H * .13,ajusta(c,lugar,u * .085,'"Young Serif"',w * .8)); txt(c,s,W / 2,H * (c === i ? .23 : .13),u * .055,'"Young Serif"','#8d4a1e'); for (let k = 0; k < 9; k++) { const y = H * ((c === i ? .31 : .22) + k * .066); c.fillStyle = '#5b5249'; c.fillRect(W * .14,y,W * (.28 + (k * 37 % 20) / 100),u * .013); c.fillStyle = '#c9bfae'; c.fillRect(W * .14,y + u * .03,W * (.4 + (k * 53 % 15) / 100),u * .009); c.fillStyle = '#8d4a1e'; c.fillRect(W * .8,y,W * .06,u * .013); } plastico(c,mx * .7,my * .7,W - mx * 1.4,H - my * 1.4); }
  } else if (E.p === 'porta-cuentas') {
    hoja(i,W * .16,H * .12,W * .6,H * .6); if (E.x === 'Carta de vinos') { txt(i,'Vinos',W * .46,H * .2,u * .1); rayas(i,W * .22,H * .28,W * .48,8,H * .04,'#b9b2a2'); } else { txt(i,'Cuenta',W * .46,H * .19,u * .1); rayas(i,W * .22,H * .26,W * .48,7,H * .04,'#b9b2a2'); }
    poli(i,[[.03,.56],[.97,.8],[.97,.985],[.03,.985]],piel); redondo(d,W * .2,H * .1,W * .6,H * .2,10); d.fillStyle = '#cfd8d6'; d.fill(); plastico(d,W * .2,H * .1,W * .6,H * .2); poli(d,[[.03,.8],[.97,.56],[.97,.985],[.03,.985]],piel);
  } else {
    const foto = (x, y, a, b) => { hoja(i,x,y,a,b,'#fff'); const m = u * .02, g = i.createLinearGradient(0,y,0,y + b); g.addColorStop(0,'#2c7a68'); g.addColorStop(1,'#cfe0da'); i.fillStyle = g; i.fillRect(x + m,y + m,a - 2 * m,b - 2 * m); const cx = x + a / 2, r = Math.min(a,b) * .13, cy = y + b * .46; i.save(); i.beginPath(); i.rect(x + m,y + m,a - 2 * m,b - 2 * m); i.clip(); i.fillStyle = '#0b3d33'; i.beginPath(); i.arc(cx,cy,r,0,7); i.fill(); i.beginPath(); i.ellipse(cx,cy + r * 3.4,r * 2.3,r * 2.2,0,0,7); i.fill(); i.beginPath(); i.moveTo(cx - r * 1.9,cy - r * .9); i.lineTo(cx,cy - r * 1.7); i.lineTo(cx + r * 1.9,cy - r * .9); i.lineTo(cx,cy - r * .1); i.fill(); i.restore(); plastico(i,x - 4,y - 4,a + 8,b + 8); };
    if (W < H) { foto(W * .2,H * .07,W * .6,H * .44); foto(W * .1,H * .57,W * .8,H * .36); } else { foto(W * .06,H * .16,W * .4,H * .68); foto(W * .53,H * .16,W * .4,H * .68); }
    diploma(d,mx,my,w,h); plastico(d,mx,my,w,h);
  }
  return par;
}

/* ---------- Escena 3D ---------- */
async function crearEscena(marco) {
  const T = await import('./lib/three.module.min.js');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const r = new T.WebGLRenderer({ antialias:true, alpha:true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = T.NeutralToneMapping; marco.prepend(r.domElement);
  const s = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 100), raiz = new T.Group(), libro = new T.Group(); raiz.add(libro); s.add(raiz);
  { const e = new T.Scene(), caja = (c, i, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({ color:new T.Color(c).multiplyScalar(i), side:2 })); m.position.set(x,y,z); m.lookAt(0,0,0); e.add(m); };
    e.add(new T.Mesh(new T.SphereGeometry(20), new T.MeshBasicMaterial({ color:'#59635f', side:1 })));
    caja('#fff6e4',7,7,3,-5,8,6); caja('#ffffff',5,2,9,8,2,5); caja('#eaf4ff',3,3,9,-9,0,4); caja('#ffffff',2.5,12,1.2,0,-5,9); caja('#ffffff',4,1,8,2,3,12); caja('#fff8ea',1.7,16,5,0,7,13);
    const p = new T.PMREMGenerator(r); s.environment = p.fromScene(e,.02).texture; s.environmentIntensity = 1.15; p.dispose(); }
  const luz = new T.DirectionalLight('#fff4e0',1.5); luz.position.set(-3,5,6); s.add(luz);
  const tex = (c, srgb) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const sombra = lienzo(256,256), sc = sombra.getContext('2d'), sg = sc.createRadialGradient(128,128,10,128,128,126); sg.addColorStop(0,'#00140fbb'); sg.addColorStop(.45,'#00231e44'); sg.addColorStop(1,'#00231e00'); sc.fillStyle = sg; sc.fillRect(0,0,256,256);
  const piso = new T.Mesh(new T.PlaneGeometry(1,1), new T.MeshBasicMaterial({ map:tex(sombra,1), transparent:true, depthWrite:false })); piso.rotation.x = -Math.PI / 2; s.add(piso);
  const mTapa = new T.MeshStandardMaterial({ bumpScale:1.6, roughness:1, metalness:1 }), mAtras = new T.MeshStandardMaterial({ bumpScale:1.6, roughness:.55, metalness:0 }), mLomo = new T.MeshStandardMaterial({ roughness:.55 });
  const mIzq = new T.MeshStandardMaterial({ roughness:.8 }), mDer = new T.MeshStandardMaterial({ roughness:.8 }), mHojas = new T.MeshStandardMaterial({ color:'#efe7d2', roughness:.9 }), mMetal = new T.MeshStandardMaterial({ color:'#cfd4d6', metalness:1, roughness:.25 });
  const losa = (w, h, t, rad, b) => { const f = new T.Shape(), y = -h / 2; f.moveTo(rad,y); f.lineTo(w - rad,y); f.quadraticCurveTo(w,y,w,y + rad); f.lineTo(w,-y - rad); f.quadraticCurveTo(w,-y,w - rad,-y); f.lineTo(rad,-y); f.quadraticCurveTo(0,-y,0,-y - rad); f.lineTo(0,y + rad); f.quadraticCurveTo(0,y,rad,y);
    const g = new T.ExtrudeGeometry(f,{ depth:t - 2 * b, bevelSize:b, bevelThickness:b, bevelOffset:-b, bevelSegments:4, curveSegments:6 }); g.translate(0,0,b - t / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / w, (p.getY(k) - y) / h); return g; };
  let clave = '', bisagra, frente, correa, dim = { w:1, h:1, g:.1 }, vivo = false, ap = 0, giro = quieto ? -.42 : -1.5, incl = .12, gMeta = -.42, iMeta = .12, hx = 0, hy = 0, dist = 0;

  const construir = () => {
    const [w0,h0] = medida(), k = 2.6 / Math.max(w0,h0) * (Math.max(w0,h0) / 3.17) ** .4, w = w0 * k, h = h0 * k, f = F(), G = (f.grosor + (f.hojas ? (E.h === 'Más de 16' ? 18 : +E.h) * .008 : 0)) * k, t = E.p === 'agendas' ? .045 : Math.min(G * .42,.062), broche = f.broche || (f.cierre && E.ci === 'Con broche');
    const nueva = [w,h,G,broche].join(); if (nueva === clave) return; clave = nueva; dim = { w, h, g:G };
    libro.traverse(o => o.geometry?.dispose()); libro.clear();
    const atras = new T.Mesh(losa(w,h,t,.05,t * .42), mAtras); atras.position.z = -G / 2 + t / 2; libro.add(atras);
    const lomo = new T.Mesh(losa(G,h,t * .8,.02,t * .3), mLomo); lomo.rotation.y = Math.PI / 2; lomo.position.set(-t * .3,0,G / 2); libro.add(lomo);
    const altoH = G - 2 * t; if (E.p === 'agendas' || E.p === 'porta-menus') { const b = new T.Mesh(new T.BoxGeometry(w * .95,h * .955,altoH * .96), mHojas); b.position.set(w * .487,0,0); libro.add(b); }
    const der = new T.Mesh(new T.PlaneGeometry(w * .975,h * .975), mDer); der.position.set(w / 2,0,(E.p === 'agendas' || E.p === 'porta-menus' ? altoH / 2 : -G / 2 + t) + .003); libro.add(der);
    bisagra = new T.Group(); bisagra.position.z = G / 2; frente = new T.Mesh(losa(w,h,t,.05,t * .42), mTapa); frente.position.z = -t / 2; bisagra.add(frente);
    const izq = new T.Mesh(new T.PlaneGeometry(w * .975,h * .975), mIzq); izq.rotation.y = Math.PI; izq.position.set(w / 2,0,-t - .003); bisagra.add(izq); libro.add(bisagra);
    correa = null; if (broche) { correa = new T.Group(); correa.position.set(w + .012,0,-G / 2); const a = h * .095, l = w * .24, canto = new T.Mesh(losa(G + .05,a,.028,.01,.008), mLomo); canto.rotation.y = -Math.PI / 2; canto.position.set(0,0,-.012); const len = new T.Mesh(losa(l,a,.03,a * .32,.01), mLomo); len.position.set(-l + .012,0,G + .02); const bot = new T.Mesh(new T.CylinderGeometry(a * .19,a * .21,.02,28), mMetal); bot.rotation.x = Math.PI / 2; bot.position.set(-l + a * .55,0,G + .042); correa.add(canto,len,bot); libro.add(correa); }
    piso.position.y = -h / 2 - .1;
  };
  const pintar = () => {
    construir(); const t = tapa(), [i,d] = interiores(t.W,t.H);
    for (const [m,k,c,rgb] of [[mTapa,'map',t.color,1],[mTapa,'metalnessMap',t.brillo],[mTapa,'bumpMap',t.relieve],[mAtras,'map',t.lisa,1],[mAtras,'bumpMap',t.lisaR],[mIzq,'map',i,1],[mDer,'map',d,1]]) { m[k]?.dispose(); m[k] = tex(c,rgb); }
    mTapa.roughnessMap = mTapa.metalnessMap; for (const m of [mTapa,mAtras,mIzq,mDer]) m.needsUpdate = true;
    mLomo.color.set(hex(E.c2 || E.c)); mover();
  };
  const encuadre = () => { const a = cam.aspect, an = dim.w * (1 + ap) + dim.g, tan = Math.tan(cam.fov * Math.PI / 360); return Math.max((dim.h * 1.18 + .25) / (2 * tan), an * 1.16 / (2 * tan * a)) + dim.w * .35 * ap; };
  const paso = () => {
    const meta = abierto ? 1 : 0, v = quieto ? 1 : .11, ga = abierto ? gMeta * .35 : gMeta, dm = encuadre();
    ap += (meta - ap) * v; giro += (ga + hx - giro) * v; incl += (iMeta + hy - incl) * v; dist = dist ? dist + (dm - dist) * (quieto ? 1 : .2) : dm;
    const listo = Math.abs(meta - ap) + Math.abs(ga + hx - giro) + Math.abs(iMeta + hy - incl) + Math.abs(dm - dist) < .002; if (listo) { ap = meta; }
    bisagra.rotation.y = -ap * 2.86; if (correa) correa.rotation.y = ap * 2.7; libro.position.x = -dim.w / 2 * (1 - ap); raiz.rotation.set(incl,giro,0,'XYZ');
    piso.scale.set(dim.w * (1.25 + ap),dim.w * .8 + .5,1); piso.position.x = 0; cam.position.set(0,.18,dist); cam.lookAt(0,-.03,0); r.render(s,cam);
    if (listo) vivo = false; else requestAnimationFrame(paso);
  };
  const mover = () => { if (!vivo) { vivo = true; requestAnimationFrame(paso); } };
  new ResizeObserver(() => { const w = marco.clientWidth, h = marco.clientHeight; if (!w || !h) return; r.setSize(w,h); cam.aspect = w / h; cam.updateProjectionMatrix(); dist = 0; mover(); }).observe(marco);

  /* Girar el producto, o mover el texto y el logo sobre la tapa */
  const rayo = new T.Raycaster(), toque = e => { if (ap > .05) return null; const q = r.domElement.getBoundingClientRect(); rayo.setFromCamera(new T.Vector2((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2), cam); const x = rayo.intersectObject(frente)[0]; return x && x.face.normal.z > .5 ? [x.uv.x, 1 - x.uv.y] : null; };
  const sobre = e => { const p = toque(e); if (!p) return null; const [w,h] = medida(), z = 1400 / Math.max(w,h), x = p[0] * w * z, y = p[1] * h * z; for (const [n,k] of [['logo','dl'],['texto','dt']]) { const m = marcas[n]; if (m && x > m[0] - 14 && x < m[0] + m[2] + 14 && y > m[1] - 14 && y < m[1] + m[3] + 14) return { k, p, de:[...E[k]] }; } return null; };
  let gesto = null, turno = 0;
  r.domElement.addEventListener('touchstart', e => { if (sobre(e.touches[0])) e.preventDefault(); }, { passive:false });
  r.domElement.addEventListener('pointerdown', e => { r.domElement.setPointerCapture(e.pointerId); gesto = { x:e.clientX, y:e.clientY, g:gMeta, i:iMeta, el:sobre(e) }; hx = hy = 0; });
  r.domElement.addEventListener('pointermove', e => {
    if (!gesto) { const q = r.domElement.getBoundingClientRect(); if (e.pointerType === 'mouse' && !quieto) { hx = ((e.clientX - q.left) / q.width - .5) * .22; hy = ((e.clientY - q.top) / q.height - .5) * .12; mover(); } r.domElement.style.cursor = sobre(e) ? 'move' : 'grab'; return; }
    if (gesto.el) { const p = toque(e); if (!p) return; const l = i => Math.max(-.5, Math.min(.5, gesto.el.de[i] + p[i] - gesto.el.p[i])); E[gesto.el.k] = [l(0),l(1)]; if (!turno) turno = requestAnimationFrame(() => { turno = 0; pintar(); }); }
    else { gMeta = gesto.g + (e.clientX - gesto.x) * .009; iMeta = Math.max(-.35, Math.min(.6, gesto.i + (e.clientY - gesto.y) * .005)); mover(); }
  });
  const soltar = () => { gesto = null; }; r.domElement.addEventListener('pointerup',soltar); r.domElement.addEventListener('pointercancel',soltar); r.domElement.addEventListener('pointerleave', () => { hx = hy = 0; mover(); });
  return { pintar, mover, frente3d(){ gMeta = -.42; iMeta = .12; mover(); }, girar(){ gMeta += Math.PI / 4; mover(); },
    foto(){ const a = [giro,incl,ap,cam.aspect,abierto,dist]; const L = 1200; r.setPixelRatio(1); r.setSize(L,L,false); cam.aspect = 1; cam.updateProjectionMatrix(); ap = abierto ? 1 : 0; giro = abierto ? -.1 : -.32; incl = .1; dist = encuadre(); bisagra.rotation.y = -ap * 2.86; if (correa) correa.rotation.y = ap * 2.7; libro.position.x = -dim.w / 2 * (1 - ap); raiz.rotation.set(incl,giro,0); cam.position.set(0,.18,dist); cam.lookAt(0,-.03,0); r.render(s,cam);
      const o = lienzo(L,L), c = o.getContext('2d'), g = c.createRadialGradient(L / 2,L * .4,80,L / 2,L / 2,L * .8); g.addColorStop(0,'#f3f8f6'); g.addColorStop(1,'#b4c9c2'); c.fillStyle = g; c.fillRect(0,0,L,L); c.drawImage(r.domElement,0,0,L,L);
      [giro,incl,ap,cam.aspect,,dist] = a; r.setPixelRatio(Math.min(devicePixelRatio,2)); r.setSize(marco.clientWidth,marco.clientHeight); cam.updateProjectionMatrix(); mover(); return o; } };
}
/* Sin 3D disponible se muestra la tapa plana. */
function crearPlano(marco) {
  const v = document.createElement('div'); v.className = 'plano'; marco.prepend(v);
  const pintar = () => { const t = tapa(), i = interiores(t.W,t.H); v.replaceChildren(...(abierto ? i : [t.color])); };
  return { pintar, mover:pintar, frente3d(){}, girar(){}, foto(){ return tapa().color; } };
}

/* ---------- Logo del cliente ---------- */
async function leerLogo(archivo, quitar) {
  const u = URL.createObjectURL(archivo), im = new Image(); im.src = u;
  try { await im.decode(); } finally { URL.revokeObjectURL(u); }
  const aw = im.naturalWidth || 600, ah = im.naturalHeight || 600, z = Math.min(1, 700 / Math.max(aw,ah)), w = Math.max(1,Math.round(aw * z)), h = Math.max(1,Math.round(ah * z)), color = lienzo(w,h), c = color.getContext('2d'); c.drawImage(im,0,0,w,h);
  const d = c.getImageData(0,0,w,h), p = d.data, esq = [0,(w - 1) * 4,(h - 1) * w * 4,(h * w - 1) * 4], opaco = esq.every(i => p[i + 3] > 240), fondo = [0,1,2].map(k => esq.reduce((a,i) => a + p[i + k],0) / 4);
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let i = 0; i < p.length; i += 4) {
    if (opaco && quitar) { const q = Math.hypot(p[i] - fondo[0],p[i + 1] - fondo[1],p[i + 2] - fondo[2]); p[i + 3] = Math.round(255 * Math.max(0,Math.min(1,(q - 28) / 60))); }
    if (p[i + 3] > 20) { const x = i / 4 % w, y = i / 4 / w | 0; x0 = Math.min(x0,x); x1 = Math.max(x1,x); y0 = Math.min(y0,y); y1 = Math.max(y1,y); }
  }
  if (x1 <= x0 || y1 <= y0) throw 0;
  c.putImageData(d,0,0); const rec = lienzo(x1 - x0 + 1,y1 - y0 + 1); rec.getContext('2d').drawImage(color,-x0,-y0);
  return { archivo, color:rec, mascara:tenir(rec,'#fff'), opaco, quitar };
}

/* ---------- Resumen para el pedido ---------- */
function resumen() {
  const f = F(), p = cfg.PRODUCTOS.find(x => x.id === E.p), r = [], esp = f.tamanos || f.orientacion ? [f.tamanos && E.t, f.orientacion && E.o.toLowerCase()].filter(Boolean).join(', ') : '';
  r.push(['Producto', p.nombre + (esp ? `, ${esp}` : '')]);
  if (f.modelos) r.push(['Modelo', E.x]); if (f.uso) r.push(['Uso', E.x]); if (f.hojas) r.push(['Hojas', E.h]);
  r.push(['Tapa', `${E.mat} ${nombreColor(E.c)}${E.c2 ? `, con lomo ${nombreColor(E.c2)}` : ''}`], ['Costura', E.cos.toLowerCase()]);
  if (f.cierre) r.push(['Cierre', E.ci.toLowerCase()]);
  const l = [E.l1,E.l2,nombres.length ? '' : E.l3].map(s => s.trim()).filter(Boolean);
  r.push(['Grabado', `${E.a.toLowerCase()}, letra ${E.f.toLowerCase()}, ${{ Arriba:'arriba', Centro:'al centro', Abajo:'abajo', Esquina:'en la esquina' }[E.pos]}`], ['Texto', l.length ? l.join(' / ') : nombres.length ? 'solo los nombres de la lista' : 'aún no lo defino']);
  r.push(['Logo', logo ? `lo envío por este chat (${E.al.toLowerCase()})` : E.sim ? `símbolo ${E.sim.toLowerCase()}` : 'sin logo']);
  const n = E.n, u = E.m === 'Por docena' ? (n === 1 ? 'docena' : 'docenas') : (n === 1 ? 'unidad' : 'unidades'); r.push(['Cantidad', `${E.m}, ${n} ${u}`]);
  if (nombres.length) r.push(['Nombres', nombres.length <= 40 ? `${nombres.length}: ${nombres.join('; ')}` : `${nombres.length}, envío la lista por este chat`]);
  return r;
}

/* ---------- Controles ---------- */
const chips = (campo, lista, clase = '') => `<div class="fichas ${clase}">${lista.map(v => `<label><input type="radio" name="d-${campo}" data-campo="${campo}" value="${v}" ${E[campo] === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div>`;
const grupo = (t, h) => `<fieldset class="grupo"><legend>${t}</legend>${h}</fieldset>`;
const colores = (campo, lista) => `<div class="tonos">${lista.map(v => `<label><input type="radio" name="d-${campo}" data-campo="${campo}" value="${v}" ${E[campo] === v ? 'checked' : ''}><i style="--c:${cfg.COLORES[v]}"></i><span>${v}</span></label>`).join('')}<label class="otro"><input type="color" data-color="${campo}" value="${E[campo][0] === '#' ? E[campo] : '#7a4b8c'}" aria-label="Elegir otro tono"><i style="--c:${E[campo][0] === '#' ? E[campo] : 'conic-gradient(#c33,#cc3,#3a5,#39c,#53a,#c36,#c33)'}" ${E[campo][0] === '#' ? 'class="puesto"' : ''}></i><span>Otro tono</span></label></div>`;
const barra = (campo, t, a, b) => `<label class="grupo barra-d">${t}<input type="range" min="${a}" max="${b}" step="5" data-campo="${campo}" value="${E[campo]}"></label>`;
const icono = d => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" fill-rule="evenodd"/></svg>`;
const linea = (k, t, i) => `<label class="grupo">${t}<input type="text" maxlength="60" autocomplete="off" data-campo="${k}"></label>`;

const PANELES = {
  producto: () => { const f = F(); return `<fieldset class="grupo"><legend>Empieza con una idea</legend><div class="ideas">${Object.keys(IDEAS).map(n => `<button type="button" data-idea="${n}">${n}</button>`).join('')}</div></fieldset>`
    + grupo('Producto', `<div class="fichas">${cfg.PRODUCTOS.map(p => `<label><input type="radio" name="d-p" data-campo="p" value="${p.id}" ${E.p === p.id ? 'checked' : ''}><span>${p.nombre}</span></label>`).join('')}</div>`)
    + (f.tamanos ? grupo('Tamaño', chips('t',Object.keys(f.tamanos))) : '') + (f.orientacion ? grupo('Orientación', chips('o',['Vertical','Horizontal'])) : '')
    + (f.modelos ? grupo('Modelo', chips('x',f.modelos)) : '') + (f.uso ? grupo('Uso', chips('x',f.uso)) : '') + (f.hojas ? grupo('Cuántas hojas lleva', chips('h',f.hojas)) : ''); },
  tapa: () => { const f = F(); return grupo('Color', colores('c',f.colores))
    + (f.dos ? grupo('Lomo', `<div class="fichas"><label><input type="radio" name="d-dos" data-dos="" ${E.c2 ? '' : 'checked'}><span>Mismo color</span></label><label><input type="radio" name="d-dos" data-dos="1" ${E.c2 ? 'checked' : ''}><span>Dos tonos</span></label></div>${E.c2 ? colores('c2',[...new Set(['Azul marino','Negro','Café','Vino','Verde','Camel'])]) : ''}`) : '')
    + (f.material ? grupo('Material', chips('mat',['Cuerina','Percalina'])) : '') + grupo('Costura', chips('cos',Object.keys(COSTURAS))) + (f.cierre ? grupo('Cierre', chips('ci',['Con broche','Sin broche'])) : ''); },
  grabado: () => linea('l1','Texto principal') + linea('l2','Segunda línea') + (nombres.length ? `<p class="ayuda">El nombre sale de tu lista de ${nombres.length}. Cámbiala en Cantidad.</p>` : linea('l3','Nombre'))
    + grupo('Acabado', `<div class="tonos">${Object.entries(ACABADOS).map(([n,a]) => `<label><input type="radio" name="d-a" data-campo="a" value="${n}" ${E.a === n ? 'checked' : ''}><i style="--c:${a.muestra}"></i><span>${n}</span></label>`).join('')}</div>`)
    + grupo('Letra', `<div class="fichas letras-d">${Object.keys(LETRAS).map(n => `<label><input type="radio" name="d-f" data-campo="f" value="${n}" ${E.f === n ? 'checked' : ''}><span style='font:${LETRAS[n].replace('100px',n === 'Cursiva' ? '27px' : '18px')}'>${n}</span></label>`).join('')}</div>`)
    + grupo('Ubicación', chips('pos',POSICIONES)) + barra('te','Tamaño del texto',50,160),
  logo: () => `<div class="grupo"><label class="subir"><input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" id="d-archivo"><span class="boton wa">${logo ? 'Cambiar mi logo' : 'Subir mi logo'}</span></label><p class="ayuda" id="d-aviso-logo" role="status">${logo ? 'Así se verá tu logo. Mándalo también por WhatsApp en la mejor calidad que tengas.' : 'Sirve una imagen PNG o JPG. Solo se usa para esta vista: no se envía a ningún lado.'}</p>${logo ? `${logo.opaco ? `<label class="marca-logo"><input type="checkbox" id="d-fondo" ${logo.quitar ? 'checked' : ''}><span>Quitar el fondo del logo</span></label>` : ''}<button type="button" class="enlace" id="d-quitar">Quitar mi logo</button>` : ''}</div>`
    + (logo ? grupo('Cómo se graba el logo', chips('al',['Como el grabado','Con sus colores'])) : grupo('O elige un símbolo', `<div class="simbolos"><label><input type="radio" name="d-sim" data-campo="sim" value="" ${E.sim ? '' : 'checked'}><span>Sin símbolo</span></label>${Object.entries(SIMBOLOS).map(([n,d]) => `<label title="${n}"><input type="radio" name="d-sim" data-campo="sim" value="${n}" aria-label="${n}" ${E.sim === n ? 'checked' : ''}><span>${icono(d)}</span></label>`).join('')}</div>`))
    + (logo || E.sim ? barra('tl','Tamaño',40,200) : ''),
  cantidad: () => grupo('¿Cómo lo quieres comprar?', chips('m',['Por unidad','Por docena','Por mayor'])) + `<label class="grupo">${E.m === 'Por docena' ? '¿Cuántas docenas?' : '¿Cuántas unidades?'}<input type="number" min="1" max="99999" inputmode="numeric" data-campo="n" value="${E.n}"></label>
    <label class="grupo">Un nombre distinto en cada uno (opcional)<textarea id="d-nombres" rows="6" placeholder="Pega aquí tu lista, un nombre por línea"></textarea></label><p class="ayuda" id="d-cuenta" role="status"></p>`
};
const PESTANAS = { producto:'Producto', tapa:'Tapa', grabado:'Grabado', logo:'Logo', cantidad:'Cantidad' };

const pintarPanel = () => {
  $('#d-panel').innerHTML = PANELES[pestana](); $('#d-panel').setAttribute('aria-labelledby','d-tab-' + pestana);
  host.querySelectorAll('[role=tab]').forEach(b => { const s = b.dataset.tab === pestana; b.setAttribute('aria-selected',s); b.tabIndex = s ? 0 : -1; });
  const ej = EJEMPLOS[E.p]; for (const [k,i] of [['l1',0],['l2',1],['l3',2]]) { const c = $(`[data-campo=${k}]`); if (c) { c.value = E[k]; c.placeholder = ej[i] || ['Institución, empresa o frase','Promoción, cargo o fecha','Nombre de la persona'][i]; } }
  const t = $('#d-nombres'); if (t) { t.value = nombres.join('\n'); contar(); }
};
const contar = () => { $('#d-cuenta').textContent = nombres.length ? `${nombres.length} ${nombres.length === 1 ? 'nombre' : 'nombres'}. Míralos uno por uno con las flechas de la vista.` : 'Ideal para graduaciones y equipos: verás cada pieza con su nombre.'; };
let turnoP = 0;
const refrescar = () => {
  const carr = $('#d-carrusel'); carr.hidden = !nombres.length; if (nombres.length) $('#d-cual').textContent = `${nombres[iNombre]} (${iNombre + 1} de ${nombres.length})`;
  $('#d-abrir').textContent = abierto ? 'Cerrar' : 'Ver por dentro';
  $('#d-nota').textContent = (esEjemplo() ? 'El texto es de ejemplo: escribe el tuyo en Grabado. ' : '') + 'Vista de referencia. Confirmamos colores y medidas contigo antes de fabricar.';
  clearTimeout(turnoP); turnoP = setTimeout(() => escena?.pintar(), 30);
};

function montar() {
  host.innerHTML = `<section class="disenador"><div class="vitrina"><div class="marco" id="d-marco"><p class="cargando" id="d-cargando">Preparando tu diseño…</p></div>
    <div class="carrusel-d" id="d-carrusel" hidden><button type="button" data-nombre="-1" aria-label="Nombre anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span id="d-cual" aria-live="polite"></span><button type="button" data-nombre="1" aria-label="Nombre siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="mandos"><button type="button" id="d-abrir">Ver por dentro</button><button type="button" id="d-girar">Girar</button><button type="button" id="d-frente">De frente</button></div>
    <p class="pista">Arrastra para girarlo. Toca el texto o el logo y muévelo donde quieras.</p></div>
    <div class="taller"><h1 tabindex="-1">Diseña el tuyo</h1><div class="pestanas" role="tablist" aria-label="Pasos del diseño">${Object.entries(PESTANAS).map(([k,v]) => `<button type="button" role="tab" id="d-tab-${k}" data-tab="${k}" aria-controls="d-panel">${v}</button>`).join('')}</div>
    <div id="d-panel" role="tabpanel"></div><p class="ayuda nota-d" id="d-nota"></p><div class="cierre-d"><button type="button" class="boton wa" id="d-pedir">Pedir este diseño</button><button type="button" class="boton borde" id="d-foto">Guardar imagen</button></div></div></section>`;
  const panel = $('#d-panel');
  host.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tab) { pestana = b.dataset.tab; pintarPanel(); }
    else if (b.dataset.idea) { aplicarIdea(b.dataset.idea); pintarPanel(); refrescar(); escena?.frente3d(); }
    else if (b.dataset.nombre) { iNombre = (iNombre + +b.dataset.nombre + nombres.length) % nombres.length; refrescar(); }
    else if (b.id === 'd-abrir') { abierto = !abierto; refrescar(); escena?.mover(); }
    else if (b.id === 'd-girar') escena?.girar(); else if (b.id === 'd-frente') { abierto = false; refrescar(); escena?.frente3d(); }
    else if (b.id === 'd-quitar') { logo = null; pintarPanel(); refrescar(); }
    else if (b.id === 'd-foto') guardar(); else if (b.id === 'd-pedir') cfg.pedir({ resumen:resumen(), enlace:location.href.split('#')[0] + '#d/' + codificar(), logo:!!logo });
  });
  $('[role=tablist]').addEventListener('keydown', e => { const k = Object.keys(PESTANAS), s = { ArrowRight:1, ArrowLeft:-1 }[e.key]; if (!s) return; e.preventDefault(); pestana = k[(k.indexOf(pestana) + s + k.length) % k.length]; pintarPanel(); $('#d-tab-' + pestana).focus(); });
  panel.addEventListener('input', e => {
    const c = e.target, k = c.dataset.campo; let rehacer = false;
    if (c.dataset.color) { E[c.dataset.color] = c.value; const i = c.nextElementSibling; i.style.setProperty('--c',c.value); i.className = 'puesto'; panel.querySelectorAll(`[name=d-${c.dataset.color}]`).forEach(r => { r.checked = false; }); }
    else if (c.dataset.dos !== undefined) { E.c2 = c.dataset.dos ? (E.c === 'Azul marino' ? 'Café' : 'Azul marino') : ''; rehacer = true; }
    else if (c.id === 'd-nombres') { nombres = c.value.split('\n').map(s => s.trim().slice(0,60)).filter(Boolean).slice(0,500); iNombre = 0; if (nombres.length && E.m !== 'Por docena') { E.n = nombres.length; $('[data-campo=n]').value = E.n; } contar(); }
    else if (k === 'p') { if (esEjemplo() && !logo) Object.assign(E, PUNTO_DE_PARTIDA[c.value]); cambiarProducto(c.value); rehacer = true; }
    else if (k === 'n') E.n = Math.max(1, Math.min(99999, Math.round(+c.value) || 1));
    else if (k === 'te' || k === 'tl') E[k] = +c.value;
    else if (k) { E[k] = c.value; if (k === 'pos') { E.dl = [0,0]; E.dt = [0,0]; } if (k === 'c') $('.otro i')?.classList.remove('puesto'); rehacer = k === 'm' || k === 'sim'; }
    if (rehacer) { const id = c.name, v = c.value; pintarPanel(); [...panel.querySelectorAll(`[name="${id}"]`)].find(x => x.value === v && (x.checked))?.focus({ preventScroll:true }); }
    refrescar();
  });
  panel.addEventListener('change', async e => {
    if (e.target.id === 'd-archivo' && e.target.files[0]) {
      const a = e.target.files[0]; if (a.size > 12e6) { $('#d-aviso-logo').textContent = 'Esa imagen pesa más de 12 MB. Prueba con una más liviana.'; return; }
      try { logo = await leerLogo(a,true); E.dl = [0,0]; pintarPanel(); refrescar(); } catch { $('#d-aviso-logo').textContent = 'No pudimos abrir esa imagen. Prueba con un PNG o un JPG.'; }
    } else if (e.target.id === 'd-fondo') { logo = await leerLogo(logo.archivo,e.target.checked).catch(() => logo); refrescar(); }
  });
}
function guardar() {
  escena?.foto().toBlob(async b => {
    const a = new File([b],'mi-diseno-victorinos.png',{ type:'image/png' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files:[a] })) { try { await navigator.share({ files:[a], title:'Mi diseño en Victorinos' }); return; } catch (x) { if (x.name === 'AbortError') return; } }
    const l = Object.assign(document.createElement('a'),{ href:URL.createObjectURL(b), download:a.name }); l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 4000);
  },'image/png');
}

export async function abrirDisenador(donde, opciones, inicio = {}) {
  host = donde; cfg = opciones; const nuevo = !montado;
  if (nuevo) { montado = true; montar(); }
  if (inicio.codigo) { if (decodificar(inicio.codigo)) { nombres = []; iNombre = 0; } }
  else if (inicio.idea) { const n = Object.keys(IDEAS).find(x => x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase() === inicio.idea); if (n) aplicarIdea(n); }
  else { if (inicio.producto && inicio.producto !== E.p) { const v = [E.l1,E.l2,E.l3].some(Boolean) || logo; if (!v) Object.assign(E, PUNTO_DE_PARTIDA[inicio.producto]); cambiarProducto(inicio.producto); }
    if (inicio.color) { E.c = inicio.color; if (!F().colores.includes(E.c)) cambiarProducto(E.p); } if (inicio.acabado) E.a = inicio.acabado; if (inicio.texto) E.l3 = inicio.texto; if (inicio.modelo) E.x = inicio.modelo; }
  pintarPanel(); refrescar();
  if (!nuevo) { escena?.mover(); return; }
  await Promise.all([cuero.decode().catch(() => {}), ...Object.values(LETRAS).map(f => document.fonts.load(f,'Aáñ').catch(() => {}))]);
  try { escena = await crearEscena($('#d-marco')); } catch (x) { console.warn('Vista 3D no disponible', x); escena = crearPlano($('#d-marco')); }
  $('#d-cargando').remove(); escena.pintar();
}
