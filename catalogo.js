/* =====================================================================
   TaosBrain — mapa del conocimiento.
   Aquí solo se definen las ÁREAS y sus SECCIONES (el esqueleto).
   Los temas de cada área viven en catalogo/<area>.js (un fichero por área,
   opaco a las demás). Este fichero los carga en orden.

   Añadir un tema  = carpeta temas/<id>/index.html + una entrada en catalogo/<area>.js
   Añadir sección  = una línea en `secciones` del área (aquí)
   Añadir un área  = un bloque en `areas` (aquí) + catalogo/<area>.js
   ===================================================================== */
window.TAOS = {
  nombre: 'TaosBrain',
  lema: 'La centralita del conocimiento para desarrolladores',
  areas: [
    {
      id: 'ia', nombre: 'Inteligencia Artificial', corto: 'IA', sigla: 'IA', color: '#5b9dff',
      resumen: 'LLMs, agentes, modelos, ingeniería de contexto y desarrollo con IA.',
      secciones: [
        { id: 'fundamentos', nombre: 'Fundamentos' },
        { id: 'modelos', nombre: 'Modelos' },
        { id: 'agentes', nombre: 'Agentes y herramientas' },
        { id: 'ingenieria', nombre: 'Ingeniería de agentes' },
        { id: 'desarrollo', nombre: 'Desarrollar con IA' },
        { id: 'seguridad', nombre: 'Seguridad en IA' }
      ]
    },
    {
      id: 'java', nombre: 'Java y Spring', corto: 'Java', sigla: 'JV', color: '#f89820',
      resumen: 'Java y sus versiones, el ecosistema Spring, testing y herramientas de build.',
      secciones: [
        { id: 'basico', nombre: 'Lo básico' },
        { id: 'moderno', nombre: 'Java moderno y versiones' },
        { id: 'boot', nombre: 'Spring Core y Boot' },
        { id: 'web', nombre: 'Spring Web y REST' },
        { id: 'integracion', nombre: 'Integración y concurrencia' },
        { id: 'data', nombre: 'Spring Data' },
        { id: 'security', nombre: 'Spring Security' },
        { id: 'cloud', nombre: 'Spring Cloud' },
        { id: 'testing', nombre: 'Testing' },
        { id: 'herramientas', nombre: 'Librerías y build' }
      ]
    },
    {
      id: 'arquitectura', nombre: 'Arquitectura y APIs', corto: 'Arquitectura', sigla: 'AR', color: '#a78bfa',
      resumen: 'Diseño de APIs, microservicios, arquitectura hexagonal, DDD y mensajería.',
      secciones: [
        { id: 'apis', nombre: 'APIs' },
        { id: 'microservicios', nombre: 'Microservicios' },
        { id: 'diseno', nombre: 'Hexagonal y DDD' },
        { id: 'practicas', nombre: 'Prácticas de diseño' },
        { id: 'contenido', nombre: 'Contenido e idiomas' },
        { id: 'mensajeria', nombre: 'Mensajería' }
      ]
    },
    {
      id: 'datos', nombre: 'Bases de datos', corto: 'Datos', sigla: 'BD', color: '#2dd4bf',
      resumen: 'Relacionales y NoSQL, SQL, motores, ORM, migraciones y caché.',
      secciones: [
        { id: 'fundamentos', nombre: 'Fundamentos' },
        { id: 'sql', nombre: 'SQL' },
        { id: 'motores', nombre: 'Motores relacionales' },
        { id: 'orm', nombre: 'ORM y migraciones' },
        { id: 'nosql', nombre: 'NoSQL y caché' }
      ]
    },
    {
      id: 'seguridad', nombre: 'Seguridad', corto: 'Seguridad', sigla: 'SG', color: '#ef6461',
      resumen: 'Autenticación y autorización, tokens, certificados, secretos y vulnerabilidades.',
      secciones: [
        { id: 'identidad', nombre: 'Autenticación y autorización' },
        { id: 'comunicacion', nombre: 'Certificados y secretos' },
        { id: 'aplicaciones', nombre: 'Aplicaciones seguras' }
      ]
    },
    {
      id: 'cloud', nombre: 'Cloud y contenedores', corto: 'Cloud', sigla: 'CL', color: '#ff9f43',
      resumen: 'Conceptos de nube, AWS, contenedores, Kubernetes y OpenShift.',
      secciones: [
        { id: 'conceptos', nombre: 'Conceptos de nube' },
        { id: 'aws', nombre: 'AWS' },
        { id: 'contenedores', nombre: 'Contenedores' },
        { id: 'orquestacion', nombre: 'Kubernetes y OpenShift' }
      ]
    },
    {
      id: 'devops', nombre: 'DevOps y entrega', corto: 'DevOps', sigla: 'DO', color: '#18c2c9',
      resumen: 'Git, versionado, pull requests, CI/CD, entornos y observabilidad.',
      secciones: [
        { id: 'git', nombre: 'Git' },
        { id: 'versionado', nombre: 'Versionado y releases' },
        { id: 'cicd', nombre: 'CI/CD y artefactos' },
        { id: 'entornos', nombre: 'Entornos' },
        { id: 'observabilidad', nombre: 'Observabilidad' },
        { id: 'terminal', nombre: 'Terminal' }
      ]
    },
    {
      id: 'calidad', nombre: 'Calidad y testing', corto: 'Calidad', sigla: 'CQ', color: '#f5b342',
      resumen: 'Código limpio, patrones, análisis estático, cobertura, TDD y mocks de APIs.',
      secciones: [
        { id: 'codigo', nombre: 'Código limpio' },
        { id: 'diseno', nombre: 'Diseño y patrones' },
        { id: 'estatico', nombre: 'Análisis estático y cobertura' },
        { id: 'testing', nombre: 'Estrategia de testing' },
        { id: 'mocks', nombre: 'Mocks y contratos' }
      ]
    },
    {
      id: 'frontend', nombre: 'Frontend', corto: 'Frontend', sigla: 'FE', color: '#ff4f6d',
      resumen: 'HTML, CSS, JavaScript, TypeScript y Angular.',
      secciones: [
        { id: 'web', nombre: 'Web básica' },
        { id: 'typescript', nombre: 'TypeScript' },
        { id: 'angular', nombre: 'Angular' },
        { id: 'css', nombre: 'CSS moderno' }
      ]
    },
    {
      id: 'python', nombre: 'Python', corto: 'Python', sigla: 'PY', color: '#ffd43b',
      resumen: 'El lenguaje, sus entornos, scripts y las librerías que más se usan.',
      secciones: [
        { id: 'basico', nombre: 'Lo básico' },
        { id: 'entornos', nombre: 'Entornos y paquetes' },
        { id: 'scripts', nombre: 'Scripts y automatización' },
        { id: 'librerias', nombre: 'Librerías clave' },
        { id: 'apis', nombre: 'APIs' },
        { id: 'testing', nombre: 'Testing' }
      ]
    },
    {
      id: 'herramientas', nombre: 'Herramientas', corto: 'Herramientas', sigla: 'HE', color: '#94a3b8',
      resumen: 'Atlassian (Jira, Confluence), IDEs, clientes HTTP y documentación como código.',
      secciones: [
        { id: 'atlassian', nombre: 'Atlassian' },
        { id: 'ide', nombre: 'IDEs' },
        { id: 'http', nombre: 'Probar APIs' },
        { id: 'docs', nombre: 'Documentación' }
      ]
    },
    {
      id: 'negocio', nombre: 'Negocio y metodología', corto: 'Negocio', sigla: 'NG', color: '#3ecf8e',
      resumen: 'Agilidad, requisitos, estimación, releases y métricas de entrega.',
      secciones: [
        { id: 'agil', nombre: 'Agilidad' },
        { id: 'requisitos', nombre: 'Requisitos' },
        { id: 'estimacion', nombre: 'Planificación y estimación' },
        { id: 'metricas', nombre: 'Métricas' }
      ]
    }
  ],
  temas: [],

  /* Cada catalogo/<area>.js llama a registrar('<area>', [ ...temas ]).
     Campos de un tema:
       id          carpeta en temas/ (kebab-case, único en todo TaosBrain)
       titulo      título corto (sale en el panel lateral)
       resumen     1 frase: qué aprendes
       seccion     id de la sección dentro del área
       tipo        ficha (corta: qué es · visual · referencias) | guia (a fondo) | chuleta (resumen de lo básico)
       nivel       básico | intermedio | avanzado
       minutos     lectura aproximada
       etiquetas   palabras para el buscador
       creado, verificado   AAAA-MM-DD
       caducaDias  opcional (365 por defecto): pasado ese plazo sale "Revisar"
       pendiente   true = planificado, aún sin escribir (sale como "pronto") */
  registrar: function (area, lista) {
    lista.forEach(function (t) { t.area = area; window.TAOS.temas.push(t); });
  },

  /* ---------- Idiomas ----------
     es = base (textos del catálogo y de los temas). Cada idioma: i18n/<codigo>.js
     con TAOS.traduccion('<codigo>', { ui, areas, secciones, temas }).
     Contenido traducido de un tema: temas/<id>/<codigo>.html (si no existe, se ofrece
     la traducción automática del navegador o se muestra en español). */
  IDIOMAS: [
    { id: 'es', nombre: 'Español' }, { id: 'en', nombre: 'English' }, { id: 'fr', nombre: 'Français' },
    { id: 'it', nombre: 'Italiano' }, { id: 'de', nombre: 'Deutsch' }, { id: 'pt', nombre: 'Português' }
  ],
  i18n: {},
  traduccion: function (idioma, datos) { window.TAOS.i18n[idioma] = datos; }
};

/* Idioma activo: el elegido por el usuario (localStorage) > el del navegador > español */
window.TAOS.idioma = (function () {
  var validos = window.TAOS.IDIOMAS.map(function (i) { return i.id; });
  try {
    var g = JSON.parse(localStorage.getItem('aprendizaje.idioma'));
    if (validos.indexOf(g) >= 0) return g;
  } catch (e) { /* sin almacenamiento */ }
  var lista = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'es'];
  for (var i = 0; i < lista.length; i++) {
    var c = String(lista[i] || '').toLowerCase().split('-')[0];
    if (validos.indexOf(c) >= 0) return c;
  }
  return 'es';
})();

/* Compatibilidad con temas antiguos que leían window.CATALOGO */
window.CATALOGO = window.TAOS;

(function () {
  var actual = document.currentScript && document.currentScript.src;
  var base = actual ? actual.replace(/catalogo\.js(\?.*)?$/, '') : '';
  window.TAOS.areas.forEach(function (a) {
    document.write('<script src="' + base + 'catalogo/' + a.id + '.js"><\/script>');
  });
  document.write('<script src="' + base + 'catalogo/_publicados.js"><\/script>');
  document.write('<script src="' + base + 'i18n/es.js"><\/script>');
  if (window.TAOS.idioma !== 'es') document.write('<script src="' + base + 'i18n/' + window.TAOS.idioma + '.js"><\/script>');
})();
