#!/usr/bin/env node
/* TaosBrain · comprobador de páginas traducidas (temas/<id>/<idioma>.html frente a index.html).
   Uso:  node _herramientas/traduccion.js <idioma> [id …]     (sin ids: todos los temas)
   Lo usa también revisar.js. Comprueba que la traducción conserva la estructura del original
   (secciones, bloques de código, SVG, tablas, enlaces) y que no quedan restos en español. */
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const RESTOS_ES = [/\blos\b/gi, /\blas\b/gi, /\btambién\b/gi, /\bcuando\b/gi, /\bpuedes\b/gi, /\bsiempre\b/gi, /\bdónde\b/gi, /\bqué es\b/gi, /\bpara qué\b/gi, /\bel código\b/gi];

function contar(txt, re) { return (txt.match(re) || []).length; }
function sinCodigo(txt) {
  return txt.replace(/<pre[\s\S]*?<\/pre>/gi, ' ').replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
}
function ids(txt) { return (txt.match(/<section[^>]*\sid="([^"]+)"/g) || []).map((s) => s.match(/id="([^"]+)"/)[1]); }
function enlacesInternos(txt) {
  return (txt.match(/href="\.\.\/[^"#]+/g) || []).map((h) => h.slice(6)).sort();
}

function comprobar(id, idioma) {
  const errores = [];
  const avisos = [];
  const fOrig = path.join(RAIZ, 'temas', id, 'index.html');
  const fTrad = path.join(RAIZ, 'temas', id, idioma + '.html');
  if (!fs.existsSync(fTrad)) return { falta: true, errores, avisos };
  const o = fs.readFileSync(fOrig, 'utf8');
  const t = fs.readFileSync(fTrad, 'utf8');
  const rel = `temas/${id}/${idioma}.html`;
  const lang = (t.match(/<html[^>]*\slang="([^"]+)"/) || [])[1];
  if (!lang || lang.split('-')[0] !== idioma) errores.push(`${rel}: <html lang> debe ser "${idioma}"`);
  if (!new RegExp(`data-tema="${id}"`).test(t)) errores.push(`${rel}: falta data-tema="${id}"`);
  ['../../_comun/tema.css', '../../catalogo.js', '../../_comun/tema.js'].forEach((r) => {
    if (!t.includes(r)) errores.push(`${rel}: falta ${r}`);
  });
  const so = ids(o).join(','), st = ids(t).join(',');
  if (so !== st) errores.push(`${rel}: secciones distintas del original (${st} ≠ ${so})`);
  [['<pre', 'bloques de código'], ['<svg', 'SVG'], ['<table', 'tablas'], ['class="caja"', 'cajas de chuleta'], ['class="tab"', 'pestañas']].forEach(([m, n]) => {
    const a = o.split(m).length - 1, b = t.split(m).length - 1;
    if (a !== b) errores.push(`${rel}: ${n} ${b} ≠ ${a} del original`);
  });
  const eo = enlacesInternos(o).join(' '), et = enlacesInternos(t).join(' ');
  if (eo !== et) avisos.push(`${rel}: los enlaces internos no coinciden con el original`);
  if (t.length < o.length * 0.6) errores.push(`${rel}: parece incompleta (${t.length} vs ${o.length} caracteres)`);
  const texto = sinCodigo(t);
  const restos = RESTOS_ES.reduce((s, re) => s + contar(texto, re), 0);
  if (restos > 3) errores.push(`${rel}: quedan ${restos} palabras en español fuera del código`);
  return { falta: false, errores, avisos };
}

module.exports = { comprobar };

if (require.main === module) {
  const [idioma, ...lista] = process.argv.slice(2);
  if (!idioma) { console.log('Uso: node _herramientas/traduccion.js <idioma> [id …]'); process.exit(2); }
  const todos = fs.readdirSync(path.join(RAIZ, 'temas')).filter((d) => fs.existsSync(path.join(RAIZ, 'temas', d, 'index.html')));
  const objetivo = lista.length ? lista : todos;
  let faltan = 0, mal = 0;
  objetivo.forEach((id) => {
    const r = comprobar(id, idioma);
    if (r.falta) { faltan++; if (lista.length) console.log(`FALTA  temas/${id}/${idioma}.html`); return; }
    r.errores.forEach((e) => console.log('ERROR  ' + e));
    r.avisos.forEach((a) => console.log('AVISO  ' + a));
    if (r.errores.length) mal++;
  });
  console.log(`${idioma}: ${objetivo.length - faltan}/${objetivo.length} traducidas · ${mal} con errores`);
  process.exit(mal ? 1 : 0);
}
