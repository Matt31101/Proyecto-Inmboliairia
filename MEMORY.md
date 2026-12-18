# MEMORY.md

## Estado actual
Etapa 10 completada. Etapa 11: SEO, Netlify y rediseño de administración. Etapa 12 completada: mejoras públicas de propietarios, guardados, mapa, compartir y Reveal. Portada rediseñada con dirección editorial cálida (referencia Ovrino Architect): hero fotográfico a pantalla completa con paralaje y luz que sigue al puntero, buscador superpuesto, intro con métricas y marquee de fotos, fondo interactivo de puntos WebGL en las secciones claras, propiedades en grilla asimétrica, zonas con vista previa, proceso oscuro con imágenes, testimonios, FAQ, contacto y CTA full-bleed. El encabezado y el pie adaptan su estilo solo en `/`; el resto del sitio público y el panel conservan la estética oscura salvia/latón. El sitio está publicado en GitHub Pages: https://matt31101.github.io/Proyecto-Inmboliairia/ (rama `gh-pages`, script `scripts/publicar-pages.ps1`). El dominio sigue pendiente para canonical y sitemap.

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
- La portada usa una identidad propia scoped en `.site--home` y `src/styles/home.css` (crema `#f1ece6`, espresso `#40251a`, Inter + Fraunces, labels con `/`). El buscador conserva parámetros y se movió a un panel superpuesto (`#buscador`); se añadió FAQ y se mantuvo `LeadForm` en portada. No se agregaron dependencias; solo se sumó Inter a la hoja de Google Fonts ya usada.
- El fondo interactivo reutiliza `DotGrid` (React Bits, ya presente en el repo) en una capa fija detrás de las secciones transparentes y suma un glow radial que sigue al puntero (`HomeBackground`). El hero aplica paralaje y luz con variables CSS actualizadas por `pointermove`. En táctil o `prefers-reduced-motion` no se mueve nada; el pie tiene `z-index` propio para quedar sobre el fondo.
- Las imágenes de propiedades pasan por `PropertyImage`: si la URL falta o falla, la interfaz pública, la tabla y el formulario del panel muestran `/images/hero.jpg`, según la regla del producto.
- OpenCode CLI v2.4.5 está instalado; los archivos `.opencode/` se reconocen. No existe `opencode.json` del proyecto y no se añadieron servidores.

## Errores a evitar
- No leer/copiar secretos de `.env.local`.
- No exponer propiedades no disponibles ni consultas privadas.
- No sobrescribir cambios del usuario ni datos guardados.
- No declarar pruebas que no se ejecutaron.

## Deuda técnica
El canonical y el sitemap dependen del dominio. Nombre/correo/WhatsApp siguen siendo datos de ejemplo y deben reemplazarse en el sitio publicado. Los metadatos se generan en el cliente; no hay prerender para bots sin JavaScript. Chunk principal: 511.72 kB (150.36 kB gzip). Correo automático aplazado y sujeto a autorización. El resto de las páginas públicas (catálogo, ficha, contacto, propietarios, guardados) y el panel no comparten aún la nueva dirección visual de la portada; extenderla requiere decisión del usuario.

## Dudas
El dominio y los datos comerciales reales aún no se proporcionaron. El correo automático sigue siendo una mejora futura que requiere autorización.

## Verificación observada
`npm test`: 12 aprobados, 0 fallidos, 3 suites. `npm run lint`: 0 avisos. `npm run build`: 161 módulos, éxito; chunk principal 498.74 kB (145.37 kB gzip). El acceso se comprobó antes a 375 px y escritorio; no se probó autenticación real. El panel autenticado no pudo revisarse visualmente en navegador porque la sesión temporal abrió la ruta protegida y redirigió a `/admin/login`; no se usó una sesión ni datos reales. Tras el cambio visual, lint, 12 pruebas y build vuelven a pasar. `npm run supabase:check` confirmó conexión; `npm run db:check` encontró 9 propiedades y RLS ocultando estados no disponibles. `npm run security:check` pasó el escaneo local y bloqueó la URL de `.env.local`; las sondas RLS requieren un proyecto desechable aparte y no se ejecutaron.

Para Etapa 12: `npm run lint` y `npm run build` pasaron; `git diff --check` pasó con advertencias de conversión LF/CRLF. No se ejecutó `npm test` en esta etapa. Navegador: rutas públicas, guardados y búsquedas temporales comprobados y limpiados; vistas a 375 px sin desbordamiento horizontal en propietarios/contacto; consola sin errores ni avisos. No se envió ningún formulario ni se verificó una entrega real a Supabase. El mapa abre una búsqueda por zona/ciudad; faltan coordenadas para pines.

Para el fallback de imágenes: `npm run lint`, `npm test` (12 aprobados) y `npm run build` pasaron. La revisión visual confirmó las imágenes de portada, las nueve tarjetas del catálogo y la galería de una ficha. El build conserva un aviso de chunk principal por encima de 500 kB.

Para el rediseño de portada: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal (511.72 kB, 150.36 kB gzip); Lighthouse 100 en accesibilidad, buenas prácticas y SEO. Capturas revisadas a 320, 360, 390, 768, 1024, 1280 y 1440 px sin desbordamiento horizontal. Interacciones comprobadas en navegador headless: búsqueda con parámetros, filtros Venta/Alquiler, favoritos (sin persistir), FAQ, testimonios, zonas, enlace `#buscador`, menú móvil, ruta `/propiedades` con estética anterior y `prefers-reduced-motion`. Consola sin errores. No se envió el formulario de contacto ni se probó autenticación.

Para el fondo interactivo: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal (511.72 kB, 150.34 kB gzip). Navegador headless: el canvas WebGL se crea a 1440×900 y 390×844, el fondo queda fijo detrás de las secciones claras, el hero responde al puntero con traslación y glow, los clics disparan el shock de puntos, el pie tapa el fondo sin superposición y no hay desbordamiento horizontal a 390 px. Consola sin errores. `prefers-reduced-motion`: el glow del hero se oculta y el fondo queda estático.



