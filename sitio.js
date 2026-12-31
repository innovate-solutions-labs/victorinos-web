{
const WHATSAPP = '593985424144';
const CORREO = ''; /* Al escribir aquí el correo del negocio aparecen el dato y el botón de correo en Contacto. */
const $ = id => document.getElementById(id);

const COLORES = { 'Verde':'#01503f', 'Negro':'#1d1d20', 'Azul marino':'#1a2f5c', 'Vino':'#611529', 'Camel':'#8d4a1e', 'Café':'#4a2a1a', 'Blanco':'#ece9e1', 'Azul':'#24509a', 'Gris':'#6d7276', 'Rosado':'#c9748c', 'Morado':'#5b3a7a', 'Beige':'#c9ab82' };
const COLORES_TAPA = ['Verde','Negro','Azul marino','Vino','Camel'];
const ACABADOS = ['Dorado', 'Plateado', 'Relieve'];

const PRODUCTOS = [
  { id:'porta-titulos', nombre:'Porta títulos', portada:'titulos-dorado', alt:'Porta títulos azul marino con el sello y la promoción de un centro de formación grabados en dorado',
    corto:'Para graduaciones, colegios, universidades e institutos. Protege el título y lo entrega con presencia.',
    texto:'Tapa acolchada en cuerina y percalina, con esquineros de cinta satinada que sujetan el documento sin perforarlo. Se graba con el escudo de la institución, la promoción y el nombre de cada graduado.',
    datos:[['Material','Cuerina y percalina'],['Tamaños','A3, A4, A5, Oficio y Carta'],['Colores','Negro, azul marino, vino, verde y blanco'],['Se graba','Escudo, logo, promoción y nombre']],
    variante:['Tamaño',['A4','A3','A5','Oficio','Carta']], colores:['Negro','Azul marino','Vino','Verde','Blanco'],
    fotos:[['titulos-cfpe','Porta títulos azul marino con sello y promoción en dorado'],['titulos-unemi','Porta títulos negro con grabado amarillo para un posgrado de la UNEMI'],['titulos-matilde','Porta títulos azul marino con escudo a color de una unidad educativa'],['titulos-blanco','Porta títulos blanco con logo en dorado y negro'],['titulos-ccas','Porta títulos negro grabado para un centro de capacitación en salud'],['titulos-centinela','Porta títulos azul con logo a color de una escuela de belleza'],['titulos-interior','Interior con esquineros para sujetar dos documentos']] },
  { id:'agendas', nombre:'Agendas 2027', portada:'agenda-71222', alt:'Agendas 2027 en negro, rosado, verde, morado y beige, con bolígrafo',
    corto:'Una página por día, bolígrafo incluido y personalización gratis con tu nombre o logo.',
    texto:'Siete modelos para uso personal o como regalo para clientes y equipos de trabajo. Traen una página por día, cinta separadora, broche y bolígrafo. Grabar tu nombre o logo no tiene costo.',
    datos:[['Año','2027, una página por día'],['Papel','Bond de 85 g'],['Incluye','Bolígrafo y cinta separadora'],['Modelos','Siete, en varios colores'],['Grabado','Gratis, con nombre o logo']],
    variante:['Modelo',['Aún no sé','71272','71273','71274','71275','71276','71277','71222']], colores:['Negro','Azul','Café','Verde','Vino','Gris'],
    fotos:[['agenda-71222','Agendas modelo 71222'],['agenda-71277','Agendas modelo 71277'],['agenda-71276','Agendas modelo 71276'],['agenda-71272','Agendas modelo 71272'],['agenda-71273','Agendas modelo 71273'],['agenda-71274','Agendas modelo 71274'],['agenda-71275','Agendas modelo 71275']] },
  { id:'carpetas-ejecutivas', nombre:'Carpetas ejecutivas', portada:'carpetas-asecap', alt:'Carpeta ejecutiva café con broche y logo grabado en blanco',
    corto:'Con bolsillo y ranuras para tarjetas. Para abogados, docentes, empresas y capacitaciones.',
    texto:'Carpeta de cuerina con costura a la vista, bolsillo interior, ranuras para tarjetas y visor de identificación. Con o sin broche, y con el logo de tu empresa en la tapa.',
    datos:[['Material','Cuerina con costura'],['Interior','Bolsillo, ranuras y visor'],['Colores','Negro, azul marino, vino y camel'],['Cierre','Con broche o sin broche']],
    variante:['Cierre',['Con broche','Sin broche','Aún no sé']], colores:['Negro','Azul marino','Vino','Camel'],
    fotos:[['carpetas-asecap','Carpeta café con broche, grabada para asecap'],['carpetas-cafe-interior','Interior café con bolsillo, ranuras y visor'],['carpetas-interior-negro','Interior negro con bolsillo, ranuras y visor'],['carpetas-interior','Interior azul con bolsillo y ranuras'],['carpetas-negro','Carpeta negra con broche'],['carpetas-azul','Carpeta azul marino sin broche'],['carpetas-camel','Carpeta en tono café sin broche']] },
  { id:'porta-menus', nombre:'Porta menús', portada:'menu-portofino', alt:'Porta menús camel grabados para el restaurante Portofino, uno abierto con la carta',
    corto:'La carta de tu restaurante en una tapa que se limpia con un paño y dura el trajín diario.',
    texto:'Tapa de cuerina con fundas transparentes en el interior, para cambiar las hojas de la carta cuando cambian tus precios. Se graba con el logo del restaurante, bar, cafetería o barbería.',
    datos:[['Material','Cuerina'],['Formato','A4'],['Interior','Fundas transparentes'],['Capacidad','De 2 a 16 hojas, o más a pedido'],['Colores','Negro, camel y vino']],
    variante:['Formato',['A4','Otro, lo explico abajo']], colores:['Negro','Camel','Vino'],
    fotos:[['menu-portofino','Porta menús camel para Portofino'],['menu-abierto','Porta menú abierto con la carta dentro de fundas transparentes'],['menu-galanes','Porta menú negro con logo a color para Galanes Barber Shop'],['menu-camel','Porta menú camel con grabado plateado'],['menu-portofino-lote','Lote de porta menús listo para entregar']] },
  { id:'porta-cuentas', nombre:'Porta cuentas', portada:'cuentas-hoja', alt:'Porta cuentas negro con el logo de Morenitas Restaurant en blanco',
    corto:'Dos bolsillos para billetes y factura, y un visor para tarjeta. Con el logo de tu local.',
    texto:'El último detalle que ve tu cliente antes de irse. Tiene dos bolsillos en diagonal para factura y billetes y un visor transparente para tarjeta. También lo grabamos como carta de vinos.',
    datos:[['Material','Cuerina con costura'],['Interior','Dos bolsillos y visor'],['Color','Negro, otros a pedido'],['Se graba','Logo en relieve, blanco o a color']],
    variante:['Uso',['Porta cuentas','Carta de vinos']], colores:['Negro'],
    fotos:[['cuentas-hoja','Porta cuentas con logo blanco para Morenitas Restaurant'],['cuentas-interior','Interior con dos bolsillos y visor'],['cuentas-allbrazas','Porta cuentas con logo a color para All Brazas'],['cuentas-relieve','Porta cuentas con logo en relieve'],['cuentas-bicolor','Tapa en dos tonos, azul y café, con costura a la vista'],['cuentas-cafe','Interior café con bolsillos cosidos'],['cuentas-vinos','Carta de vinos']] },
  { id:'portafotos', nombre:'Portafotos', portada:'portafotos-diploma', alt:'Portafotos azul abierto, con espacio para fotos a un lado y un diploma al otro',
    corto:'La foto y el diploma juntos, en fundas transparentes. Para graduaciones y reconocimientos.',
    texto:'El de la imagen lleva fotos a un lado y el diploma al otro. Los hacemos en cuerina o percalina, en varios modelos, tamaños y colores. Cuéntanos qué quieres guardar y te enviamos las opciones por WhatsApp.',
    datos:[['Material','Cuerina o percalina'],['Interior','Fundas transparentes'],['Tamaños','Varios, según tu foto'],['Colores','Varios, te mostramos los disponibles'],['Se graba','Nombre o logo']],
    variante:['Modelo',['Con espacio para diploma','Quiero ver opciones','Ya sé cuál, lo explico abajo']], colores:[],
    fotos:[['portafotos-diploma','Portafotos azul abierto, con espacio para fotos a un lado y un diploma al otro']] }
];
const MODELOS = [['71272','Verde, naranja, azul y negro'],['71273','Negro, beige, mostaza y menta'],['71274','Negro, azul y gris'],['71275','Rojo, lila, gris, azul, negro y turquesa'],['71276','Gris, verde, azul y café'],['71277','Verde, vino, negro y madera'],['71222','Negro, rosado, verde, morado y beige']];
const CANTIDADES = [
  ['Por unidad','Para tu propio título, un regalo o para ver la calidad antes de un pedido grande.'],
  ['Por docena','Para cursos, equipos de trabajo y locales que recién empiezan.'],
  ['Por mayor','Para instituciones, restaurantes, papelerías y revendedores. Mientras más llevas, mejor precio.']
];
const TRABAJOS = [
  ['titulos-unemi','Universidad Estatal de Milagro','Porta títulos, grabado amarillo'],
  ['cuentas-hoja','Morenitas Restaurant','Porta cuentas, grabado blanco'],
  ['titulos-cfpe','Centro de Formación Profesional Ecuador','Porta títulos, grabado dorado'],
  ['menu-camel','Portofino Italian Cuisine','Porta menú, grabado plateado'],
  ['titulos-matilde','U. E. Matilde Amador Santistevan','Porta títulos, escudo a color'],
  ['cuentas-allbrazas','All Brazas Steak House','Porta cuentas, logo a color'],
  ['titulos-blanco','Casa de la Cultura, El Guabo','Porta títulos blanco, dorado y negro'],
  ['menu-galanes','Galanes Barber Shop','Porta menú, logo a color'],
  ['carpetas-asecap','asecap','Carpeta ejecutiva, grabado blanco'],
  ['titulos-ccas','Centro de capacitación C.CAS','Porta títulos, dorado y color'],
  ['titulos-centinela','Centinela del Sur','Porta títulos, logo a color'],
  ['cuentas-relieve','Soda bar','Porta cuentas, logo en relieve']
];
const img = (n, alt, extra='') => `<img src="img/${n}.jpg" alt="${alt}" ${extra}>`;

/* ---------- Inicio ---------- */
$('rejilla').innerHTML = PRODUCTOS.map(p => `<article><a class="foto" href="#${p.id}" tabindex="-1">${img(p.portada,p.alt)}</a><h3><a href="#${p.id}">${p.nombre}</a></h3><p>${p.corto}</p><div class="acciones"><a class="boton wa" href="#disena/${p.id}">Diseñar el mío</a><a class="enlace" href="#${p.id}">Ver detalles</a></div></article>`).join('');
$('cantidades').innerHTML = CANTIDADES.map(([t,d]) => `<li><div><h3>${t}</h3><p>${d}</p></div><button class="boton" type="button" data-pedir data-modo="${t}">Pedir ${t.toLowerCase()}</button></li>`).join('');
$('carril').innerHTML = TRABAJOS.map(([f,n,d]) => `<figure>${img(f,`${d} para ${n}`,'loading="lazy"')}<figcaption><b>${n}</b><span>${d}</span></figcaption></figure>`).join('');
$('pie-productos').innerHTML = PRODUCTOS.map(p => `<a href="#${p.id}">${p.nombre}</a>`).join('');
const mover = s => $('carril').scrollBy({ left: s * ($('carril').firstElementChild.offsetWidth + 22), behavior:'smooth' });
$('t-antes').onclick = () => mover(-1); $('t-despues').onclick = () => mover(1);
$('carril').onkeydown = e => { const s = { ArrowLeft:-1, ArrowRight:1 }[e.key]; if (s) { e.preventDefault(); mover(s); } };

/* ---------- La tapa que se graba ---------- */
$('h-colores').insertAdjacentHTML('beforeend', `<div class="muestras">${COLORES_TAPA.map((n,i) => [n,COLORES[n],i]).map(([n,c,i]) => `<label title="${n}"><input type="radio" name="h-color" id="h-color-${i}" value="${n}" aria-label="${n}" ${i?'':'checked'}><i style="--c:${c}"></i></label>`).join('')}</div>`);
$('h-acabados').insertAdjacentHTML('beforeend', `<div class="opciones">${ACABADOS.map((n,i) => `<label><input type="radio" name="h-acabado" id="h-acabado-${i}" value="${n}" ${i?'':'checked'}><span>${n}</span></label>`).join('')}</div>`);
const grabado = $('grabado'), tapa = $('tapa');
const ajustar = () => {
  grabado.style.fontSize = '100px';
  const libre = grabado.parentElement.clientWidth, ancho = grabado.offsetWidth;
  if (libre && ancho) grabado.style.fontSize = Math.min(libre < 600 ? 84 : 168, 98 * libre / ancho) + 'px';
};
const grabar = () => {
  grabado.textContent = $('h-texto').value.trim() || 'Tu nombre aquí';
  tapa.dataset.color = document.querySelector('[name=h-color]:checked').value;
  tapa.dataset.acabado = document.querySelector('[name=h-acabado]:checked').value;
  ajustar();
};
$('mesa').addEventListener('input', grabar);
tapa.addEventListener('pointermove', e => grabado.style.setProperty('--x', e.clientX / innerWidth * 100 + '%'));
new ResizeObserver(ajustar).observe(grabado.parentElement);
document.fonts?.ready.then(ajustar);
$('mesa').addEventListener('submit', e => {
  e.preventDefault();
  previo = { color: tapa.dataset.color, acabado: tapa.dataset.acabado, texto: $('h-texto').value.trim() }; location.hash = 'disena';
});

/* ---------- Página de producto ---------- */
const TAMANOS = [['A3',29.7,42],['Oficio',21.6,33],['A4',21,29.7],['Carta',21.6,27.9],['A5',14.8,21]];
const extra = p => p.id === 'porta-titulos'
  ? `<section class="extra"><h2>Elige el tamaño de tu documento</h2><p class="bajada" style="color:#cfe2dc">Comparados a escala, del más grande al más pequeño.</p><div class="tamanos">${TAMANOS.map(([n,w,h]) => `<div style="--w:${w};--h:${h}">${n}</div>`).join('')}</div></section>`
  : p.id === 'agendas'
  ? `<section class="extra"><h2>Los siete modelos</h2><div class="modelos">${MODELOS.map(([m,c]) => `<figure>${img('agenda-'+m,`Agendas modelo ${m}: ${c.toLowerCase()}`,'loading="lazy"')}<figcaption><b>Modelo ${m}</b><span>${c}</span></figcaption><a class="enlace" href="#disena/agendas/${m}">Personalizar este modelo</a></figure>`).join('')}</div></section>` : '';
const verProducto = p => {
  $('vista-producto').innerHTML = `<section class="ficha"><a class="enlace" href="#productos">Volver a productos</a>
    <div>${img(p.fotos[0][0],p.fotos[0][1],'class="grande" id="grande"')}<div class="minis" ${p.fotos.length < 2 ? 'hidden' : ''}>${p.fotos.map(([f,a],i) => `<button type="button" data-foto="${i}" aria-current="${!i}" aria-label="${a}">${img(f,'')}</button>`).join('')}</div></div>
    <div><h1 tabindex="-1">${p.nombre}</h1><p class="texto">${p.texto}</p><dl>${p.datos.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="dos-botones"><a class="boton oro" href="#disena/${p.id}">Diseñarlo en 3D</a><button class="boton wa" type="button" data-pedir="${p.id}">Pedir por WhatsApp</button></div><p class="nota">Por unidad, por docena o por mayor. Te cotizamos según la cantidad y no pagas nada en esta página.</p></div></section>${extra(p)}
    <section class="otros"><h2>También fabricamos</h2><div>${PRODUCTOS.filter(o => o !== p).map(o => `<a href="#${o.id}">${img(o.portada,'','loading="lazy"')}${o.nombre}</a>`).join('')}</div></section>`;
  $('vista-producto').onclick = e => {
    const b = e.target.closest('[data-foto]'); if (!b) return;
    const [f,a] = p.fotos[b.dataset.foto]; $('grande').src = `img/${f}.jpg`; $('grande').alt = a;
    document.querySelectorAll('[data-foto]').forEach(x => x.setAttribute('aria-current', x === b));
  };
};
let previo = null;
const disenar = async inicio => {
  const v = $('vista-disenador');
  if (!v.firstChild) v.innerHTML = '<p class="cargando">Preparando tu diseño…</p>';
  try { const m = await import('./disenador.js'); if (!v.hidden) await m.abrirDisenador(v, { PRODUCTOS, COLORES, pedir: d => abrir({ diseno:d }) }, inicio); }
  catch (x) { console.error(x); v.innerHTML = '<p class="cargando">No se pudo abrir el diseñador. Revisa tu internet y recarga la página, o pide directo por WhatsApp.</p>'; }
};
const ruta = () => {
  const h = location.hash.slice(1), [r, a, b] = h.split('/'), p = PRODUCTOS.find(x => x.id === h), d = r === 'disena' || r === 'd';
  if ($('pedido').open) $('pedido').close();
  $('vista-inicio').hidden = !!p || d; $('vista-producto').hidden = !p; $('vista-disenador').hidden = !d; document.body.classList.toggle('disenando', d);
  document.title = p ? `${p.nombre} | Victorinos Bazaar` : d ? 'Diseña el tuyo | Victorinos Bazaar' : 'Victorinos Bazaar';
  if (d) {
    scrollTo({ top:0, behavior:'instant' });
    disenar(r === 'd' ? { codigo:a } : a?.startsWith('idea-') ? { idea:a.slice(5) } : { producto: PRODUCTOS.some(x => x.id === a) ? a : undefined, modelo:b, ...previo }); previo = null;
  }
  else if (p) { verProducto(p); scrollTo({ top:0, behavior:'instant' }); $('vista-producto').querySelector('h1').focus({ preventScroll:true }); }
  else if (h && h !== 'inicio' && $(h)) $(h).scrollIntoView({ behavior:'instant' });
  else if (h === 'inicio') scrollTo({ top:0, behavior:'instant' });
};
addEventListener('hashchange', ruta);

/* ---------- Pedido ---------- */
const PREGUNTA = { 'Por unidad':'¿Cuántas unidades?', 'Por docena':'¿Cuántas docenas?', 'Por mayor':'¿Cuántas unidades, más o menos?' };
const modo = () => document.querySelector('[name=modo]:checked').value;
const opciones = (sel, lista, valor) => { sel.replaceChildren(...lista.map(o => new Option(o, o))); if (valor && lista.includes(valor)) sel.value = valor; };
$('p-producto').replaceChildren(...PRODUCTOS.map(p => new Option(p.nombre, p.id)));
const armar = (color, variante) => {
  const p = PRODUCTOS.find(x => x.id === $('p-producto').value);
  const lista = [...p.colores]; if (color && !lista.includes(color)) lista.push(color);
  opciones($('p-color'), [...lista, 'Aún no sé', 'Otro color'], color);
  $('p-variante-txt').textContent = p.variante[0];
  opciones($('p-variante'), p.variante[1], variante);
};
let diseno = null;
const mensaje = () => {
  const v = id => $(id).value.trim(), p = PRODUCTOS.find(x => x.id === v('p-producto')), m = modo(), n = v('p-cantidad');
  const cantidad = m === 'Por docena' ? `${n} ${n === '1' ? 'docena' : 'docenas'}` : `${n} ${n === '1' ? 'unidad' : 'unidades'}`;
  const f = v('p-fecha').split('-').reverse().join('/');
  const que = diseno ? diseno.resumen.map(([k,x]) => `*${k}:* ${x}`) : [`*Producto:* ${p.nombre}`, `*Compra:* ${m}, ${cantidad}`, `*${p.variante[0]}:* ${v('p-variante')}`, `*Color:* ${v('p-color')}`, `*Grabado:* ${v('p-acabado')}`,
    v('p-texto') !== '' && `*Texto a grabar:* ${v('p-texto')}`, $('p-logo').checked && '*Logo:* lo envío por este chat'];
  return [diseno ? 'Hola Victorinos, diseñé esto en su página y quiero pedirlo:' : 'Hola Victorinos, quiero hacer este pedido:', '', ...que, diseno && `*Ver el diseño:* ${diseno.enlace}`, '', `*Nombre:* ${v('p-nombre')}`, `*Ciudad:* ${v('p-ciudad')}`,
    v('p-negocio') !== '' && `*Negocio o institución:* ${v('p-negocio')}`, f !== '' && `*Lo necesito para:* ${f}`, v('p-nota') !== '' && `*Nota:* ${v('p-nota')}`].filter(x => x !== false && x !== null).join('\n');
};
const REGLAS = [['p-cantidad','e-cantidad',() => diseno || Number.isInteger(+$('p-cantidad').value) && +$('p-cantidad').value > 0,'Escribe una cantidad de 1 o más.'],['p-nombre','e-nombre',() => $('p-nombre').value.trim(),'Escribe tu nombre para saber quién pide.'],['p-ciudad','e-ciudad',() => $('p-ciudad').value.trim(),'Escribe la ciudad para calcular el envío.']];
const marcar = ([c,e,ok,t]) => { const bien = !!ok(); $(e).textContent = bien ? '' : t; bien ? $(c).removeAttribute('aria-invalid') : $(c).setAttribute('aria-invalid','true'); $(c).setAttribute('aria-describedby', e); return bien; };
const enlazar = () => { $('p-enviar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje())}`; };
const AVISO = $('p-aviso').textContent;

function abrir({ producto, modo:m, variante, texto, color, acabado, diseno:d = null } = {}) {
  diseno = d; $('p-diseno').hidden = !d; document.querySelectorAll('[data-suelto]').forEach(x => { x.hidden = !!d; });
  if (d) $('p-resumen').replaceChildren(...d.resumen.map(([k,x]) => { const f = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = k; v.textContent = x; f.append(t,v); return f; }));
  if (producto) $('p-producto').value = producto;
  if (m) document.querySelector(`[name=modo][value="${m}"]`).checked = true;
  $('p-cantidad-txt').textContent = PREGUNTA[modo()];
  armar(color, variante);
  if (texto) $('p-texto').value = texto;
  if (acabado) $('p-acabado').value = acabado;
  $('p-aviso').textContent = AVISO;
  enlazar(); $('pedido').showModal();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pedir]'); if (b) abrir({ producto:b.dataset.pedir, modo:b.dataset.modo, variante:b.dataset.variante }); });
$('p-cerrar').onclick = $('p-editar').onclick = () => $('pedido').close();
$('pedido').addEventListener('click', e => { if (e.target === $('pedido')) $('pedido').close(); });
$('p-producto').addEventListener('change', () => { armar($('p-color').value); enlazar(); });
$('p-form').addEventListener('input', e => {
  if (e.target.name === 'modo') $('p-cantidad-txt').textContent = PREGUNTA[modo()];
  const r = REGLAS.find(x => x[0] === e.target.id); if (r && $(r[0]).hasAttribute('aria-invalid')) marcar(r);
  enlazar();
});
$('p-form').addEventListener('submit', e => { e.preventDefault(); $('p-enviar').click(); });
$('p-enviar').addEventListener('click', e => {
  const malas = REGLAS.filter(r => !marcar(r));
  if (malas.length) { e.preventDefault(); $(malas[0][0]).focus({ preventScroll:true }); $(malas[0][1]).scrollIntoView({ block:'center' }); return; }
  enlazar(); $('p-aviso').textContent = 'Si WhatsApp no se abrió, escríbenos al 098 542 4144.';
});

/* ---------- Contacto ---------- */
const C_REGLAS = [['c-nombre','e-c-nombre',() => $('c-nombre').value.trim(),'Escribe tu nombre.'],['c-mensaje','e-c-mensaje',() => $('c-mensaje').value.trim(),'Cuéntanos qué necesitas.']];
const consulta = () => { const v = id => $(id).value.trim(); return [`Hola Victorinos, soy ${v('c-nombre')}.`, `*Motivo:* ${v('c-motivo')}`, v('c-telefono') && `*Teléfono:* ${v('c-telefono')}`, '\n' + v('c-mensaje')].filter(Boolean).join('\n'); };
const contactar = destino => {
  const malas = C_REGLAS.filter(r => !marcar(r)); if (malas.length) { $(malas[0][0]).focus(); return; }
  if (destino === 'correo') location.href = `mailto:${CORREO}?subject=${encodeURIComponent($('c-motivo').value)}&body=${encodeURIComponent(consulta().replace(/\*/g,''))}`;
  else open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(consulta())}`, '_blank', 'noopener');
  $('c-aviso').textContent = 'Si no se abrió, escríbenos al 098 542 4144.';
};
$('c-form').addEventListener('submit', e => { e.preventDefault(); contactar('whatsapp'); });
$('c-form').addEventListener('input', e => { const r = C_REGLAS.find(x => x[0] === e.target.id); if (r && $(r[0]).hasAttribute('aria-invalid')) marcar(r); });
if (CORREO) { $('fila-correo').hidden = $('c-correo').hidden = false; $('ver-correo').textContent = CORREO; $('ver-correo').href = 'mailto:' + CORREO; $('c-correo').onclick = () => contactar('correo'); }

armar(); grabar(); ruta();
}
