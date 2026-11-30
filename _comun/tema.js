/* =====================================================================
   TaosBrain — motor común (todas las páginas).
   - Inicio:  <body data-pagina="inicio"> + <main id="app"> (index.html;
              con ?area=<id> pinta la vista de esa área)
   - Tema:    <body data-tema="<id>"> + <main class="contenido">…</main>
              y cargar ../../catalogo.js y ../../_comun/tema.js en <head>
   Monta: fondo animado, barra superior (marca · áreas · buscador · idioma ·
   controles), panel izquierdo del área, migas, metadatos, índice derecho,
   anterior/siguiente, pestañas, autoevaluación, copiar código y progreso.
   Idiomas: textos de interfaz en i18n/<idioma>.js; contenido traducido de un
   tema en temas/<id>/<idioma>.html; si falta, traducción del navegador.
   ===================================================================== */
(function () {
  'use strict';

  var CLAVE_PROGRESO = 'aprendizaje.progreso';
  var CLAVE_COLOR = 'aprendizaje.color';
  var CLAVE_ANIMACION = 'aprendizaje.animacion';
  var CLAVE_IDIOMA = 'aprendizaje.idioma';
  var CLAVE_AUTOTRAD = 'aprendizaje.autotraducir';
  var CADUCA_DIAS_DEFECTO = 365;
  var NUEVO_DIAS = 14;

  function leer(clave, defecto) {
    try { var v = JSON.parse(localStorage.getItem(clave)); return v === null ? defecto : v; } catch (e) { return defecto; }
  }
  function guardar(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ }
  }
  function el(etiqueta, atributos, html) {
    var n = document.createElement(etiqueta);
    Object.keys(atributos || {}).forEach(function (k) { n.setAttribute(k, atributos[k]); });
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function diasDesde(iso) { return Math.floor((Date.now() - new Date(iso + 'T00:00:00').getTime()) / 86400000); }

  var raizDoc = document.documentElement;
  var sinMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raizDoc.dataset.color = leer(CLAVE_COLOR, 'oscuro');
  raizDoc.dataset.animacion = leer(CLAVE_ANIMACION, sinMovimiento ? 'no' : 'si');

  /* ---------- Datos del catálogo + idioma ---------- */
  var T = window.TAOS || window.CATALOGO || { areas: [], temas: [] };
  var AREAS = T.areas || [];
  var LANG = T.idioma || 'es';
  var I18N = T.i18n || {};
  var BASE = (I18N.es && I18N.es.ui) || {};
  var TR = I18N[LANG] || {};
  var UI = Object.assign({}, BASE, TR.ui || {});
  var TRADUCIDOS = T.traducidos || {};
  function t(clave, vars) {
    var s = UI[clave] !== undefined ? UI[clave] : (BASE[clave] !== undefined ? BASE[clave] : clave);
    Object.keys(vars || {}).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function nombreIdioma(id) { return ((T.IDIOMAS || []).filter(function (i) { return i.id === id; })[0] || {}).nombre || id; }

  if (Array.isArray(T.publicados)) {
    (T.temas || []).forEach(function (x) { if (x.pendiente === undefined) x.pendiente = T.publicados.indexOf(x.id) < 0; });
  }
  // Superponer la traducción del catálogo (se guarda el español para el buscador)
  AREAS.forEach(function (a) {
    var ta = (TR.areas || {})[a.id] || {};
    a.es = { nombre: a.nombre, resumen: a.resumen };
    if (ta.nombre) a.nombre = ta.nombre;
    if (ta.corto) a.corto = ta.corto;
    if (ta.resumen) a.resumen = ta.resumen;
    (a.secciones || []).forEach(function (s) {
      s.es = s.nombre;
      var ts = (TR.secciones || {})[a.id + '/' + s.id];
      if (ts) s.nombre = ts;
    });
  });
  (T.temas || []).forEach(function (x) {
    var tt = (TR.temas || {})[x.id] || {};
    x.es = { titulo: x.titulo, resumen: x.resumen };
    if (tt.titulo) x.titulo = tt.titulo;
    if (tt.resumen) x.resumen = tt.resumen;
    if (tt.etiquetas) x.etiquetas = (x.etiquetas || []).concat(tt.etiquetas);
  });

  function area(id) { return AREAS.filter(function (a) { return a.id === id; })[0]; }
  function seccion(a, id) { return ((a && a.secciones) || []).filter(function (s) { return s.id === id; })[0]; }
  function tema(id) { return (T.temas || []).filter(function (x) { return x.id === id; })[0]; }
  function temasDe(areaId, seccionId) {
    return (T.temas || []).filter(function (x) { return x.area === areaId && (!seccionId || x.seccion === seccionId); });
  }
  function ordenados(areaId) {
    var a = area(areaId), lista = [];
    ((a && a.secciones) || []).forEach(function (s) { lista = lista.concat(temasDe(areaId, s.id)); });
    return lista;
  }
  function progreso(id, valor) {
    var p = leer(CLAVE_PROGRESO, {});
    if (valor === undefined) return p[id] || { pct: 0 };
    p[id] = Object.assign(p[id] || {}, valor, { visto: new Date().toISOString().slice(0, 10) });
    guardar(CLAVE_PROGRESO, p);
    return p[id];
  }
  function tipo(x) { return t('tipo.' + (x.tipo || 'ficha')); }
  function nivel(x) { return t('nivel.' + x.nivel); }

  /* Rótulos de las notas (los pinta el CSS con var(--txt-…)) */
  ['nota', 'hecho', 'inferencia', 'consejo', 'aviso', 'empresa'].forEach(function (k) {
    raizDoc.style.setProperty('--txt-' + k, JSON.stringify(t('nota.' + k)));
  });

  /* ---------- Fondo animado (manchas + rejilla + red) ---------- */
  var red = { activa: false, puntos: [], ctx: null, lienzo: null, raf: 0 };
  function montarFondo() {
    if (document.querySelector('.fondo')) return;
    var fondo = el('div', { class: 'fondo', 'aria-hidden': 'true' },
      '<div class="mancha m1"></div><div class="mancha m2"></div><div class="mancha m3"></div>' +
      '<div class="rejilla"></div><canvas></canvas>');
    document.body.prepend(fondo);
    red.lienzo = fondo.querySelector('canvas');
    red.ctx = red.lienzo.getContext('2d');
    window.addEventListener('resize', redimensionar);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { pararRed(); } else { arrancarRedSiToca(); } });
    redimensionar();
    arrancarRedSiToca();
  }
  function redimensionar() {
    if (!red.lienzo) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    red.lienzo.width = window.innerWidth * dpr;
    red.lienzo.height = window.innerHeight * dpr;
    red.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, window.innerWidth * window.innerHeight / 16000));
    red.puntos = [];
    for (var i = 0; i < n; i++) {
      red.puntos.push({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: 1 + Math.random() * 1.6 });
    }
  }
  function pasoRed() {
    var ctx = red.ctx, w = window.innerWidth, h = window.innerHeight, p = red.puntos, d2max = 140 * 140;
    var c1 = getComputedStyle(raizDoc).getPropertyValue('--acento').trim() || '#5b9dff';
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < p.length; i++) {
      var a = p[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      for (var j = i + 1; j < p.length; j++) {
        var b = p[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < d2max) {
          ctx.globalAlpha = (1 - d2 / d2max) * .35;
          ctx.strokeStyle = c1; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.globalAlpha = .75; ctx.fillStyle = c1;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    red.raf = requestAnimationFrame(pasoRed);
  }
  function arrancarRedSiToca() {
    if (red.activa || !red.ctx || raizDoc.dataset.animacion !== 'si' || document.hidden) return;
    red.activa = true; red.raf = requestAnimationFrame(pasoRed);
  }
  function pararRed() { red.activa = false; cancelAnimationFrame(red.raf); }
  function ponerAnimacion(si) {
    raizDoc.dataset.animacion = si ? 'si' : 'no';
    guardar(CLAVE_ANIMACION, raizDoc.dataset.animacion);
    if (si) { arrancarRedSiToca(); } else { pararRed(); if (red.ctx) red.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
  }

  /* ---------- URLs (con la página traducida si existe) ---------- */
  function tieneTraduccion(id, lang) { return lang === 'es' || (TRADUCIDOS[id] || []).indexOf(lang) >= 0; }
  function urlTema(raiz, id, lang) {
    var l = lang || LANG;
    var fichero = (l !== 'es' && tieneTraduccion(id, l)) ? l + '.html' : 'index.html';
    return raiz + 'temas/' + encodeURIComponent(id) + '/' + fichero;
  }
  function urlArea(raiz, id) { return raiz + 'index.html?area=' + encodeURIComponent(id); }

  /* ---------- Barra superior ---------- */
  function crearControles() {
    var c = el('span', { class: 'controles' });
    c.innerHTML =
      '<label class="interruptor" title="' + esc(t('ctrl.animacionTitulo')) + '"><input type="checkbox" data-accion="animacion">' +
      '<span class="pista-int"></span><span class="etq-anim">' + esc(t('ctrl.animacion')) + '</span></label>' +
      '<button class="boton" type="button" data-accion="color" title="' + esc(t('ctrl.colorTitulo')) + '"></button>';
    var casilla = c.querySelector('[data-accion="animacion"]');
    casilla.checked = raizDoc.dataset.animacion === 'si';
    casilla.addEventListener('change', function () { ponerAnimacion(casilla.checked); });
    var bc = c.querySelector('[data-accion="color"]');
    var pintar = function () { bc.textContent = raizDoc.dataset.color === 'claro' ? t('ctrl.oscuro') : t('ctrl.claro'); };
    bc.addEventListener('click', function () {
      raizDoc.dataset.color = raizDoc.dataset.color === 'claro' ? 'oscuro' : 'claro';
      guardar(CLAVE_COLOR, raizDoc.dataset.color); pintar();
    });
    pintar();
    return c;
  }

  function crearSelectorIdioma(raiz) {
    var caja = el('label', { class: 'selector-idioma', title: t('idioma') });
    var sel = el('select', { 'aria-label': t('idioma') });
    (T.IDIOMAS || []).forEach(function (i) {
      var o = el('option', { value: i.id });
      o.textContent = i.nombre;
      if (i.id === LANG) o.selected = true;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      var nuevo = sel.value;
      guardar(CLAVE_IDIOMA, nuevo);
      var id = document.body.dataset.tema;
      if (id) { window.location.href = urlTema('../../', id, nuevo); } else { window.location.reload(); }
    });
    caja.appendChild(sel);
    return caja;
  }

  function crearBuscador(raiz, grande) {
    var caja = el('div', { class: 'buscador' + (grande ? ' grande' : ''), role: 'search' });
    caja.innerHTML = '<input type="search" placeholder="' + esc(grande ? t('buscar.largo') : t('buscar.corto')) +
      '" aria-label="' + esc(t('buscar.aria')) + '" autocomplete="off">' + (grande ? '' : '<kbd>/</kbd>') + '<div class="resultados" role="listbox"></div>';
    var input = caja.querySelector('input'), res = caja.querySelector('.resultados'), sel = -1;
    function pintar() {
      var q = norm(input.value).trim();
      if (!q) { res.classList.remove('abierto'); return; }
      var palabras = q.split(/\s+/);
      var hits = (T.temas || []).map(function (x) {
        var a = area(x.area) || {}, s = seccion(a, x.seccion) || {};
        var texto = norm([x.titulo, x.resumen, x.es.titulo, x.es.resumen, (x.etiquetas || []).join(' '),
        a.nombre, (a.es || {}).nombre, s.nombre, s.es].join(' '));
        if (!palabras.every(function (p) { return texto.indexOf(p) >= 0; })) return null;
        var puntos = (norm(x.titulo).indexOf(q) >= 0 ? 10 : 0) + (x.pendiente ? -20 : 0);
        return { x: x, a: a, s: s, p: puntos };
      }).filter(Boolean).sort(function (m, n) { return n.p - m.p; }).slice(0, 12);
      res.innerHTML = hits.length ? hits.map(function (h) {
        return '<a href="' + (h.x.pendiente ? urlArea(raiz, h.x.area) : urlTema(raiz, h.x.id)) + '" style="--c:' + h.a.color + '">' +
          '<span class="r-sigla">' + esc(h.a.sigla) + '</span><span class="r-titulo">' + esc(h.x.titulo) +
          (h.x.pendiente ? ' <span class="insignia pronto">' + esc(t('insignia.pronto')) + '</span>' : '') + '</span>' +
          '<span class="r-ruta">' + esc(h.a.corto) + ' › ' + esc(h.s.nombre) + ' · ' + esc(tipo(h.x)) + '</span></a>';
      }).join('') : '<div class="vacio-r">' + esc(t('buscar.nada', { x: input.value })) + '</div>';
      sel = -1;
      res.classList.add('abierto');
    }
    input.addEventListener('input', pintar);
    input.addEventListener('focus', pintar);
    input.addEventListener('keydown', function (e) {
      var items = res.querySelectorAll('a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        sel = Math.max(0, Math.min(items.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1)));
        items.forEach(function (a, i) { a.classList.toggle('sel', i === sel); });
      } else if (e.key === 'Enter' && items.length) {
        window.location.href = items[Math.max(0, sel)].getAttribute('href');
      } else if (e.key === 'Escape') { input.blur(); res.classList.remove('abierto'); }
    });
    document.addEventListener('click', function (e) { if (!caja.contains(e.target)) res.classList.remove('abierto'); });
    return caja;
  }

  function montarBarra(raiz, areaActual) {
    var barra = el('header', { class: 'barra-sup' });
    barra.innerHTML =
      '<button class="boton boton-menu" type="button" aria-label="' + esc(t('nav.menu')) + '">☰</button>' +
      '<a class="marca" href="' + raiz + 'index.html"><span class="logo">TB</span><span>Taos<b>Brain</b></span></a>';
    var nav = el('nav', { class: 'areas-nav', 'aria-label': t('nav.areas') });
    var boton = el('button', { class: 'boton-areas', type: 'button', 'aria-expanded': 'false' }, esc(t('nav.areas')) + ' <span aria-hidden="true">▾</span>');
    var menu = el('div', { class: 'menu-areas', role: 'menu' });
    AREAS.forEach(function (a) {
      var l = el('a', { href: urlArea(raiz, a.id), style: '--c:' + a.color, role: 'menuitem' },
        '<span class="sigla">' + esc(a.sigla) + '</span><span><b>' + esc(a.nombre) + '</b><small>' + esc(a.resumen) + '</small></span>');
      if (areaActual && a.id === areaActual.id) l.classList.add('activo');
      menu.appendChild(l);
    });
    var abrir = function (si) { nav.classList.toggle('abierto', si); boton.setAttribute('aria-expanded', si ? 'true' : 'false'); };
    boton.addEventListener('click', function (e) { e.stopPropagation(); abrir(!nav.classList.contains('abierto')); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) abrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abrir(false); });
    nav.appendChild(boton);
    nav.appendChild(menu);
    if (areaActual) {
      var actual = el('a', { class: 'area-actual', href: urlArea(raiz, areaActual.id), style: '--c:' + areaActual.color });
      actual.textContent = areaActual.nombre;
      nav.appendChild(actual);
    }
    barra.appendChild(nav);
    if (!areaActual) barra.querySelector('.boton-menu').classList.add('nunca');
    barra.appendChild(crearBuscador(raiz, false));
    barra.appendChild(crearSelectorIdioma(raiz));
    barra.appendChild(crearControles());
    barra.querySelector('.boton-menu').addEventListener('click', function () { document.body.classList.toggle('menu-abierto'); });
    document.body.prepend(barra);
    document.addEventListener('keydown', function (e) {
      var tag = e.target.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') { e.preventDefault(); barra.querySelector('.buscador input').focus(); }
    });
  }

  /* ---------- Panel izquierdo del área ---------- */
  function crearPanel(raiz, a, idActual) {
    var panel = el('aside', { class: 'panel-areas', 'aria-label': t('nav.temasDe', { x: a.nombre }), style: '--c:' + a.color });
    var html = '<a class="p-area" href="' + urlArea(raiz, a.id) + '"><span>' + esc(a.sigla) + '</span>' + esc(a.nombre) + '</a>';
    var actual = tema(idActual);
    a.secciones.forEach(function (s) {
      var lista = temasDe(a.id, s.id);
      if (!lista.length) return;
      var abierta = !actual || actual.seccion === s.id || lista.length <= 4;
      html += '<details' + (abierta ? ' open' : '') + '><summary>' + esc(s.nombre) + '</summary>';
      lista.forEach(function (x) {
        var marca = x.tipo === 'guia' ? '<span class="mini guia">' + esc(t('mini.guia')) + '</span>'
          : x.tipo === 'chuleta' ? '<span class="mini chuleta">' + esc(t('mini.chuleta')) + '</span>' : '';
        if (x.pendiente) {
          html += '<span class="p-tema pendiente" title="' + esc(t('pendiente.titulo')) + '">' + esc(x.titulo) + '<span class="mini">' + esc(t('mini.pronto')) + '</span></span>';
        } else {
          html += '<a class="p-tema' + (x.id === idActual ? ' activo' : '') + '" href="' + urlTema(raiz, x.id) + '">' + esc(x.titulo) + marca + '</a>';
        }
      });
      html += '</details>';
    });
    panel.innerHTML = html;
    return panel;
  }

  function montarIndiceDerecho(main) {
    var secciones = Array.prototype.slice.call(main.querySelectorAll(':scope > section[id]'));
    if (secciones.length < 3) return null;
    var toc = el('nav', { class: 'toc', 'aria-label': t('nav.enEstaPagina') }, '<div class="toc-titulo">' + esc(t('nav.enEstaPagina')) + '</div>');
    var pintarEnlaces = function () {
      toc.querySelectorAll('a').forEach(function (a) { a.remove(); });
      secciones.forEach(function (s) {
        var h = s.querySelector('h2');
        var a = el('a', { href: '#' + s.id });
        a.textContent = (h && (h.dataset.corto || h.textContent.replace(/^\d+\s*/, ''))) || s.id;
        toc.appendChild(a);
      });
    };
    pintarEnlaces();
    toc.repintar = pintarEnlaces;
    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (!e.isIntersecting) return;
          toc.querySelectorAll('a').forEach(function (a) { a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      secciones.forEach(function (s) { obs.observe(s); });
    }
    return toc;
  }

  /* ---------- Página de tema ---------- */
  function montarMeta(info, a) {
    var hero = document.querySelector('.hero');
    if (!hero || !info) return;
    var s = seccion(a, info.seccion) || {};
    var migas = el('div', { class: 'migas', 'data-no-traducir': '' },
      '<a href="../../index.html">' + esc(t('nav.inicio')) + '</a><span class="sep">›</span><a href="' + urlArea('../../', a.id) + '">' + esc(a.nombre) +
      '</a><span class="sep">›</span><span>' + esc(s.nombre || '') + '</span>');
    hero.prepend(migas);
    var meta = el('div', { class: 'meta-tema', 'data-no-traducir': '' });
    meta.innerHTML = [
      '<span class="chip color" style="background:' + a.color + '">' + esc(tipo(info)) + '</span>',
      info.nivel ? '<span class="chip">' + esc(t('meta.nivel', { x: nivel(info) })) + '</span>' : '',
      info.minutos ? '<span class="chip">' + esc(t('meta.minutos', { n: info.minutos })) + '</span>' : '',
      info.verificado ? '<span class="chip">' + esc(t('meta.verificado', { x: info.verificado })) + '</span>' : ''
    ].join('');
    hero.appendChild(meta);
    var caduca = info.caducaDias || CADUCA_DIAS_DEFECTO;
    if (info.verificado && diasDesde(info.verificado) > caduca) {
      hero.appendChild(el('div', { class: 'aviso-caducado', 'data-no-traducir': '' },
        t('meta.caducado', { n: diasDesde(info.verificado), m: caduca, x: esc(info.id) })));
    }
  }

  function montarAnteriorSiguiente(main, info) {
    var lista = ordenados(info.area).filter(function (x) { return !x.pendiente; });
    var i = lista.map(function (x) { return x.id; }).indexOf(info.id);
    if (i < 0) return;
    var caja = el('nav', { class: 'anterior-siguiente', 'aria-label': t('nav.entreTemas'), 'data-no-traducir': '' });
    if (lista[i - 1]) caja.innerHTML += '<a href="' + urlTema('../../', lista[i - 1].id) + '"><small>' + esc(t('nav.anterior')) + '</small>' + esc(lista[i - 1].titulo) + '</a>';
    if (lista[i + 1]) caja.innerHTML += '<a class="sig" href="' + urlTema('../../', lista[i + 1].id) + '"><small>' + esc(t('nav.siguiente')) + '</small>' + esc(lista[i + 1].titulo) + '</a>';
    main.appendChild(caja);
  }

  function montarPie(main, id) {
    var pie = el('div', { class: 'pie-tema', 'data-no-traducir': '' });
    pie.innerHTML = '<span class="tenue">' + esc(t('pie.texto')) + '</span><button class="boton primario" type="button" data-accion="completar"></button>';
    var boton = pie.querySelector('button');
    var pintar = function () { boton.textContent = progreso(id).pct >= 100 ? t('pie.desmarcar') : t('pie.marcar'); };
    boton.addEventListener('click', function () { progreso(id, { pct: progreso(id).pct >= 100 ? 95 : 100 }); pintar(); });
    main.appendChild(pie);
    pintar();
  }

  function montarPestanas() {
    document.querySelectorAll('.tabs').forEach(function (tabs) {
      var paneles = Array.prototype.slice.call(tabs.querySelectorAll(':scope > .tab'));
      var botones = el('div', { class: 'tabs-botones', role: 'tablist' });
      paneles.forEach(function (p, i) {
        var b = el('button', { type: 'button', role: 'tab' });
        b.textContent = p.dataset.titulo || t('tabs.opcion', { n: i + 1 });
        b.addEventListener('click', function () {
          paneles.forEach(function (q, j) { q.classList.toggle('activo', i === j); });
          botones.querySelectorAll('button').forEach(function (c, j) { c.classList.toggle('activo', i === j); });
        });
        botones.appendChild(b);
      });
      tabs.prepend(botones);
      if (botones.firstChild) botones.firstChild.click();
    });
  }

  function montarQuizzes() {
    document.querySelectorAll('.quiz').forEach(function (q) {
      var correcta = parseInt(q.dataset.correcta, 10);
      var opciones = q.querySelectorAll('ol > li');
      opciones.forEach(function (li, i) {
        li.setAttribute('role', 'button'); li.tabIndex = 0;
        var responder = function () {
          if (q.classList.contains('respondida')) return;
          q.classList.add('respondida');
          li.classList.add(i + 1 === correcta ? 'correcta' : 'incorrecta');
          if (opciones[correcta - 1]) opciones[correcta - 1].classList.add('correcta');
        };
        li.addEventListener('click', responder);
        li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); responder(); } });
      });
    });
  }

  function montarCopiar() {
    document.querySelectorAll('pre').forEach(function (pre) {
      var b = el('button', { class: 'boton copiar', type: 'button', 'data-no-traducir': '' }, esc(t('codigo.copiar')));
      b.addEventListener('click', function () {
        var texto = (pre.querySelector('code') || pre).innerText;
        if (navigator.clipboard) navigator.clipboard.writeText(texto).then(function () {
          b.textContent = t('codigo.copiado'); setTimeout(function () { b.textContent = t('codigo.copiar'); }, 1200);
        }, function () { });
      });
      pre.appendChild(b);
    });
  }

  function montarLectura(id) {
    var barra = el('div', { class: 'progreso-lectura' });
    document.body.prepend(barra);
    var maximo = progreso(id).pct || 0, pendiente = false;
    function medir() {
      pendiente = false;
      var alto = document.documentElement.scrollHeight - window.innerHeight;
      var pct = alto > 0 ? Math.min(100, Math.round(window.scrollY / alto * 100)) : 100;
      barra.style.width = pct + '%';
      if (pct > maximo + 4 && maximo < 100) { maximo = Math.min(95, pct); progreso(id, { pct: maximo }); }
    }
    window.addEventListener('scroll', function () { if (!pendiente) { pendiente = true; requestAnimationFrame(medir); } }, { passive: true });
    progreso(id, { pct: maximo });
    medir();
  }

  /* ---------- Traducción del contenido de un tema ----------
     1) existe temas/<id>/<idioma>.html → ya se enlaza directamente (urlTema)
     2) si no, Translator API del navegador (Chrome, en local) bajo petición
     3) si no hay API, aviso de que se muestra en español */
  function nodosDeTexto(raiz) {
    var lista = [];
    var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !/[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest('pre, code, kbd, script, style, [data-no-traducir], .aviso-traduccion')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (w.nextNode()) lista.push(w.currentNode);
    return lista;
  }
  function traducirContenido(main, aviso, toc) {
    aviso.querySelector('.trad-msg').textContent = t('trad.traduciendo');
    var boton = aviso.querySelector('button');
    if (boton) boton.disabled = true;
    window.Translator.create({ sourceLanguage: 'es', targetLanguage: LANG }).then(function (tr) {
      var nodos = nodosDeTexto(main), i = 0;
      function lote() {
        var trozo = nodos.slice(i, i + 12);
        i += 12;
        if (!trozo.length) {
          raizDoc.lang = LANG;
          aviso.querySelector('.trad-msg').textContent = t('trad.hecha');
          if (boton) { boton.textContent = t('trad.original'); boton.disabled = false; boton.onclick = function () { guardar(CLAVE_AUTOTRAD, false); window.location.reload(); }; }
          guardar(CLAVE_AUTOTRAD, true);
          if (toc && toc.repintar) toc.repintar();
          return;
        }
        Promise.all(trozo.map(function (n) {
          var m = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
          return tr.translate(m[2]).then(function (x) { n.nodeValue = m[1] + x + m[3]; }, function () { });
        })).then(lote);
      }
      lote();
    }).catch(function () {
      aviso.querySelector('.trad-msg').textContent = t('trad.error') + ' ' + t('trad.consejo');
      if (boton) boton.remove();
    });
  }
  function montarTraduccion(main, toc) {
    var idiomaPagina = (raizDoc.getAttribute('lang') || 'es').split('-')[0];
    if (LANG === idiomaPagina) return;
    var aviso = el('div', { class: 'aviso-traduccion', 'data-no-traducir': '' },
      '<span class="trad-msg">' + esc(t('trad.sinTraducir', { x: nombreIdioma(LANG) })) + '</span>');
    var hero = main.querySelector('.hero');
    if (hero) { hero.appendChild(aviso); } else { main.prepend(aviso); }
    if (!('Translator' in window) || idiomaPagina !== 'es') {
      aviso.querySelector('.trad-msg').textContent += ' ' + t('trad.consejo');
      return;
    }
    window.Translator.availability({ sourceLanguage: 'es', targetLanguage: LANG }).then(function (estado) {
      if (estado === 'unavailable') { aviso.querySelector('.trad-msg').textContent += ' ' + t('trad.consejo'); return; }
      var b = el('button', { class: 'boton primario', type: 'button' }, esc(t('trad.boton')));
      b.addEventListener('click', function () { traducirContenido(main, aviso, toc); });
      aviso.appendChild(b);
      if (estado === 'available' && leer(CLAVE_AUTOTRAD, false)) traducirContenido(main, aviso, toc);
    }, function () { aviso.querySelector('.trad-msg').textContent += ' ' + t('trad.consejo'); });
  }

  function paginaTema(id) {
    var info = tema(id);
    var a = info ? area(info.area) : null;
    var main = document.querySelector('main.contenido');
    montarBarra('../../', a);
    if (!info || !a || !main) { console.warn('[TaosBrain] tema "' + id + '" no está en el catálogo'); return; }
    // Si el idioma elegido es otro y existe su página, ir a ella
    var idiomaPagina = (raizDoc.getAttribute('lang') || 'es').split('-')[0];
    if (LANG !== idiomaPagina && tieneTraduccion(id, LANG)) { window.location.replace(urlTema('../../', id, LANG)); return; }
    document.title = info.titulo + ' · TaosBrain';
    montarMeta(info, a);
    var marco = el('div', { class: 'marco', style: '--c:' + a.color });
    main.parentNode.insertBefore(marco, main);
    marco.appendChild(crearPanel('../../', a, id));
    marco.appendChild(main);
    var toc = montarIndiceDerecho(main);
    if (toc) { marco.appendChild(toc); } else { marco.classList.add('sin-toc'); }
    montarPie(main, id);
    montarAnteriorSiguiente(main, info);
    montarPestanas(); montarQuizzes(); montarCopiar(); montarLectura(id);
    montarTraduccion(main, toc);
  }

  /* ---------- Inicio y vista de área (index.html) ---------- */
  function tarjetaTema(raiz, x, conRuta) {
    var a = area(x.area) || {}, s = seccion(a, x.seccion) || {};
    var p = progreso(x.id).pct || 0;
    var insignia = x.pendiente ? '<span class="insignia pronto">' + esc(t('insignia.pronto')) + '</span>'
      : p >= 100 ? '<span class="insignia hecho">' + esc(t('insignia.aprendido')) + '</span>'
        : (x.verificado && diasDesde(x.verificado) > (x.caducaDias || CADUCA_DIAS_DEFECTO)) ? '<span class="insignia revisar">' + esc(t('insignia.revisar')) + '</span>'
          : (x.creado && diasDesde(x.creado) <= NUEVO_DIAS) ? '<span class="insignia nuevo">' + esc(t('insignia.nuevo')) + '</span>' : '';
    var marca = x.tipo === 'guia' ? '<span class="mini guia">' + esc(t('mini.guia')) + '</span>'
      : x.tipo === 'chuleta' ? '<span class="mini chuleta">' + esc(t('mini.chuleta')) + '</span>' : '';
    var etiqueta = x.pendiente ? 'div' : 'a';
    return '<' + etiqueta + ' class="tarjeta-tema' + (x.pendiente ? ' pendiente' : '') + '"' + (x.pendiente ? '' : ' href="' + urlTema(raiz, x.id) + '"') +
      ' style="--c:' + a.color + '"><span class="tt">' + esc(x.titulo) + '<span>' + marca + ' ' + insignia + '</span></span>' +
      '<p>' + esc(x.resumen) + '</p>' + (conRuta ? '<span class="ruta">' + esc(a.corto) + ' › ' + esc(s.nombre) + '</span>' : '') + '</' + etiqueta + '>';
  }

  function paginaInicio() {
    var app = document.getElementById('app');
    var params = new URLSearchParams(window.location.search);
    var a = area(params.get('area'));
    raizDoc.lang = LANG;
    montarBarra('', a);
    if (a) { vistaArea(app, a); return; }
    document.title = 'TaosBrain · ' + t('lema');
    var listos = (T.temas || []).filter(function (x) { return !x.pendiente; });
    var aprendidos = listos.filter(function (x) { return progreso(x.id).pct >= 100; }).length;
    var b = function (n) { return '<b>' + n + '</b>'; };
    app.className = 'inicio';
    app.innerHTML =
      '<section class="inicio-hero"><h1>Taos<span class="degradado">Brain</span></h1><p>' + esc(t('lema')) + ': ' + esc(t('inicio.sub')) +
      '</p><div id="busca-grande"></div><div class="cifras"><span>' + t('inicio.areas', { n: b(AREAS.length) }) + '</span><span>' +
      t('inicio.temas', { n: b(listos.length) }) + '</span><span>' + t('inicio.planificados', { n: b((T.temas || []).length - listos.length) }) +
      '</span><span>' + t('inicio.aprendidos', { n: b(aprendidos) }) + '</span></div></section>' +
      '<div class="rejilla-areas">' + AREAS.map(function (ar) {
        var todos = temasDe(ar.id), hechos = todos.filter(function (x) { return !x.pendiente; }).length;
        return '<a class="tarjeta-area" href="' + urlArea('', ar.id) + '" style="--c:' + ar.color + '"><div class="cab"><span class="sigla">' + esc(ar.sigla) +
          '</span><h3>' + esc(ar.nombre) + '</h3></div><p>' + esc(ar.resumen) + '</p><div class="secs">' +
          ar.secciones.map(function (s) { return '<span>' + esc(s.nombre) + '</span>'; }).join('') + '</div>' +
          '<span class="cuenta">' + esc(t('area.cuenta', { n: hechos, m: todos.length - hechos })) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="bloque-titulo"><h2>' + esc(t('inicio.ultimos')) + '</h2></div><div class="lista-temas">' +
      listos.slice().sort(function (x, y) { return (y.creado || '').localeCompare(x.creado || ''); }).slice(0, 9)
        .map(function (x) { return tarjetaTema('', x, true); }).join('') + '</div>';
    document.getElementById('busca-grande').appendChild(crearBuscador('', true));
  }

  function vistaArea(app, a) {
    document.title = a.nombre + ' · TaosBrain';
    var marco = el('div', { class: 'marco sin-toc', style: '--c:' + a.color });
    app.parentNode.insertBefore(marco, app);
    marco.appendChild(crearPanel('', a, null));
    app.className = 'contenido';
    marco.appendChild(app);
    var html = '<div class="migas"><a href="index.html">' + esc(t('nav.inicio')) + '</a><span class="sep">›</span><span>' + esc(a.nombre) + '</span></div>' +
      '<div class="area-cab"><span class="sigla">' + esc(a.sigla) + '</span><div><h1>' + esc(a.nombre) + '</h1><p class="tenue" style="margin:.2rem 0 0">' +
      esc(a.resumen) + '</p></div></div>';
    a.secciones.forEach(function (s) {
      var lista = temasDe(a.id, s.id);
      html += '<div class="bloque-titulo"><h2>' + esc(s.nombre) + '</h2><span class="tenue">' + lista.filter(function (x) { return !x.pendiente; }).length +
        ' / ' + lista.length + '</span></div>';
      html += lista.length ? '<div class="lista-temas">' + lista.map(function (x) { return tarjetaTema('', x, false); }).join('') + '</div>'
        : '<p class="tenue">' + esc(t('area.vacia')) + '</p>';
    });
    app.innerHTML = html;
  }

  function montarPieGlobal() {
    var pie = el('footer', { class: 'pie-global' });
    var urlSaga = LANG === 'es' ? 'https://josemhr.github.io/SagaLazaro/' : 'https://josemhr.github.io/SagaLazaro/?lang=en';
    pie.innerHTML =
      '<div class="pie-global-interior">' +
        '<div class="pie-global-enlaces">' +
          '<a href="https://josemhr.github.io/JoseMHR/" target="_blank" rel="noopener">💼 ' + esc(t('footer.portfolio')) + '</a>' +
          '<a href="' + urlSaga + '" target="_blank" rel="noopener">📖 ' + esc(t('footer.libros')) + '</a>' +
          '<a href="https://josemhr.github.io/TaosGameMaker/" target="_blank" rel="noopener">⚔️ ' + esc(t('footer.motor')) + '</a>' +
          '<a href="https://play.google.com/store/apps/details?id=com.taosworld.ecosdelaverdad" target="_blank" rel="noopener">🎮 ' + esc(t('footer.juego')) + '</a>' +
        '</div>' +
        '<div class="pie-global-copy">' + esc(t('footer.copy')) + '</div>' +
      '</div>';
    document.body.appendChild(pie);
  }

  document.addEventListener('DOMContentLoaded', function () {
    montarFondo();
    if (document.body.dataset.tema) { paginaTema(document.body.dataset.tema); } else { paginaInicio(); }
    montarPieGlobal();
  });

  window.TaosBrain = { area: area, tema: tema, t: t, idioma: LANG };
})();
