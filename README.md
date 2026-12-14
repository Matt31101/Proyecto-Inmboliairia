# Proyecto Inmobiliaria

![Portada de Proyecto Inmobiliaria](docs/screenshots/home.jpg)

Plataforma web para publicar, buscar y administrar propiedades en venta y
alquiler. Incluye un sitio público (catálogo, fichas y contacto) y un panel
privado para gestionar publicaciones, fotografías y consultas de interesados.

**Demo online:** https://matt31101.github.io/Proyecto-Inmboliairia/

**Estado:** demo publicada en GitHub Pages con Supabase conectado. El catálogo,
las fichas, los filtros, los guardados y el panel de administración funcionan.
Los datos de marca y contacto son de ejemplo; antes de publicar hay que
reemplazarlos y definir el dominio definitivo.

## Qué mirar

- **Home:** hero editorial, buscador rápido, propiedades destacadas y zonas.
- **Catálogo:** búsqueda por texto, filtros por operación, tipo, dormitorios y
  precio, orden y guardado de búsquedas.
- **Ficha:** galería, características, mapa, compartir, favoritos y consulta.
- **Panel:** login, CRUD de propiedades, imágenes y consultas de interesados.
- **SEO:** metadata por ruta, `robots.txt` y `sitemap.xml` para la demo.
- **Calidad:** Lighthouse 93 accesibilidad / 100 buenas prácticas / 100 SEO.

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz de usuario |
| Vite 8 | Entorno de desarrollo y build |
| JavaScript | Lenguaje del proyecto (sin TypeScript) |
| CSS puro | Diseño, sin frameworks de estilos |
| React Router | Navegación entre páginas |
| Supabase | Base de datos, autenticación y almacenamiento (desde la Etapa 6) |
| Git | Control de versiones |

## Requisitos

- Node.js 20.19 o superior (recomendado 22+).
- npm 10 o superior.
- Git.

## Puesta en marcha

```powershell
# 1. Entrar en la carpeta del proyecto
cd "C:\Users\Usuario\Proyectos\Proyecto Inmobiliaria"

# 2. Instalar dependencias (solo la primera vez o tras cambiar package.json)
npm install

# 3. Arrancar el servidor de desarrollo
npm run dev
```

Abre `http://localhost:5173` en el navegador. Los cambios se recargan solos
(HMR). Para detener el servidor: `Ctrl + C` en la terminal.

## Personalización rápida

Antes de publicar, edita `src/lib/siteConfig.js`:

| Campo | Qué debes poner |
|---|---|
| `name` | Nombre real de la inmobiliaria |
| `email` | Correo de contacto real |
| `city` | Ciudad donde opera |
| `currency` | Moneda de los precios (`UYU` por defecto) |
| `locale` | Formato regional (`es-UY` por defecto) |
| `whatsappNumber` | Número con prefijo de país y solo dígitos (ej. `59891234567`) |

La demo usa `59899123456` como número de ejemplo. Reemplazalo por el real
antes de publicar; si lo dejás vacío, los botones de WhatsApp abren la
aplicación con el mensaje escrito y permiten elegir el destinatario.

Los precios de ejemplo están en **pesos uruguayos (UYU)** y se formatean
automáticamente con el formato local (`UYU 19.500.000`).

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la versión de producción |
| `npm run lint` | Revisa el código con Oxlint |
| `npm test` | Ejecuta las pruebas automatizadas con `node --test` |
| `npm run supabase:check` | Verifica la URL y la clave pública de Supabase |
| `npm run db:check` | Comprueba tablas, datos y RLS de la base de datos |
| `npm run security:check` | Busca claves secretas en `src/`; las pruebas RLS remotas requieren una base de prueba desechable |

## Publicación y SEO

El proveedor preparado es Netlify. [`netlify.toml`](netlify.toml) define `npm run build`, la publicación de `dist`, el fallback de rutas SPA y cabeceras de seguridad y caché. La app actualiza título, descripción y Open Graph por ruta; acceso administrador, panel y 404 se marcan `noindex`. La demo incluye `public/robots.txt` y `public/sitemap.xml` apuntando a GitHub Pages; al conectar un dominio propio hay que actualizar esas URLs y el canonical. La configuración es client-side y no prerenderiza metadata para bots que no ejecutan JavaScript.

Antes de publicar, sustituye el nombre, correo y datos de contacto de ejemplo en `src/lib/siteConfig.js` y configura en Netlify las variables públicas de Supabase indicadas en `docs/SUPABASE.md`. No cargues claves `service_role` o `sb_secret` en el frontend.

### GitHub Pages

Sitio publicado: <https://matt31101.github.io/Proyecto-Inmboliairia/>. La rama `gh-pages` contiene la carpeta `dist` compilada con base `/Proyecto-Inmboliairia/` y un `404.html` que permite abrir rutas como `/propiedades/...`. Para actualizarlo después de un cambio:

```powershell
.\scripts\publicar-pages.ps1
```

El script compila con las variables de `.env.local` (solo URL y clave pública de Supabase; nunca `service_role`), arma la rama `gh-pages` y la sube. GitHub Pages tarda uno o dos minutos en reflejar la versión nueva.

Por seguridad, `security:check` no consulta ni modifica Supabase por defecto. Para las pruebas RLS remotas se deben proporcionar `INMOBILIARIA_SECURITY_TEST_URL`, `INMOBILIARIA_SECURITY_TEST_KEY` y `INMOBILIARIA_SECURITY_TEST_CONFIRM=BASE_DE_PRUEBA_DESECHABLE` para un proyecto separado de la URL de `.env.local`. Si una política permite una escritura, los datos de prueba podrían quedar en ese proyecto desechable.

## Estructura del proyecto

```text
Proyecto Inmobiliaria/
├─ docs/
│  ├─ constitution.md      # Principios verificables del proyecto
│  ├─ producto.md          # Reglas y formatos de la aplicación
│  ├─ DECISIONES.md        # Registro de decisiones técnicas
│  └─ SUPABASE.md          # Guía de configuración de Supabase
├─ netlify.toml            # Build, rutas SPA y cabeceras del alojamiento
├─ public/
│  ├─ favicon.svg          # Icono del sitio
│  └─ images/              # Fotografías de ejemplo
├─ scripts/
│  ├─ check-database.mjs   # Comprueba tablas, datos y RLS
│  ├─ check-security.mjs   # Escaneo local y sondas RLS optativas aisladas
│  └─ check-supabase.mjs   # Verificador de la conexión con Supabase
├─ specs/                  # Specs activas y plantilla
├─ tests/                  # Pruebas automatizadas con node:test
├─ src/
│  ├─ components/          # Header, Footer, Layout, tarjetas, filtros y galería
│  ├─ data/
│  │  └─ properties.js     # Datos de respaldo si falta configuración
│  ├─ lib/
│  │  ├─ format.js         # Formato de precios
│  │  ├─ propertiesApi.js  # Consultas de propiedades a Supabase
│  │  ├─ propertyLabels.js # Nombres de operaciones y tipos
│  │  ├─ siteConfig.js     # Datos del sitio, moneda y WhatsApp
│  │  ├─ supabaseClient.js # Cliente público de Supabase
│  │  └─ text.js           # Búsqueda sin distinguir tildes
│  ├─ pages/               # Inicio, catálogo, detalle, contacto y 404
│  ├─ styles/
│  │  └─ global.css        # Reset, variables y utilidades de diseño
│  ├─ App.jsx              # Definición de rutas
│  └─ main.jsx             # Punto de entrada de React
├─ supabase/
│  ├─ migrations/          # Esquema y políticas RLS
│  └─ seed.sql             # Propiedades iniciales
├─ .env.example            # Plantilla de variables (sí se sube a Git)
├─ .gitignore
├─ index.html              # Documento HTML base
├─ package.json
├─ README.md
└─ vite.config.js
```

## Variables de entorno (a partir de la Etapa 6)

Se guardan en un archivo `.env.local` en la raíz del proyecto. **Nunca se sube a
Git** (ya está incluido en `.gitignore`). Hay una plantilla en `.env.example`.

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-publica-anon
```

- La `anon key` es pública por diseño: los permisos reales los aplican las
  políticas RLS de Supabase.
- La `service_role key` **nunca** se usará en el frontend.
- Comprueba la conexión con `npm run supabase:check`.
- Guía completa: [`docs/SUPABASE.md`](docs/SUPABASE.md).

## Seguridad

- El panel de administración usa autenticación de Supabase.
- Las operaciones de escritura están protegidas por políticas RLS.
- Los formularios se validan antes de enviar datos.
- Las consultas de interesados solo pueden leerlas administradores autenticados.

## Hoja de ruta

- [x] Etapa 1 — Preparación del entorno.
- [x] Etapa 2 — Creación del proyecto React.
- [x] Etapa 3 — Diseño de la página principal.
- [x] Etapa 4 — Catálogo de propiedades.
- [x] Etapa 5 — Detalles de propiedades.
- [x] Etapa 6 — Configuración de Supabase (cliente y verificación listos).
- [x] Etapa 7 — Conexión de la base de datos (esquema, RLS y datos reales).
- [x] Etapa 8 — Panel administrativo.
- [x] Etapa 9 — Automatización de consultas.
- [x] Etapa 10 — Seguridad y pruebas.
- [ ] Etapa 11 — Preparación lista; falta dominio para canonical y sitemap.

## Convención de commits

Cada etapa se cierra con un commit que funciona:

```text
etapa-N: descripción breve de lo completado
```

Las decisiones técnicas se anotan en [`docs/DECISIONES.md`](docs/DECISIONES.md).

## Créditos de las imágenes

Las fotografías de ejemplo proceden de [Unsplash](https://unsplash.com) y se
usan bajo su licencia libre. Están descargadas en `public/images/` para que la
web no dependa de servicios externos. Se sustituirán por fotografías reales de
las propiedades cuando esté listo el panel de administración.

- Portada: `photo-1600596542815-ffad4c1539a9`
- Villa con piscina: `photo-1512917774080-9991f1c4c750`
- Apartamento: `photo-1600607687939-ce8a6c25118c`
- Casa con jardín: `photo-1600585154340-be6161a56a0c`
- Ático con terraza: `photo-1600607687920-4e2a09cf159d`
- Estudio: `photo-1600566753190-17f0baa2a6c3`
- Dúplex: `photo-1600047509807-ba8f99d2cdde`
- Piso reformado: `photo-1522708323590-d24dbb6b0267`
- Casa adosada: `photo-1568605114967-8130f3a36994`
- Loft: `photo-1493809842364-78817add7ffb`
- Chalet vendido: `photo-1564013799919-ab600027ffc6`
---

## Licencia

Este repositorio incluye un archivo LICENCIA (y LICENSE) con los términos de uso.
Las fotografías de ejemplo en public/images/ provienen de Unsplash y mantienen su licencia original.
