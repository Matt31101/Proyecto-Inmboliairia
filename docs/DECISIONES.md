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

## 18. Filtrado en el navegador sobre los datos de Supabase

- **Decisión:** la base de datos entrega las propiedades disponibles y el
  catálogo aplica búsqueda, filtros y orden con JavaScript en el navegador
  mediante `useMemo` y estado local.
- **Motivo:** el volumen inicial (decenas de propiedades) no justifica una
  consulta distinta por cada filtro. Se mantiene una sola petición, la interfaz
  responde al instante y la experiencia de la Etapa 4 no cambia.
- **Revisión:** si el catálogo crece a cientos de propiedades, se moverán los
  filtros a consultas de Supabase con paginación.
- **Alternativa descartada:** una consulta por cada cambio de filtro (más
  latencia y más complejidad sin beneficio a esta escala).

## 19. Las propiedades vendidas no aparecen en el sitio público

- **Decisión:** solo se muestran las propiedades con `status: 'disponible'`.
  Los datos iniciales incluyen una propiedad vendida para comprobar que se
  oculta.
- **Motivo:** es un requisito del proyecto y evita anunciar inmuebles que ya no
  están a la venta. La política RLS de la Etapa 7 lo garantiza en la base de
  datos, no solo en la interfaz.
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
  un enlace directo. Desde la Etapa 7, la política RLS y la consulta por `slug`
  refuerzan esta regla.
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

## 26. Esquema, RLS y datos iniciales en SQL versionado

- **Decisión:** el esquema vive en
  `supabase/migrations/20261204000000_initial_schema.sql` y los datos iniciales
  en `supabase/seed.sql`. Se ejecutan una sola vez desde el SQL Editor de
  Supabase.
- **Tablas:** `properties` (publicaciones) e `inquiries` (consultas), con
  restricciones (`check`), claves foráneas, índices y un disparador que
  actualiza `updated_at` en cada cambio.
- **Seguridad:** RLS activo en ambas tablas y permisos explícitos por rol.
  - El público solo lee propiedades con estado `disponible`.
  - El administrador se reconoce por el rol `admin` de `app_metadata` y puede
    gestionar todas las propiedades y consultas.
  - Cualquier visitante puede crear una consulta, pero no leer las de otras
    personas ni cambiar su estado.
- **Motivo:** la clave pública no puede crear tablas, lo cual es correcto. Un
  esquema versionado permite recrear el proyecto y revisar los cambios. Las
  reglas de visibilidad quedan en la base y no dependen del navegador.
- **Comprobación:** `npm run db:check` confirma que las tablas existen, que se
  leen las propiedades disponibles y que RLS oculta las demás.
- **Respaldo local:** `src/data/properties.js` se conserva para que la web
  funcione sin configuración y como referencia de los datos iniciales.
- **Alternativa descartada:** crear las tablas a mano sin archivo versionado
  (imposible de reproducir y fácil de dejar incompleto).

## 27. Panel administrativo con Supabase Auth y RLS

- **Decisión:** el panel vive bajo `/admin` y usa Supabase Auth (correo y
  contraseña) para la sesión. La autorización no depende del frontend: solo se
  considera administrador a quien tiene `app_metadata.role = "admin"`.
- **Protección:** `ProtectedRoute` bloquea el renderizado de páginas privadas
  si no hay sesión de administrador. Además, las tablas y el bucket de fotos
  exigen el rol `admin` por RLS/políticas de Storage.
- **CRUD:** el administrador puede listar, crear, editar y eliminar propiedades.
  Las fotos se suben a un bucket público `property-images`; la lectura es
  pública, pero la escritura/borrado queda reservada al admin.
- **Motivo:** resolver la gestión real del catálogo (Etapa 8) sin crear un
  backend propio y manteniendo la seguridad en la base de datos.
- **Alternativa descartada:** proteger solo con rutas ocultas en el frontend
  (inseguro) o usar `user_metadata` para el rol (el usuario podría modificarlo).

---
## 28. Gestión de consultas de interesados (Etapa 9)

- **Decisión:** centralizar el envío de consultas públicas en `LeadForm` (`src/components/LeadForm.jsx`) y `inquiriesApi.js` (`createInquiry`, `getAllInquiries`, `updateInquiryStatus`), conectado a `/contacto`, al bloque de contacto de la portada y a la sección `/admin/consultas`.
- **Flujo:** desde `/propiedades/:slug`, "Solicitar información" enlaza a `/contacto?propiedad=<slug>` mostrando la vista previa del inmueble y asociando `property_id` al registro en `inquiries`. En `/admin/consultas`, el administrador filtra por estado (`nueva`, `contactada`, `cerrada`), actualiza el seguimiento y puede responder por correo o WhatsApp.
- **Identidad visual:** el sitio público adopta una paleta oscura editorial (`#0a0c0b`, `#a9c7b4` salvia, `#c9a86a` latón) y división de código por rutas (`React.lazy` + `Suspense`); en ese momento el panel `/admin` conserva la paleta clara. La decisión 30 actualiza esa elección para el acceso y el panel autenticado.
- **Motivo:** completar la captura y seguimiento de consultas respetando las políticas RLS existentes sin añadir servicios externos obligatorios.
- **Alternativa descartada:** enviar consultas solo por `mailto:` o WhatsApp sin persistencia ni historial en el panel.

## 29. Pruebas automatizadas y verificación de seguridad (Etapa 10)

- **Decisión:** usar el runner nativo de Node (`node --test` y `node:assert/strict` en `tests/`) para pruebas unitarias de lógica pura. `scripts/check-security.mjs` busca referencias a secretos localmente y solo envía sondas RLS si se configura un proyecto de prueba desechable explícito, distinto al de `.env.local`.
- **Motivo:** mantener pruebas rápidas sin sumar dependencias y evitar que las pruebas de seguridad lean o alteren datos reales si una política falla.
- **Alternativa descartada:** instalar un framework completo con DOM simulado cuando la interfaz puede revisarse en navegador.

## 30. Preparación SEO y publicación de la Etapa 11

- **Decisión:** preparar Netlify con `npm run build`, `dist`, reescritura SPA y cabeceras; actualizar título, description, Open Graph y robots por ruta en el cliente. El acceso y el panel autenticado comparten la identidad editorial oscura.
- **Motivo:** completar la preparación sin agregar dependencias ni publicar en una cuenta externa.
- **Pendiente:** el dominio define canonical y sitemap. La marca y los datos de contacto de ejemplo deben reemplazarse antes de publicar.
## 31. Guardados y captación en el sitio público

- **Decisión:** favoritos y búsquedas se guardan localmente sin cuenta ni datos personales; propietarios usan el formulario existente y las consultas actuales. Compartir usa la API nativa o copia del enlace. El mapa abre una búsqueda por zona/ciudad, sin coordenadas inventadas.
- **Motivo:** mejorar la experiencia y captar propietarios sin añadir servicios, dependencias, campos ni permisos de base de datos.
- **Fuera de alcance:** avisos automáticos, sincronización entre dispositivos y pines exactos hasta disponer de coordenadas confiables.

## Decisiones pendientes

| Tema | Cuándo se decide |
|---|---|
| Servicio de despliegue | Resuelto: Netlify, configuración en `netlify.toml` |
| SEO por ruta | Resuelto en cliente; canonical y sitemap esperan el dominio |
| Frameworks de testing automatizado | Resuelto en Etapa 10 (`node --test`) |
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
| 2026-12-04 | Etapa 7: esquema y RLS, datos iniciales y catálogo conectado a Supabase. |
| 2026-12-04 | Etapa 8: panel admin con login, protección por rol y CRUD de propiedades. |
| 2026-12-06 | Etapa 9: formulario de consultas con Supabase, gestión en `/admin/consultas`, rediseño editorial oscuro del sitio público y división de código por rutas. |
| 2026-12-06 | Etapa 10: suite `node --test`, validación compartida de consultas, hardening de enlaces y `npm run security:check`. |
| 2026-12-06 | Etapa 11: metadatos por ruta, acceso admin con identidad pública y preparación Netlify; dominio/canonical/sitemap pendientes. |
