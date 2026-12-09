# Spec: optimización, SEO y acceso de la Etapa 11

## Objetivo
Conservar los arreglos de recursos existentes, completar metadatos por ruta, preparar el alojamiento SPA en Netlify y alinear el acceso y el panel autenticado con el sitio público.

## Usuarios
Visitantes del sitio público y administradores que usan la interfaz.

## Requisitos y criterios comprobables
- **REQ-01:** La hoja de Google Fonts debe usar una URL válida de CSS2 para Fraunces e Inter Tight.
  - Hecho cuando: `index.html` contiene el separador `css2?family=` y el build de producción termina correctamente.
- **REQ-02:** La apariencia debe conservar alternativas locales si el recurso externo no carga.
  - Hecho cuando: permanecen las familias de respaldo existentes en `src/styles/global.css`.

- **REQ-03:** Los componentes animados no mutan referencias durante render ni producen avisos del linter.
  - Hecho cuando: `npm run lint` termina sin avisos y las opciones de animación se aplican tras cada commit.
- **REQ-04:** Las rutas públicas actualizan título, descripción y metadatos Open Graph en el navegador; las rutas privadas y la página 404 indican `noindex`.
  - Hecho cuando: portada, catálogo, contacto y ficha usan títulos/descripciones propios; las fichas usan su título y descripción de datos; `/admin/login`, el panel y 404 no solicitan indexación. No se configura canonical hasta conocer el dominio.
- **REQ-05:** El repositorio contiene configuración de Netlify compatible con la SPA actual.
  - Hecho cuando: Netlify ejecuta `npm run build`, publica `dist`, resuelve rutas de React Router y añade cabeceras de seguridad y caché para recursos con hash; `npm run build` sigue funcionando localmente.
- **REQ-06:** La pantalla de acceso y sus estados previos de autenticación comparten la identidad editorial oscura del sitio público.
  - Hecho cuando: formulario y estados de carga, error, Supabase desactivado y cuenta sin rol usan la paleta y tipografías existentes, mantienen foco visible y caben a 375 px y en escritorio.
- **REQ-07:** El panel autenticado de propiedades, consultas y formularios usa la misma identidad editorial oscura.
  - Hecho cuando: navegación, contenido, tablas, filtros, campos, avisos y estados usan fondos oscuros, texto legible, salvia/latón y foco visible; vistas de propiedades, consultas y edición no presentan desbordamiento a 375 px. Se conservan datos, permisos y comportamiento.
## Diseño
La identidad del sitio y del panel es oscura y editorial; el acceso conserva su composición con imagen en escritorio y adapta el formulario a móvil. El espacio autenticado conserva su estructura de navegación y usa los mismos fondos, tipografía y acentos. Los metadatos describen cada ruta; canonical y sitemap quedan ligados al dominio todavía no elegido.

## Casos límite
- Si Google Fonts no está disponible, la página usa las fuentes de respaldo ya declaradas.
- Si una propiedad no se encuentra o no está disponible, su URL no debe indexarse.
- Si el dominio falta, la aplicación no inventa una URL canonical.

## Fuera de alcance
- Compra, configuración DNS y asociación de un dominio.
- Publicación real en una cuenta externa de Netlify.
- Renderizado en servidor/prerender de metadatos para bots sin JavaScript.
- Cambios de dependencias y optimización/reemplazo de fotografías.

## Dudas
El dominio y las URLs canonical/sitemap quedan pendientes hasta conocer el dominio. Los datos de marca y contacto de ejemplo deben ser reemplazados por los reales antes de publicar.
