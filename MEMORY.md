# MEMORY.md

## Estado actual
Etapa 10 completada. Etapa 11: SEO, Netlify y rediseño de administración. Etapa 12 completada: mejoras públicas de propietarios, guardados, mapa, compartir y Reveal. El sitio está publicado en GitHub Pages: https://matt31101.github.io/Proyecto-Inmboliairia/ (rama `gh-pages`, script `scripts/publicar-pages.ps1`). El dominio sigue pendiente para canonical y sitemap.

## En curso
Fases 1 y 2 del agente completadas. Spec activa: `specs/etapa-12-experiencia-publica/`.

## Siguiente paso
Recibir el dominio para configurar canonical y sitemap. Reemplazar los datos comerciales de ejemplo (correo, WhatsApp, nombre) en el sitio ya publicado.

## Decisiones y porqué
- React + Vite, JavaScript, CSS propio y React Router; mantener la arquitectura simple ya adoptada.
- Supabase con RLS aplica permisos de datos; nunca exponer clave secreta en frontend.
- UYU y `es-UY` son el formato actual de precios. Las reglas completas están en `docs/producto.md`.
- `docs/DECISIONES.md` conserva el registro histórico técnico.
- Netlify sigue como alternativa con `netlify.toml` (build SPA). La publicación activa es GitHub Pages sobre `gh-pages`, con base `/Proyecto-Inmboliairia/`, `404.html` para rutas SPA y `publicUrl()` para las imágenes locales. El token de Git no tiene permiso `workflow`, por eso se publica por rama y no con Actions.
- El panel autenticado ahora comparte fondos oscuros, texto claro y acentos salvia/latón en navegación, listados, consultas y formularios. Conserva su estructura y lógica de datos.
- La Etapa 12 reutiliza `LeadForm`/consultas, almacena favoritos y filtros localmente sin PII, usa mapas por zona/ciudad y compartir con fallback. No agrega dependencias ni cambia el esquema.
- Las imágenes de propiedades pasan por `PropertyImage`: si la URL falta o falla, la interfaz pública, la tabla y el formulario del panel muestran `/images/hero.jpg`, según la regla del producto.
- OpenCode CLI v2.4.5 está instalado; los archivos `.opencode/` se reconocen. No existe `opencode.json` del proyecto y no se añadieron servidores.

## Errores a evitar
- No leer/copiar secretos de `.env.local`.
- No exponer propiedades no disponibles ni consultas privadas.
- No sobrescribir cambios del usuario ni datos guardados.
- No declarar pruebas que no se ejecutaron.

## Deuda técnica
El canonical y el sitemap dependen del dominio. Nombre/correo/WhatsApp siguen siendo datos de ejemplo y deben reemplazarse en el sitio publicado. Los metadatos se generan en el cliente; no hay prerender para bots sin JavaScript. Chunk principal: 498.74 kB (145.36 kB gzip). Correo automático aplazado y sujeto a autorización.

## Dudas
El dominio y los datos comerciales reales aún no se proporcionaron. El correo automático sigue siendo una mejora futura que requiere autorización.

## Verificación observada
`npm test`: 12 aprobados, 0 fallidos, 3 suites. `npm run lint`: 0 avisos. `npm run build`: 161 módulos, éxito; chunk principal 498.74 kB (145.37 kB gzip). El acceso se comprobó antes a 375 px y escritorio; no se probó autenticación real. El panel autenticado no pudo revisarse visualmente en navegador porque la sesión temporal abrió la ruta protegida y redirigió a `/admin/login`; no se usó una sesión ni datos reales. Tras el cambio visual, lint, 12 pruebas y build vuelven a pasar. `npm run supabase:check` confirmó conexión; `npm run db:check` encontró 9 propiedades y RLS ocultando estados no disponibles. `npm run security:check` pasó el escaneo local y bloqueó la URL de `.env.local`; las sondas RLS requieren un proyecto desechable aparte y no se ejecutaron.

Para Etapa 12: `npm run lint` y `npm run build` pasaron; `git diff --check` pasó con advertencias de conversión LF/CRLF. No se ejecutó `npm test` en esta etapa. Navegador: rutas públicas, guardados y búsquedas temporales comprobados y limpiados; vistas a 375 px sin desbordamiento horizontal en propietarios/contacto; consola sin errores ni avisos. No se envió ningún formulario ni se verificó una entrega real a Supabase. El mapa abre una búsqueda por zona/ciudad; faltan coordenadas para pines.

Para el fallback de imágenes: `npm run lint`, `npm test` (12 aprobados) y `npm run build` pasaron. La revisión visual confirmó las imágenes de portada, las nueve tarjetas del catálogo y la galería de una ficha. El build conserva un aviso de chunk principal por encima de 500 kB.



