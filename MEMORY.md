# MEMORY.md

## Estado actual
Etapa 10 completada. Etapa 11: SEO, Netlify y rediseño de administración. Etapa 12 completada: mejoras públicas de propietarios, guardados, mapa, compartir y Reveal. Todo el sitio (público y panel de administración) unificado en dirección editorial cálida: crema `#f1ece6`, espresso `#40251a` y terracota `#b5653a`, Inter + Fraunces, labels con `/`, botones pill y tarjetas hairline. La portada mantiene hero fotográfico a pantalla completa con paralaje y luz que sigue al puntero, buscador superpuesto, intro con métricas y marquee de fotos, fondo interactivo de puntos WebGL, propiedades en grilla asimétrica, zonas con vista previa, proceso oscuro con imágenes, testimonios, FAQ, contacto y CTA full-bleed. Se aplicaron efectos React Bits en botones y piezas interactivas (ClickSpark, StarBorder, Magnet, ShinyText, GlareHover, SpotlightCard, BorderGlow, CountUp). El wordmark del pie en la portada es un `DotWordmark` halftone interactivo inspirado en Dotmark (KOJA Studios): puntos que se apartan y giran con el puntero/toque y vuelven elásticamente a la forma del texto; en móvil se apila en dos líneas. El sitio está publicado en GitHub Pages: https://matt31101.github.io/Proyecto-Inmboliairia/ (rama `gh-pages`, script `scripts/publicar-pages.ps1`). El dominio sigue pendiente para canonical y sitemap.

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
- El panel autenticado comparte la identidad cálida global (crema/espresso/terracota) en navegación, listados, consultas y formularios. Conserva su estructura y lógica de datos.
- La Etapa 12 reutiliza `LeadForm`/consultas, almacena favoritos y filtros localmente sin PII, usa mapas por zona/ciudad y compartir con fallback. No agrega dependencias ni cambia el esquema.
- Tema global en `src/styles/global.css` (tokens cálidos, tipografía Inter/Fraunces, botones/chips/badges) y `src/styles/home.css` (portada). Header y footer son cálidos en todas las rutas; el header es fijo con tono adaptativo solo en `/` y glass crema en el resto. El buscador de portada conserva parámetros en `#buscador`; FAQ y `LeadForm` siguen en portada. No se agregaron dependencias; solo se sumó Inter a la hoja de Google Fonts ya usada.
- El fondo interactivo reutiliza `DotGrid` (React Bits, ya presente en el repo) en una capa fija detrás de las secciones transparentes y suma un glow radial que sigue al puntero (`HomeBackground`). El hero aplica paralaje y luz con variables CSS actualizadas por `pointermove`. En táctil o `prefers-reduced-motion` no se mueve nada; el pie tiene `z-index` propio para quedar sobre el fondo.
- Efectos React Bits aplicados sin dependencias nuevas: `ClickSpark` (nuevo, copiado del registro oficial) envuelve el contenido público en `Layout`; `BorderGlow` (nuevo, registro oficial) envuelve los filtros del catálogo; `StarBorder` en CTA de header, búsqueda, envío de formularios y ficha; `Magnet` + `ShinyText` en CTA de portada; `GlareHover` en imágenes de tarjetas y galería; `SpotlightCard` en tarjetas y paneles; `CountUp` en métricas de portada. El favicon pasó a espresso/crema.
- `DotWordmark` (`src/components/DotWordmark.jsx`) es un canvas 2D propio sin dependencias inspirado en el componente Dotmark de Framer: rasteriza el texto en un canvas máscara, muestrea cobertura en una grilla de puntos y anima cada punto con física de resorte alrededor del puntero (empuje radial + giro tangencial + arrastre por velocidad), con margen de sangrado para evitar recortes. En la portada reemplaza solo el wordmark del pie; el resto de las rutas conserva el wordmark de texto. Mobile usa dos líneas y puntos más chicos; táctil hace remolino al tocar; `prefers-reduced-motion` solo encoge los puntos bajo el puntero y al retirar el puntero los puntos vuelven exactamente a reposo.
- Las imágenes de propiedades pasan por `PropertyImage`: si la URL falta o falla, la interfaz pública, la tabla y el formulario del panel muestran `/images/hero.jpg`, según la regla del producto.
- OpenCode CLI v2.4.5 está instalado; los archivos `.opencode/` se reconocen. No existe `opencode.json` del proyecto y no se añadieron servidores.

## Errores a evitar
- No leer/copiar secretos de `.env.local`.
- No exponer propiedades no disponibles ni consultas privadas.
- No sobrescribir cambios del usuario ni datos guardados.
- No declarar pruebas que no se ejecutaron.

## Deuda técnica
El canonical y el sitemap dependen del dominio. Nombre/correo/WhatsApp siguen siendo datos de ejemplo y deben reemplazarse en el sitio publicado. Los metadatos se generan en el cliente; no hay prerender para bots sin JavaScript. Chunk principal: 526.72 kB (156.08 kB gzip); HomePage ~112.9 kB (39.4 kB gzip) por CountUp/motion. Correo automático aplazado y sujeto a autorización. El panel autenticado no se revisó visualmente con sesión real (solo login y CSS).

## Dudas
El dominio y los datos comerciales reales aún no se proporcionaron. El correo automático sigue siendo una mejora futura que requiere autorización.

## Verificación observada
`npm test`: 12 aprobados, 0 fallidos, 3 suites. `npm run lint`: 0 avisos. `npm run build`: 161 módulos, éxito; chunk principal 498.74 kB (145.37 kB gzip). El acceso se comprobó antes a 375 px y escritorio; no se probó autenticación real. El panel autenticado no pudo revisarse visualmente en navegador porque la sesión temporal abrió la ruta protegida y redirigió a `/admin/login`; no se usó una sesión ni datos reales. Tras el cambio visual, lint, 12 pruebas y build vuelven a pasar. `npm run supabase:check` confirmó conexión; `npm run db:check` encontró 9 propiedades y RLS ocultando estados no disponibles. `npm run security:check` pasó el escaneo local y bloqueó la URL de `.env.local`; las sondas RLS requieren un proyecto desechable aparte y no se ejecutaron.

Para Etapa 12: `npm run lint` y `npm run build` pasaron; `git diff --check` pasó con advertencias de conversión LF/CRLF. No se ejecutó `npm test` en esta etapa. Navegador: rutas públicas, guardados y búsquedas temporales comprobados y limpiados; vistas a 375 px sin desbordamiento horizontal en propietarios/contacto; consola sin errores ni avisos. No se envió ningún formulario ni se verificó una entrega real a Supabase. El mapa abre una búsqueda por zona/ciudad; faltan coordenadas para pines.

Para el fallback de imágenes: `npm run lint`, `npm test` (12 aprobados) y `npm run build` pasaron. La revisión visual confirmó las imágenes de portada, las nueve tarjetas del catálogo y la galería de una ficha. El build conserva un aviso de chunk principal por encima de 500 kB.

Para el rediseño de portada: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal (511.72 kB, 150.36 kB gzip); Lighthouse 100 en accesibilidad, buenas prácticas y SEO. Capturas revisadas a 320, 360, 390, 768, 1024, 1280 y 1440 px sin desbordamiento horizontal. Interacciones comprobadas en navegador headless: búsqueda con parámetros, filtros Venta/Alquiler, favoritos (sin persistir), FAQ, testimonios, zonas, enlace `#buscador`, menú móvil, ruta `/propiedades` con estética anterior y `prefers-reduced-motion`. Consola sin errores. No se envió el formulario de contacto ni se probó autenticación.

Para el fondo interactivo: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal (511.72 kB, 150.34 kB gzip). Navegador headless: el canvas WebGL se crea a 1440×900 y 390×844, el fondo queda fijo detrás de las secciones claras, el hero responde al puntero con traslación y glow, los clics disparan el shock de puntos, el pie tapa el fondo sin superposición y no hay desbordamiento horizontal a 390 px. Consola sin errores. `prefers-reduced-motion`: el glow del hero se oculta y el fondo queda estático.

Para la unificación temática y los efectos React Bits: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal (518.45 kB, 152.97 kB gzip; HomePage 112.87 kB / 39.44 kB gzip). Lighthouse 100 en accesibilidad, buenas prácticas y SEO en `/`, `/propiedades`, ficha y `/contacto`, con consola sin errores. Capturas revisadas a 1440, 390 y 360 px en portada, catálogo, ficha, contacto, propietarios, guardados, login y 404, sin desbordamiento horizontal. Interacciones comprobadas en headless: ClickSpark crea canvas de chispas al hacer clic; StarBorder presente en header, buscador, envío de formularios y ficha; BorderGlow reacciona al puntero en filtros (proximidad 98.7); filtros del catálogo devuelven 4 alquileres; validación del formulario muestra errores sin enviar; búsqueda conserva parámetros; menú móvil abre/cierra; CountUp termina en 9, 3 y 24 h. El panel autenticado no se revisó con sesión real; solo se comprobó `/admin/login` y el CSS del panel. Ajuste posterior: el wordmark del pie ahora muestra «PROYECTO INMOBILIARIA» completo en una línea, sin recorte, a 1440 y 390 px (también en páginas con contenedor de 1240 px).

Para el wordmark Dotmark en la portada: `npm run lint` sin avisos; `npm test` (12 aprobados); `npm run build` correcto con aviso de chunk principal. Navegador headless a 1440 y 390 px: canvas y wrapper se dimensionan al contenedor (1377×130 en escritorio, 350×121 en móvil, sin desbordamiento horizontal), el estado de reposo forma nítidamente «PROYECTO INMOBILIARIA» (una línea en escritorio, dos en móvil), el hover genera el remolino y al retirar el puntero vuelve a la forma original, el toque en móvil produce el remolino y regresa, y con `prefers-reduced-motion` los puntos solo se encogen bajo el puntero. Consola sin errores.



