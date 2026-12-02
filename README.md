<div align="center">

# Cristian Ayala · Portfolio

**Desarrollador Full Stack · Estudiante de DAM**
Web, móvil y escritorio. Construyo cosas que funcionan y se ven bien.

[![Ver web](https://img.shields.io/badge/Ver_web-en_vivo-3aa0ff?style=for-the-badge&logo=githubpages&logoColor=white)](https://cristiann05.github.io/cristian-ayala-portfolio/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-cristian05-0a66c2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cristian05/)

![HTML5](https://img.shields.io/badge/HTML5-e34f26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572b6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?logo=javascript&logoColor=black)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-2ea043)

</div>

---

## Qué es

Mi portfolio personal: una web estática, rápida y sin frameworks, hecha a mano con HTML, CSS y JavaScript vanilla. Presenta mi perfil, mis habilidades, mis proyectos y mi trayectoria, orientados a desarrollo multiplataforma (DAM).

## Características

- **Bilingüe ES / EN** con cambio instantáneo, sin recargar la página.
- **Tema oscuro y claro**, oscuro por defecto, y se recuerda tu elección.
- **Fondo de partículas** dibujado en `canvas`.
- **Animaciones al hacer scroll**, contadores y texto que se escribe solo en el hero.
- **Habilidades filtrables** por categoría y **proyectos filtrables**.
- **Tarjetas con efecto 3D** y **ventana de detalle** para cada proyecto.
- **Trayectoria en acordeón** con experiencia, formación y certificaciones.
- **Formulario de contacto** y botón para copiar el email.
- **Responsive**: probado en escritorio y móvil, sin desbordes horizontales.
- **Accesible**: navegación por teclado y respeta `prefers-reduced-motion`.
- **Rápido**: fuentes incrustadas en el CSS, iconos SVG en línea y cero peticiones externas.

## Estructura

```
cristian-ayala-portfolio/
├── index.html          # Página completa
├── css/styles.css      # Estilos, temas y fuentes incrustadas
├── js/
│   ├── main.js         # Interacción, animaciones y lógica de UI
│   └── i18n.js         # Textos ES / EN
├── assets/
│   ├── img/            # Foto optimizada (webp)
│   └── favicon.svg
└── site.webmanifest
```

## Ejecutarlo en local

No necesita instalar nada.

```bash
git clone https://github.com/cristiann05/cristian-ayala-portfolio.git
cd cristian-ayala-portfolio

# Opción 1: abrir index.html directamente en el navegador
# Opción 2: servidor local
python -m http.server 8000
# y abre http://localhost:8000
```

## Publicarlo en GitHub Pages

1. Sube el contenido del repo a la rama `main`.
2. Ve a **Settings → Pages**.
3. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. En un par de minutos la web estará en línea.

## Cómo editar el contenido

- **Textos**: están en `js/i18n.js`, cada clave con su versión en español e inglés.
- **Colores**: son variables CSS al principio de `css/styles.css`, una para el tema oscuro y otra para el claro.
- **Proyectos y secciones**: se editan directamente en `index.html`.

## Proyectos destacados

| Proyecto | Qué es | Tecnologías |
|---|---|---|
| **Nokal** | App de seguimiento de nutrición. Proyecto personal. | Angular · Firebase · Flutter |
| **NekoMori** | App Android para cuidar a un gato, con historia por capítulos. Proyecto de fin de curso en equipo. | Kotlin · Android |
| **Wander** | Aplicación web full stack. | Frontend · Backend · JWT |

## Contacto

- Email: usa el formulario de la web
- LinkedIn: [linkedin.com/in/cristian05](https://www.linkedin.com/in/cristian05/)
- GitHub: [@cristiann05](https://github.com/cristiann05)

---

<div align="center">

Hecho a mano por **Cristian Ayala** · Murcia, España

</div>
