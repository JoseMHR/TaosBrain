#!/usr/bin/env node
/* =====================================================================
   TaosBrain — revisor. Ejecutar tras añadir o cambiar temas:
       node conocimientos/aprendizaje/_herramientas/revisar.js
   1. Regenera catalogo/_publicados.js (temas con carpeta = publicados;
      el resto salen como "pronto" en la web).
   2. Comprueba: ids duplicados, área/sección/tipo válidos, carpetas sin
      entrada en el catálogo, data-tema coherente, enlaces relativos rotos
      y PALABRAS PROHIBIDAS (TaosBrain no debe nombrar empresas, clientes
      ni proyectos reales).
   Sale con código 1 si hay errores.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { comprobar: comprobarTraduccion } = require('./traduccion');

const RAIZ = path.resolve(__dirname, '..');
const PROHIBIDAS = [
  /santander/i, /openbank/i, /globant/i, /starpass/i, /gruposantander/i, /\bods-[a-z]/i, /\bdcp-lib/i,
  /mb-parent/i, /x589082/i, /\bRD-\d{4,}/, /retail-commercial/i, /ODSODSPLAT/, /\bSS Hub\b/i, /AiHub/i,
  /conocimientos\//i, /productoApi/i, /portugalApi/i, /multibean/i, /TargetMultiBean/, /bankId/i,
  /\bbanc(o|a|ario|aria|os|arios|arias)\b/i, /\bconsultora\b/i,
  /quicksilver/i, /\bgluon/i, /ok-cloud/i, /gscrew/i, /gswow/i, /totta/i, /\bmb-(api|lib|mock|feign)/i,
  /\bok-(boot|logs|config)/i, /\bSbEs/, /\bCdo\b/, /hrz\.corp/i, /ods\.corp/i, /Gravity\+/
];
const TIPOS = ['ficha', 'guia', 'chuleta'];
const errores = [];
const avisos = [];

// Cargar el catálogo como lo haría el navegador
const ctx = { document: { write() {}, currentScript: null }, navigator: { languages: ['es'] }, localStorage: { getItem() { return null; } }, console };
ctx.window = ctx;   // en el navegador, window es el objeto global
vm.createContext(ctx);
const cargar = (f) => vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });
cargar('catalogo.js');
const TAOS = ctx.TAOS;
TAOS.areas.forEach((a) => {
  const f = path.join('catalogo', a.id + '.js');
  if (fs.existsSync(path.join(RAIZ, f))) cargar(f); else errores.push(`falta ${f}`);
});

const carpetas = fs.readdirSync(path.join(RAIZ, 'temas')).filter((d) => fs.existsSync(path.join(RAIZ, 'temas', d, 'index.html')));
const vistos = new Set();
TAOS.temas.forEach((t) => {
  if (vistos.has(t.id)) errores.push(`id duplicado: ${t.id}`);
  vistos.add(t.id);
  const a = TAOS.areas.find((x) => x.id === t.area);
  if (!a) errores.push(`${t.id}: área inexistente ${t.area}`);
  else if (!a.secciones.some((s) => s.id === t.seccion)) errores.push(`${t.id}: sección "${t.seccion}" no existe en el área ${t.area}`);
  if (!TIPOS.includes(t.tipo)) errores.push(`${t.id}: tipo "${t.tipo}" (usa ${TIPOS.join('|')})`);
  ['titulo', 'resumen', 'creado', 'verificado'].forEach((k) => { if (!t[k]) errores.push(`${t.id}: falta ${k}`); });
});
carpetas.filter((c) => !vistos.has(c)).forEach((c) => errores.push(`temas/${c}/ no está en ningún catalogo/<area>.js`));

const publicados = carpetas.filter((c) => vistos.has(c)).sort();
// Traducciones de contenido: temas/<id>/<idioma>.html
const CODIGOS = TAOS.IDIOMAS.map((i) => i.id).filter((c) => c !== 'es');
const traducidos = {};
const paginasTrad = [];
publicados.forEach((id) => {
  CODIGOS.forEach((c) => {
    const f = path.join('temas', id, c + '.html');
    if (fs.existsSync(path.join(RAIZ, f))) { (traducidos[id] = traducidos[id] || []).push(c); paginasTrad.push([f, c]); }
  });
});
fs.writeFileSync(path.join(RAIZ, 'catalogo', '_publicados.js'),
  '/* GENERADO por _herramientas/revisar.js (no editar): temas con carpeta (el resto sale como "pronto")\n' +
  '   y páginas traducidas por tema (temas/<id>/<idioma>.html). */\n' +
  'window.TAOS.publicados = ' + JSON.stringify(publicados) + ';\n' +
  'window.TAOS.traducidos = ' + JSON.stringify(traducidos) + ';\n');

// Textos de interfaz y catálogo por idioma (i18n/<idioma>.js)
cargar('i18n/es.js');
const claves = Object.keys(TAOS.i18n.es.ui);
// Fuente para traductores: todo lo traducible del catálogo y la interfaz, en español
const fuente = { ui: TAOS.i18n.es.ui, areas: {}, secciones: {}, temas: {} };
TAOS.areas.forEach((a) => {
  fuente.areas[a.id] = { nombre: a.nombre, corto: a.corto, resumen: a.resumen };
  a.secciones.forEach((s) => { fuente.secciones[a.id + '/' + s.id] = s.nombre; });
});
TAOS.temas.forEach((t) => { fuente.temas[t.id] = { titulo: t.titulo, resumen: t.resumen }; });
fs.writeFileSync(path.join(RAIZ, 'i18n', '_fuente-es.json'), JSON.stringify(fuente, null, 1) + '\n');
const resumenIdiomas = [];
CODIGOS.forEach((c) => {
  const f = path.join('i18n', c + '.js');
  if (!fs.existsSync(path.join(RAIZ, f))) { avisos.push(`falta ${f} (el idioma ${c} se verá en español)`); return; }
  try { cargar(f); } catch (e) { errores.push(`${f}: no carga (${e.message})`); return; }
  const d = TAOS.i18n[c] || {};
  const faltanUi = claves.filter((k) => !(d.ui || {})[k]);
  const faltanAreas = TAOS.areas.filter((a) => !((d.areas || {})[a.id] || {}).nombre).map((a) => a.id);
  const faltanSec = [];
  TAOS.areas.forEach((a) => a.secciones.forEach((s) => { if (!(d.secciones || {})[a.id + '/' + s.id]) faltanSec.push(a.id + '/' + s.id); }));
  const faltanTemas = TAOS.temas.filter((t) => !((d.temas || {})[t.id] || {}).titulo).map((t) => t.id);
  const sobran = Object.keys(d.ui || {}).filter((k) => !claves.includes(k));
  if (faltanUi.length) avisos.push(`${f}: faltan ${faltanUi.length} textos de interfaz (${faltanUi.slice(0, 5).join(', ')}…)`);
  if (faltanAreas.length || faltanSec.length) avisos.push(`${f}: faltan áreas/secciones: ${faltanAreas.concat(faltanSec).slice(0, 6).join(', ')}`);
  if (faltanTemas.length) avisos.push(`${f}: faltan ${faltanTemas.length} temas (${faltanTemas.slice(0, 5).join(', ')}…)`);
  if (sobran.length) avisos.push(`${f}: claves que ya no existen en es.js: ${sobran.join(', ')}`);
  const pendientes = publicados.length - Object.values(traducidos).filter((l) => l.includes(c)).length;
  if (pendientes) avisos.push(`${c}: faltan ${pendientes} páginas de contenido por traducir (temas/<id>/${c}.html)`);
  resumenIdiomas.push(`${c}: interfaz ${claves.length - faltanUi.length}/${claves.length} · temas ${TAOS.temas.length - faltanTemas.length}/${TAOS.temas.length} · contenido ${Object.values(traducidos).filter((l) => l.includes(c)).length}`);
});

// Revisión de ficheros
const html = carpetas.map((c) => path.join('temas', c, 'index.html')).concat(paginasTrad.map((p) => p[0]), ['index.html', '_plantilla/index.html']);
const textos = html.concat(fs.readdirSync(path.join(RAIZ, 'catalogo')).map((f) => path.join('catalogo', f)),
  fs.readdirSync(path.join(RAIZ, 'i18n')).map((f) => path.join('i18n', f)), ['catalogo.js', 'LEEME.md']);
textos.forEach((f) => {
  const p = path.join(RAIZ, f);
  if (!fs.existsSync(p)) return;
  const txt = fs.readFileSync(p, 'utf8');
  if (f !== 'LEEME.md') PROHIBIDAS.forEach((re) => { const m = txt.match(re); if (m) errores.push(`${f}: palabra prohibida "${m[0]}"`); });
});
html.forEach((f) => {
  if (f.startsWith('_plantilla')) return;
  const txt = fs.readFileSync(path.join(RAIZ, f), 'utf8');
  const dir = path.dirname(path.join(RAIZ, f));
  const m = txt.match(/data-tema="([^"]+)"/);
  if (f.startsWith('temas') && (!m || m[1] !== path.basename(path.dirname(f)))) errores.push(`${f}: data-tema no coincide con la carpeta`);
  const trad = paginasTrad.find((p) => p[0] === f);
  if (trad) {
    const r = comprobarTraduccion(path.basename(path.dirname(f)), trad[1]);
    r.errores.forEach((e) => errores.push(e));
    r.avisos.forEach((a) => avisos.push(a));
  }
  const sinCodigo = txt.replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code>[\s\S]*?<\/code>/g, '');
  for (const r of sinCodigo.matchAll(/(?:href|src)="([^"#?]+)/g)) {
    const u = r[1];
    if (/^(https?:|mailto:|data:)/.test(u)) continue;
    if (!fs.existsSync(path.resolve(dir, u))) errores.push(`${f}: enlace roto → ${u}`);
  }
});

const pendientes = TAOS.temas.length - publicados.length;
console.log(`TaosBrain: ${TAOS.areas.length} áreas · ${TAOS.temas.length} temas en catálogo · ${publicados.length} publicados · ${pendientes} pendientes`);
TAOS.areas.forEach((a) => {
  const ts = TAOS.temas.filter((t) => t.area === a.id);
  const vacias = a.secciones.filter((s) => !ts.some((t) => t.seccion === s.id && publicados.includes(t.id))).map((s) => s.nombre);
  console.log(`  ${a.nombre.padEnd(26)} ${String(ts.filter((t) => publicados.includes(t.id)).length).padStart(3)} / ${ts.length}` + (vacias.length ? `   secciones sin publicar: ${vacias.join(', ')}` : ''));
});
resumenIdiomas.forEach((r) => console.log('  idioma ' + r));
avisos.forEach((a) => console.log('AVISO  ' + a));
errores.forEach((e) => console.log('ERROR  ' + e));
console.log(errores.length ? `RESULTADO: ${errores.length} error(es)` : 'RESULTADO: OK');
process.exit(errores.length ? 1 : 0);
