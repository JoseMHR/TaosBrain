# 🧠 TaosBrain — Centralita del Conocimiento IT

> **Portal educativo multilingüe para desarrolladores y perfiles técnicos: lo esencial de cada tema, explicado de forma directa, con ejemplos visuales, errores típicos y referencias para profundizar.**

<div align="center">

[![Web Oficial](https://img.shields.io/badge/Web_Oficial-josemhr.github.io%2FTaosBrain-38bdf8?style=for-the-badge&logo=google-chrome&logoColor=white)](https://josemhr.github.io/TaosBrain/)
![Áreas](https://img.shields.io/badge/Áreas_Temáticas-12-6366f1?style=for-the-badge)
![Temas](https://img.shields.io/badge/Temas_Publicados-158-22c55e?style=for-the-badge)
![Idiomas](https://img.shields.io/badge/Idiomas-6_(ES_·_EN_·_FR_·_IT_·_DE_·_PT)-f59e0b?style=for-the-badge)

</div>

---

## ✨ Características Principales

- **158 temas completos en 6 idiomas**: Todo el contenido e interfaz están traducidos y validados en **Español, Inglés, Francés, Italiano, Alemán y Portugués**.
- **Formato práctico y directo**: Cada tema incluye explicación clara (*Qué es*), diagrama o esquema visual (*Visual*), código o casos reales (*En la práctica*), fallos comunes (*Errores típicos*) y enlaces oficiales (*Referencias*).
- **Tres formatos de aprendizaje**: Fichas de concepto (`ficha`), guías paso a paso (`guia`) y chuletas rápidas (`chuleta`).
- **Buscador instantáneo & progreso local**: Búsqueda en tiempo real por título, resumen o área, selector de tema claro/oscuro y marcado local de temas aprendidos sin necesidad de cuentas ni backend.
- **Cero dependencias (Pure Static Web)**: Construido en HTML, CSS y JavaScript puro. Funciona directamente en **GitHub Pages** y en local abriendo `index.html` con `file://`.

---

## 📚 Catálogo de Áreas (12 Áreas · 158 Temas)

| Área | Temas | Enfoque Principal |
| :--- | :---: | :--- |
| **Java y Spring** | 31 | Java moderno (8–21), Spring Boot, Web/REST, Data, Security, Cloud, Testing y build |
| **Inteligencia Artificial** | 22 | LLMs, agentes, RAG, context engineering, asistentes IDE y desarrollo con IA |
| **Arquitectura y APIs** | 16 | REST, OpenAPI, API Gateway, microservicios, Arquitectura Hexagonal, DDD y Kafka |
| **DevOps y entrega** | 13 | Git, conventional commits, CI/CD, GitHub Actions, GitLab CI, observabilidad y APM |
| **Calidad y testing** | 11 | Clean Code, ArchUnit, análisis estático, cobertura, contract testing, WireMock y Testcontainers |
| **Bases de datos** | 10 | SQL, modelado relacional, ORM, migraciones, índices, transacciones y cachés NoSQL |
| **Cloud y contenedores** | 10 | Conceptos cloud, AWS (IAM, Parameter Store, CloudWatch), Docker y Kubernetes |
| **Frontend** | 10 | Web fundamentals, TypeScript y ecosistema Angular (componentes, signals, routing, formularios) |
| **Herramientas** | 10 | Terminal, cURL, VS Code, Bruno/Postman, Jira/Confluence y utilidades diarias |
| **Seguridad** | 9 | Autenticación/autorización, OAuth2/JWT, TLS/mTLS, validación de entradas y secretos |
| **Python** | 8 | Fundamentos, entornos virtuales, tipado, testing y automatización |
| **Negocio y metodología** | 8 | Agile, Scrum, DoR/DoD, métricas DORA y visión de producto |

---

## 🗂️ Estructura del Repositorio

```text
TaosBrain/
├── index.html              # Portada principal y vista por áreas (?area=<id>)
├── catalogo.js             # Definición de áreas, secciones e idiomas soportados
├── catalogo/               # Definición de temas por área + _publicados.js generado
├── temas/                  # 158 carpetas temáticas (index.html + en/fr/it/de/pt.html)
├── i18n/                   # Diccionarios completos de interfaz y catálogo en 6 idiomas
├── _comun/                 # Motor compartido de renderizado, navegación y estilos (tema.js, tema.css)
├── _herramientas/          # Validador automático (revisar.js) y comprobador de traducciones
└── _plantilla/             # Plantilla base y guía de redacción para nuevos temas
```

---

## 🛠️ Validación Automática

El proyecto incluye un script en Node.js (sin dependencias externas) para regenerar el índice de publicados y validar integridad de catálogo, traducciones y enlaces relativos:

```bash
node _herramientas/revisar.js
```

---

## 🌐 Web Oficial
👉 **[https://josemhr.github.io/TaosBrain/](https://josemhr.github.io/TaosBrain/)**

---

*Creado y mantenido por [José Manuel Heredia (Taos)](https://github.com/JoseMHR).*
