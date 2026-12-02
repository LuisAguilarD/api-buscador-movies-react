# AGENTS.md — app-buscador-movies

## Reglas del agente
- Haz SOLO lo que se pide. No agregues funcionalidades, refactors ni mejoras no solicitadas.
- Modifica únicamente los archivos necesarios para la tarea. No toques otros.
- NO instales ni elimines dependencias sin pedir permiso primero.
- No leas archivos innecesarios. Lee solo lo que la tarea requiere.
- No modifiques `.env`, `package.json`, `vite.config.js` ni `pnpm-lock.yaml` salvo que se pida.
- Respuestas cortas, sin explicaciones largas. Si algo no está claro, pregunta antes de actuar.
- Al terminar cada tarea, da un **resumen de máximo 5 líneas** de lo que hiciste (archivos creados/modificados y cambios clave).

## Stack y restricciones
- React + Vite + **JavaScript** (archivos `.jsx` / `.js`). **NO TypeScript.**
- **CSS normal** con variables CSS. **NO Tailwind, NO librerías de UI.**
- Peticiones con `fetch` nativo (no axios).
- Gestor de paquetes: **pnpm**.
- Componentes funcionales con hooks. Nombres de componentes en PascalCase.
- Router (fase posterior): `react-router-dom`, solo cuando se pida.

## Estructura
- `src/api/` → funciones que llaman a TMDB (populares, búsqueda, detalle). Sin JSX.
- `src/components/` → componentes reutilizables (ej. `MovieCard`, `SearchBar`, `MovieGrid`), cada uno con su `.css`.
- `src/pages/` → vistas completas (`Home`, luego `MovieDetail`).
- `src/hooks/` → hooks personalizados (ej. `useMovies`, `useDebounce`).
- `src/styles/` → `variables.css` (colores, fuentes, espaciados) y estilos globales.
- `references/` → capturas del diseño (solo referencia visual, no código).

## Variables de entorno y TMDB
- Leer con `import.meta.env.VITE_API_KEY_API` y `import.meta.env.VITE_URL_BASE_API`.
- `VITE_URL_BASE_API` ya termina en `/`: concatenar sin `/` inicial (ej. `${BASE}movie/popular`).
- Toda petición incluye `api_key=<VITE_API_KEY_API>` y `language=es-MX`.
- Endpoints: `movie/popular`, `search/movie?query=...`, `movie/{id}`.
- Imágenes: `https://image.tmdb.org/t/p/w500{poster_path}`. Si `poster_path` es null, mostrar un placeholder.
- Año: primeros 4 caracteres de `release_date`.
- Búsqueda mientras se escribe: usar debounce (~400 ms); si el input está vacío, mostrar populares.
- Nunca escribir la API key en el código ni en logs.

## Diseño (references/)
- Solo abre la imagen de `references/` relevante cuando la tarea sea de estilos/UI (`home.png` para inicio, `detalle.png` para detalle). En tareas de lógica, no la abras.
- Colores, fuentes y espaciados se definen **una sola vez** en `src/styles/variables.css`.
- Los componentes usan siempre esas variables (`var(--color-...)`). No escribir colores ni fuentes en duro.
