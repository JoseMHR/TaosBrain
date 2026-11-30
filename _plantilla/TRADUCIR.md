# Cómo traducir una página de TaosBrain

A/ = la carpeta `aprendizaje/` (raíz de TaosBrain). Cada tema es A/temas/<id>/index.html (en español).
La traducción a otro idioma es A/temas/<id>/<idioma>.html, en la MISMA carpeta. La web la abre sola
cuando el usuario elige ese idioma. Ejemplo ya hecho: A/temas/java-records/en.html (compáralo con su index.html).

## Cómo traducir cada página
1. Lee A/temas/<id>/index.html y escribe A/temas/<id>/<idioma>.html con EXACTAMENTE el mismo HTML.
2. Cambia `<html lang="es">` por `<html lang="<idioma>">`. Mantén `data-tema`, los `<link>`/`<script>` (rutas `../../…`), ids, clases, `href`, `viewBox`, coordenadas y estilos tal cual.
3. Traduce TODO el texto visible: `<title>` (deja " · TaosBrain"), hero, párrafos, listas, tablas, notas, textos `<text>`/`<tspan>` de los SVG, atributos `aria-label`, `alt`, `title`, `data-titulo` (pestañas) y la parte descriptiva de `data-archivo` (los nombres de fichero se quedan).
4. Código (`<pre>`, `<code>`): NO cambies el código. Traduce solo comentarios y textos que verá una persona (mensajes, strings de ejemplo como "Hola"). Identificadores, comandos, claves YAML/JSON y nombres propios se quedan. Mantén el escapado (`&lt;` `&gt;` `&amp;`).
5. En los SVG, si el texto traducido es más largo, ajusta solo `font-size` o parte la línea en dos `<text>` para que no se solape ni se salga; no muevas el resto del dibujo.
6. Los enlaces a otros temas se quedan como `../<otro>/index.html` (la web redirige al idioma elegido).
7. Términos técnicos: en inglés cuando sea lo habitual en ese idioma (stream, bean, pod, commit, pull request…). Nombres de personas de los ejemplos (Ana, Luis…) se pueden dejar.
8. Tono: documentación técnica clara y natural, frases cortas, como la escribiría un nativo (no literal palabra por palabra).
   - pt: portugués neutro (evita formas muy marcadas de un país; si dudas, sigue el estilo de A/i18n/pt.js).
9. Regla dura: cero referencias a empresas, proyectos o herramientas internas (no añadas nada que no esté en el original).

## Comprobación (obligatoria)
Desde A/: `node _herramientas/traduccion.js <idioma> <id1> <id2> …` con TODOS tus ids.
Debe terminar con "0 con errores". Si da ERROR (secciones, bloques de código, SVG, tablas, cajas o pestañas que no
coinciden, o restos en español), corrígelo y vuelve a comprobar. No toques ningún fichero que no sea tuyo.
Devuelve solo: idioma, ids hechos y cualquier incidencia (breve).
