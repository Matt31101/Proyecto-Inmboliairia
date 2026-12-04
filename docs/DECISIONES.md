# Registro de decisiones técnicas

Este documento explica **qué decidimos**, **por qué** y **qué alternativas
descartamos**. Sirve para que el proyecto siga siendo comprensible dentro de
meses y para no repetir debates ya resueltos.

---

## 1. Aplicación SPA con React + Vite

- **Decisión:** una Single Page Application construida con React y Vite.
- **Motivo:** es el entorno más sencillo y rápido para aprender React, con
  recarga en caliente y una configuración mínima.
- **Alternativas descartadas:** Next.js (más complejidad y conceptos de
  servidor que no necesitamos ahora) y HTML/JS sin framework (difícil de
  mantener cuando crezca el panel).

## 2. Supabase como backend completo

- **Decisión:** usar Supabase para base de datos PostgreSQL, autenticación y
  almacenamiento de imágenes, sin servidor propio.
- **Motivo:** elimina la necesidad de programar y mantener una API; incluye
  seguridad por filas (RLS) y un plan gratuito suficiente para empezar.
- **Alternativas descartadas:** backend propio con Node/Express (más código,
  despliegue y mantenimiento) y servicios separados de base de datos,
  autenticación y archivos (más integraciones y más coste).

## 3. CSS puro con variables de diseño

- **Decisión:** escribir CSS propio apoyado en variables CSS (`:root`), sin
  Tailwind ni librerías de componentes.
- **Motivo:** lo solicitó el cliente, reduce dependencias y permite entender
  cada estilo. Las variables centralizan colores, tipografía y espacios.
- **Alternativas descartadas:** Tailwind CSS y Bootstrap (dependencias extra y
  menos control didáctico).

## 4. JavaScript, no TypeScript

- **Decisión:** todo el código en JavaScript.
- **Motivo:** requisito del proyecto y menor curva de aprendizaje inicial.
- **Nota:** si en el futuro se migra a TypeScript, la estructura de carpetas
  se puede conservar.

## 5. react-router-dom para la navegación

- **Decisión:** usar `react-router-dom` para las rutas públicas y privadas.
- **Motivo:** necesitamos URLs reales (`/propiedades/:slug`, `/contacto`,
  `/admin`) y protección de rutas del panel. Es el estándar del ecosistema.
- **Alternativas descartadas:** navegación manual con estado (URLs falsas, sin
  enlaces compartibles ni botón atrás) y Next.js (descartado en la decisión 1).

## 6. Sin librería de formularios ni de iconos (por ahora)

- **Decisión:** validación con JavaScript nativo y iconos SVG propios cuando
  hagan falta.
- **Motivo:** evitar dependencias innecesarias en esta fase.
- **Revisión:** si los formularios del panel se complican, se evaluará una
  librería y se pedirá autorización.

## 7. Fuentes del sistema

- **Decisión:** usar pilas de fuentes del sistema (`Segoe UI` para texto y
  `Georgia` para títulos).
- **Motivo:** cero peticiones externas, carga inmediata y aspecto profesional.
- **Alternativa descartada:** Google Fonts (más latencia, dependencia externa y
  configuración de privacidad).

## 8. Datos de prueba antes de conectar Supabase

- **Decisión:** las Etapas 3 a 5 usarán datos locales de ejemplo.
- **Motivo:** permite aprender y validar la interfaz sin depender todavía de la
  configuración de la base de datos. En la Etapa 7 se sustituyen por datos
  reales.

## 9. Seguridad basada en RLS

- **Decisión:** la seguridad real vive en las políticas RLS de Supabase, no en
  ocultar botones del frontend.
- **Motivo:** cualquiera puede inspeccionar el JavaScript; las reglas de la
  base de datos son la única barrera fiable.
- **Reglas previstas:**
  - Lectura pública de propiedades no vendidas.
  - Escritura de propiedades solo para administradores.
  - Inserción pública de consultas; lectura solo para administradores.
  - Imágenes: lectura pública, subida y borrado solo autenticados.
- **Claves:** la `anon key` puede ser pública; la `service_role key` nunca se
  incluye en el frontend.

## 10. Notificaciones por correo: aplazadas

- **Decisión:** las consultas se avisan visualmente en el panel administrativo;
  no se envía correo automático en la primera versión.
- **Motivo:** el envío de correo requiere un servicio externo (SMTP/Resend) y
  configuración adicional. No estaba solicitado como imprescindible.
- **Revisión:** se puede añadir más adelante con autorización expresa.

## 11. Contacto por WhatsApp mediante enlace

- **Decisión:** generar enlaces `https://wa.me/<numero>?text=<mensaje>` con el
  número configurado en una variable de entorno.
- **Motivo:** no requiere API de pago ni integración adicional.
- **Nota:** el número de teléfono es un dato público, no una clave secreta.

## 12. Nombre de carpeta y nombre técnico

- **Decisión:** la carpeta se llama `Proyecto Inmobiliaria` (nombre visible) y
  el paquete npm se llama `inmobiliaria-app` (sin espacios, válido para npm).
- **Motivo:** mantener el nombre que eligió el cliente sin romper las
  convenciones de npm.

## 13. Linter incluido por la plantilla

- **Decisión:** conservar Oxlint, incluido por create-vite.
- **Motivo:** detecta errores comunes sin configuración adicional.
- **Uso:** `npm run lint`.

## 14. Fotografías de ejemplo descargadas al proyecto

- **Decisión:** usar fotografías libres de Unsplash, descargadas en
  `public/images/`, con créditos en el README.
- **Motivo:** la portada necesitaba fotografía real desde la primera versión y
  descargarlas evita depender de URLs externas. Más adelante se optimizan y se
  sustituyen por imágenes reales de las propiedades.
- **Alternativa descartada:** enlazar imágenes remotas (pueden cambiar o
  desaparecer) y usar imágenes generadas (el servicio no estaba disponible).

## 15. Layout compartido con rutas anidadas

- **Decisión:** `BrowserRouter` en `main.jsx`, las rutas en `App.jsx` y un
  componente `Layout` con `Header`, `Footer` y `Outlet`.
- **Motivo:** la cabecera y el pie se escriben una sola vez y todas las páginas
  comparten la estructura. Al cambiar de ruta se vuelve al inicio de la página.
- **Alternativa descartada:** repetir cabecera y pie en cada página o manejar la
  navegación con estado manual.

## 16. Estilos por componente con prefijos

- **Decisión:** cada componente o página tiene su propio archivo CSS y sus
  clases llevan prefijo (`site-header__`, `property-card__`). Las variables
  comunes siguen en `src/styles/global.css`.
- **Motivo:** evitar colisiones de estilos y saber rápidamente dónde se define
  cada cosa.
- **Alternativas descartadas:** CSS Modules (más configuración inicial) y un
  único archivo CSS (crece demasiado y cuesta mantenerlo).

## 17. Moneda: peso uruguayo (UYU)

- **Decisión:** todos los precios se muestran en pesos uruguayos. La moneda y
  el formato regional se centralizan en `siteConfig.currency` (`UYU`) y
  `siteConfig.locale` (`es-UY`). Los alquileres añaden `/mes`.
- **Formato:** se muestra el código de la moneda para evitar confusiones, por
  ejemplo `UYU 19.500.000` o `UYU 45.000/mes`.
- **Motivo:** es la moneda solicitada por la clienta. Cambiarla en un solo
  archivo actualiza todos los precios del sitio.
- **Historial:** durante la Etapa 4 se usó el euro como marcador provisional;
  ahora la moneda definitiva es el peso uruguayo.

## 18. Filtrado en el navegador sobre datos de ejemplo

- **Decisión:** el catálogo carga las propiedades de `src/data/properties.js` y
  filtra con JavaScript en el navegador mediante `useMemo` y estado local.
- **Motivo:** permite construir y probar toda la experiencia de búsqueda antes
  de conectar Supabase. En la Etapa 7 estos filtros se traducirán en consultas a
  la base de datos, manteniendo la misma interfaz.
- **Alternativa descartada:** consultar la base de datos desde ahora (todavía no
  está configurada).

## 19. Las propiedades vendidas no aparecen en el sitio público

- **Decisión:** solo se muestran las propiedades con `status: 'disponible'`.
  Los datos de ejemplo incluyen una propiedad vendida para comprobar que se
  oculta.
- **Motivo:** es un requisito del proyecto y evita anunciar inmuebles que ya no
  están a la venta. En la Etapa 7 la política RLS también lo garantizará.
- **Alternativa descartada:** mostrar todas y filtrarlas visualmente (no protege
  los datos).

## 20. Búsqueda sin distinguir mayúsculas ni tildes

- **Decisión:** normalizar el texto antes de comparar: minúsculas y sin
  diacríticos (`ático` → `atico`).
- **Motivo:** quien escribe "atico" debe encontrar "Ático", sin depender de
  mayúsculas ni tildes. Mejora la experiencia sin añadir dependencias.
- **Alternativa descartada:** comparación exacta con `toLowerCase()` (falla con
  tildes).

## 21. Datos de ejemplo adaptados a Uruguay

- **Decisión:** los barrios y ciudades de ejemplo son de Montevideo, Maldonado y
  Canelones, y todos los precios están en UYU.
- **Motivo:** mantener la coherencia con la moneda y el mercado donde se usará
  la web.
- **Nota:** siguen siendo datos ficticios. Se reemplazarán por propiedades
  reales desde el panel de administración.

## 22. Ficha de propiedad con galería

- **Decisión:** la ruta `/propiedades/:slug` busca la propiedad por su `slug` y
  muestra una galería con imagen principal y miniaturas, precio en UYU,
  dormitorios, baños, superficie, descripción, características y botones de
  contacto.
- **Motivo:** cada propiedad necesita una página propia y compartible. La
  galería cambia de imagen sin recargar y funciona con teclado.
- **Contacto:** el botón de WhatsApp lleva un mensaje con el nombre y la zona de
  la propiedad. El botón "Solicitar información" abre `/contacto` con el slug
  en la dirección; el formulario completo se añade en la Etapa 9.
- **Alternativa descartada:** crear una página HTML distinta por propiedad (no
  escala y duplica código).

## 23. Las propiedades retiradas no son accesibles por URL

- **Decisión:** la ficha solo busca entre las propiedades disponibles. Si el
  `slug` no existe o la propiedad está vendida, se muestra un mensaje de
  "propiedad no disponible" con acceso al catálogo.
- **Motivo:** una propiedad vendida no debe poder consultarse ni compartirse por
  un enlace directo. En la Etapa 7 la política RLS reforzará esta regla.
- **Alternativa descartada:** mostrar la ficha con un aviso de "vendida"
  (seguiría exponiendo datos que ya no corresponden).

## 24. Supabase como backend del proyecto

- **Decisión:** usar Supabase para la base de datos PostgreSQL, la autenticación
  del administrador y el almacenamiento de fotografías.
- **Motivo:** evita mantener un servidor propio y ofrece un plan gratuito
  suficiente para empezar. Su seguridad se apoya en políticas RLS, que se
  aplican en la base de datos y no dependen del código del navegador.
- **Configuración:** proyecto en la región `South America (São Paulo)`, la más
  cercana a Uruguay.
- **Alternativa descartada:** crear un backend propio con Node (más trabajo,
  más superficie de error y un servidor que mantener).

## 25. Claves de Supabase y variables de entorno

- **Decisión:** el frontend usa solo la URL del proyecto y la clave pública
  `anon`/`publishable`, guardadas en `.env.local`.
- **Seguridad:** `.env.local` está excluido de Git y existe `.env.example` como
  plantilla sin datos reales. La clave `service_role`/`secret` nunca se usa en
  React porque omite las políticas RLS.
- **Verificación:** `npm run supabase:check` comprueba que las variables existan,
  que la URL sea válida, que la clave no sea secreta y que el proyecto responda.
- **Motivo:** separar configuración de código permite usar el mismo proyecto en
  local y en producción sin publicar credenciales.
- **Alternativa descartada:** escribir la URL y la clave dentro del código
  (quedarían en Git y habría que editar archivos para cada entorno).

---

## Decisiones pendientes

| Tema | Cuándo se decide |
|---|---|
| Servicio de despliegue (Vercel/Netlify) | Etapa 11 |
| Estrategia SEO para fichas (meta dinámicos) | Etapa 11 |
| Frameworks de testing automatizado | Etapa 10 |
| Envío de correos automáticos | Futuro, con autorización |

## Historial

| Fecha | Cambio |
|---|---|
| 2026-12-04 | Creación del registro con las decisiones de las Etapas 1 y 2. |
| 2026-12-04 | Etapa 3: layout, rutas, portada, tarjetas y responsive. |
| 2026-12-04 | Etapa 4: catálogo, buscador, filtros y responsive (moneda provisional EUR). |
| 2026-12-04 | Moneda definitiva: UYU. Precios, filtros y datos de ejemplo adaptados a Uruguay. |
| 2026-12-04 | Etapa 5: ficha de propiedad, galería, características y contacto. |
| 2026-12-04 | Etapa 6: cliente de Supabase, variables de entorno y verificador de conexión. |
