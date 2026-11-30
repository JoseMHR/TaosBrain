# Guía de redacción de TaosBrain

TaosBrain es una web estática (se abre con doble clic, `file://`, sin servidor ni CDN) con fichas cortas para desarrolladores. Carpeta raíz: `conocimientos/aprendizaje/` (en este documento, `A/`).

## Qué hay que entregar por tema
Un único fichero `A/temas/<id>/index.html`, copiando la estructura de `A/_plantilla/index.html`. Modelo terminado a imitar: `A/temas/java-records/index.html` (léelo entero antes de empezar).

- `<title>` = `<Título> · TaosBrain`; `<body data-tema="<id>">` (exactamente el id de la carpeta).
- En `<head>` siempre: `../../_comun/tema.css`, `../../catalogo.js`, `../../_comun/tema.js` (en ese orden).
- **No** edites `A/catalogo.js`, `A/catalogo/*.js`, `A/_comun/*`, `A/index.html` ni temas que no sean los tuyos. Estilos propios, solo en un `<style>` dentro de tu página.

## Formato de una FICHA (tipo `ficha`)
Bloques en este orden (cada uno es `<section id="…" class="ficha-bloque">` con su `<h2>`):
1. `que-es` · `<h2><span class="num">1</span>Qué es</h2>` + `<div class="que-es">` con **3-5 líneas** (máx. ~90 palabras). Claro, directo, sin relleno, lo esencial en `<b>`.
2. `visual` · `<h2><span class="num">2</span>Visual</h2>` + `<div class="visual">` con **algo que se entienda de un vistazo**: un diagrama SVG inline (preferido cuando hay relaciones/flujo/capas), un `.flujo` de pasos, una comparación antes/después, una tabla pequeña o un ejemplo de código mínimo.
3. Opcional `practica` · `<h2>En la práctica</h2>`: el código o los comandos mínimos que hay que saber escribir (corto).
4. Opcional `errores` · `<h2>Errores típicos</h2>`: 3-5 viñetas.
5. `referencias` · `<h2><span class="num">3</span>Referencias</h2>` + `<ul class="referencias">` con 2-4 `<li><a href="URL">Nombre</a><span>qué encontrarás</span></li>`.

Toda la ficha debe leerse en **~5 minutos**. Mejor corta y precisa que larga.

## Formato de una CHULETA (tipo `chuleta`, "Resumen de lo básico")
Mismo esqueleto (`que-es` con 2 líneas, `visual` con un mapa/diagrama del tema, `referencias`) y, entre `visual` y `referencias`, una sección `chuleta` (`<h2>Chuleta</h2>`) con:
```html
<div class="chuleta-rejilla">
  <div class="caja"><h3>Colecciones</h3><pre><code>…</code></pre><ul><li>…</li></ul></div>
  …
</div>
```
Debe cubrir **absolutamente todo lo básico** del tema, muy apretado (10-16 cajas): sintaxis, tipos, colecciones, control de flujo, funciones/métodos, clases, errores, E/S, utilidades más usadas. Es la página para "se me ha olvidado cómo se hacía X".

**Ejemplos de chuleta: siempre el más básico posible** (petición del usuario, 30-nov-2026):
- Datos de andar por casa: `String[] frutas = {"Manzana", "Banana", "Naranja"}`, números `1, 2, 3`, `nombre = "Ana"`, `edad = 30`, `Persona`, `Animal → Perro/Gato`. Nada de dominios de negocio (pedidos, SKUs, stock, pagos) ni clases inventadas que el lector no conoce.
- Solo lo que se usa a diario. Fuera de la chuleta lo poco habitual o avanzado aunque exista de verdad (p. ej. `Deque`, `PriorityQueue`, PECS, `sealed`, locks, `deque`, `defaultdict`): eso va, si acaso, en su ficha, y **explicando qué es** la primera vez que aparece.
- Cada línea de código con su resultado en un comentario cuando ayude (`frutas.length; // 3`).

## Componentes CSS disponibles (ya existen)
`.que-es`, `.visual`, `.referencias`, `.chuleta-rejilla`, `.caja`, `.etq` (etiqueta pequeña), `.rejilla` / `.rejilla.dos` (tarjetas en rejilla), `.flujo > .paso + .flecha` (con `<b>` para el número o título del paso), `.tabs > .tab[data-titulo]` (pestañas), `table` (dentro de `.tabla-scroll` si es ancha), `pre[data-archivo] > code`, `.nota` / `.nota.hecho` / `.nota.consejo` / `.nota.aviso` / `.nota.empresa` (rótulo "En la práctica"), `.si` / `.no` / `.parcial` (celdas coloreadas), `.chip`, `ol.pasos`, `.barras > .fila` (barras comparativas con `--v:0..100`), `.tenue`, `.degradado` (texto con degradado, úsalo en una palabra del `<h1>`).
SVG: el CSS ya pone `svg text` con el color del texto (`class="t2"` para texto secundario). Usa colores con variables: `fill="var(--panel-2)"`, `stroke="var(--acento)"`, `fill="var(--acento)"`, `var(--acento-2)`, `var(--ok)`, `var(--aviso)`, `var(--peligro)`, `var(--borde)`. Pon siempre `viewBox`, sin `width`/`height` fijos grandes, y `role="img" aria-label="…"`. Que se lea bien en modo oscuro y claro.

## Reglas de contenido
- Español de España, sencillo aunque técnico. Términos técnicos en inglés cuando sea lo habitual (stream, bean, pod).
- **Herramientas que solo existen en una empresa NO tienen ficha** (plataformas de despliegue, portales, librerías o frameworks internos). Si hay detrás un concepto público, se explica el concepto con tecnología pública (p. ej. "varias implementaciones de una interfaz elegidas por clave", "librería compartida + microservicio"). Productos públicos (AWS, Atlassian, Rovo, WireMock, OpenShift, Dynatrace, Artifactory…) sí.
- **Cero referencias a empresas, clientes, consultoras, proyectos o personas reales.** Ejemplos neutros: tienda online, pedidos, clientes, productos, biblioteca, reservas. Nada de "banco"/"banca". Nombres de paquete tipo `com.ejemplo.tienda`.
- Versiones actuales (finales de 2026) cuando importen: Java 21/25 LTS, Spring Boot 4.x / Spring Framework 7, Angular moderno (standalone, signals, control flow `@if`/`@for`), Python 3.13+, etc. Si no estás seguro de un número de versión, no lo pongas.
- Código: Java con estilo Google (2 espacios), TypeScript/Python idiomático. **Escapa** `<` `>` `&` dentro de `<pre>` (`&lt;` `&gt;` `&amp;`). Nunca secretos reales: usa `${VAR}` o `<tu-token>` escapado.
- Referencias: **fuentes oficiales o de referencia** (documentación oficial, especificación, guía del autor/proyecto, MDN, OWASP, Scrum Guide, martinfowler.com…). Si puedes, comprueba cada URL con `webfetch`; si no puedes, usa la URL raíz de la documentación oficial que conozcas con seguridad. Nada de blogs aleatorios.

## Comprobación al terminar
Ejecuta `node conocimientos/aprendizaje/_herramientas/revisar.js` (desde `~/workspace`) y corrige **los errores de tus ficheros** (palabras prohibidas, enlaces rotos, data-tema). Ignora errores de ficheros que no son tuyos.
