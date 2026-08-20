# web-pyme-2-portfolio

Aplicación web bilingüe tipo vitrina para mostrar productos artesanales, filtrar catálogo, ver detalle de producto y enviar consultas de contacto.

## Overview
web-pyme-2-portfolio es una aplicación frontend construida con React para presentar el catálogo de un pequeño negocio artesanal (“MS Hecho a Mano”). La app ofrece una experiencia de navegación tipo e-commerce sin proceso de compra: permite explorar productos, filtrarlos/buscarlos, abrir su detalle y enviar una consulta prellenada desde el formulario de contacto.

Desde la perspectiva de arquitectura, es una **Single Page Application (SPA)** con enrutamiento del lado del cliente y datos locales en memoria. Actualmente se clasifica mejor como **prototipo / MVP temprano**: los flujos de interfaz están implementados, pero los datos de productos y contacto no están conectados a un backend.

## Features
- Navegación SPA multipágina con React Router:
  - Inicio / listado de productos
  - Detalle de producto
  - Nosotros
  - Contacto
- Listado de productos con:
  - Búsqueda por texto
  - Filtro por categoría
  - Tarjetas responsivas
- Vista de detalle con acciones contextuales:
  - Botón “Consultar Producto” que navega a Contacto
  - Prellenado de asunto y mensaje con datos del producto
- Interfaz de formulario de contacto:
  - Campos de nombre, email, asunto y mensaje
  - Prellenado al llegar desde detalle de producto
  - Sección de datos de contacto y resumen del producto consultado
- Interfaz responsiva y estilizada con Tailwind CSS
- Iconografía con Lucide React

## Tech Stack
- **Lenguaje:** TypeScript
- **Framework / Librería:** React 18
- **Enrutamiento:** React Router DOM
- **Build tool / Dev server:** Vite 5
- **Estilos:** Tailwind CSS + PostCSS + Autoprefixer
- **Linting:** ESLint 9 + TypeScript ESLint + plugin de React Hooks
- **Iconos:** Lucide React

## Architecture
El proyecto sigue una arquitectura frontend liviana basada en componentes:

- `src/main.tsx` inicializa la aplicación React.
- `src/App.tsx` define el layout principal y el mapeo de rutas.
- `src/components/*` contiene componentes de página y compartidos:
  - `Navbar.tsx`: navegación global
  - `Products.tsx`: lógica de catálogo/búsqueda/filtro
  - `ProductDetail.tsx`: render de detalle y traspaso de contexto hacia consulta
  - `Contact.tsx`: manejo de formulario y prellenado por estado de ruta
  - `About.tsx`: contenido de marca/historia
- El estilo se maneja con clases utilitarias y directivas Tailwind en `src/index.css`.
- La configuración de build y herramientas se define en `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js` y archivos de TypeScript.

### Tipo y estado actual del proyecto
- **Tipo:** Aplicación web (SPA frontend para catálogo y flujo de consultas)
- **Estado:** Prototipo / MVP (sin persistencia backend, sin autenticación, sin checkout, catálogo mockeado)

## Installation
### Prerrequisitos
- Node.js 18+ (recomendado)
- npm 9+ (recomendado)

### Pasos
```bash
git clone <url-del-repo>
cd web-pyme-2-portfolio
npm install
```

## Usage
### Ejecutar en desarrollo
```bash
npm run dev
```
Luego abre la URL local que muestra Vite (normalmente `http://localhost:5173`).

### Compilar para producción
```bash
npm run build
```

### Previsualizar build de producción
```bash
npm run preview
```

### Ejecutar lint
```bash
npm run lint
```

## Project Structure
```text
web-pyme-2-portfolio/
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProductDetail.tsx
│   │   └── Products.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json
├── tsconfig.app.json
└── tsconfig.node.json
```

## Development
Flujo recomendado:
1. Instalar dependencias con `npm install`.
2. Iniciar servidor local con `npm run dev`.
3. Mantener controles de calidad con `npm run lint`.
4. Compilar antes de integrar cambios usando `npm run build`.

### Prácticas sugeridas de contribución
- Mantener componentes enfocados y reutilizables.
- Mover los datos hardcodeados de productos a módulos dedicados a medida que crece el catálogo.
- Añadir pruebas unitarias/integración (por ejemplo, Vitest + React Testing Library) antes de escalar funcionalidades.
- Incorporar servicios API y configuración por entornos para producción.

## Roadmap
Posibles mejoras:
- Externalizar datos de productos a JSON/API.
- Integrar backend para envío real de contactos.
- Añadir internacionalización (i18n) para cambio de idioma de UI.
- Implementar carrito y checkout.
- Mejorar validaciones y feedback de formulario (éxito/error).
- Añadir pruebas automatizadas y pipeline de CI.
- Mejorar accesibilidad (ARIA, navegación por teclado, estados de foco).
- Agregar metadata SEO y tarjetas de compartición social.

## License
Este proyecto es personal y privado, creado y desarrollado por **JootaCee**.

## Author
Proyecto personal y privado, creado y desarrollado por **JootaCee**.
