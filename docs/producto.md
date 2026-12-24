# Reglas del producto

Lee este documento antes de modificar la aplicación. Aquí viven las reglas, formatos y restricciones propias de la plataforma inmobiliaria. La spec activa puede cambiarlos explícitamente.

## Propósito y usuarios
La plataforma permite publicar, buscar y administrar propiedades en venta y alquiler. El público consulta el catálogo, las fichas y envía consultas. El administrador autenticado gestiona propiedades, imágenes y consultas.

## Propiedades y catálogo
- Cada propiedad tiene `id`, `slug`, `title`, `description`, `operation`, `property_type`, `price`, `currency`, `location`, `city`, `bedrooms`, `bathrooms`, `area`, `images`, `amenities`, `status`, `featured`, `created_at` y `updated_at`.
- `slug` es único y cumple `^[a-z0-9]+(?:-[a-z0-9]+)*$`. Título: 3–160 caracteres tras recortar. Descripción: hasta 4000. Ubicación: 2–160 caracteres tras recortar. Ciudad: 2–80 tras recortar.
- Operaciones válidas: `venta`, `alquiler`. Tipos: `casa`, `apartamento`, `atico`, `duplex`. Estados: `disponible`, `reservada`, `vendida`, `alquilada`.
- `price` es numérico no negativo (base de datos: `numeric(14,2)`); `currency` usa código de tres caracteres y por defecto `UYU`. Dormitorios y baños son enteros no negativos. La superficie es numérica no negativa (`numeric(10,2)`).
- `images` y `amenities` son listas de texto; si no hay imagen válida, la interfaz usa `/images/hero.jpg`. La primera imagen es la principal. La ficha se identifica por slug.
- El público solo puede ver propiedades `disponible`, incluidas en listados, destacadas y consultas por slug. Una URL directa no revela propiedades retiradas. Los administradores pueden gestionar todos los estados.
- El catálogo recibe propiedades disponibles ordenadas por fecha descendente y aplica filtros en el navegador: búsqueda, operación, tipo, mínimo de dormitorios y precio mínimo/máximo. La búsqueda ignora mayúsculas y tildes, y busca en título, ubicación, ciudad, tipo y operación. Orden: recientes, precio ascendente, precio descendente o superficie descendente. El filtrado no debe mutar la lista original.

## Precios, configuración y contacto
- Moneda de presentación: pesos uruguayos (`UYU`), configuración regional `es-UY`. Los alquileres agregan `/mes` al precio.
- El contenido de sitio se personaliza en `src/lib/siteConfig.js`; nombre, correo, ciudad y WhatsApp de ejemplo deben reemplazarse antes de publicar. WhatsApp usa `https://wa.me/` con texto URL-encoded. El teléfono configurado incluye prefijo internacional y solo dígitos; si está vacío se genera un enlace con mensaje sin destinatario.
- Los datos locales de `src/data/properties.js` son respaldo de ejemplo cuando Supabase no está configurado; son ficticios y se ubican en Montevideo, Maldonado y Canelones. Las imágenes de muestra viven en `public/images/` y tienen créditos en README.

## Consultas de interesados
- Cualquier visitante puede crear una consulta con estado inicial `nueva`, asociada opcionalmente a una propiedad que siga disponible. El formulario se usa en contacto y en la portada; desde una ficha se conserva el contexto del inmueble.
- Campos persistidos: `property_id` opcional, `name`, `email`, `phone` opcional, `message`, `status`, `created_at`, `updated_at`. Si se elimina la propiedad asociada, `property_id` queda nulo.
- Validación: nombre recortado de 2–100 caracteres; correo válido de hasta 254; teléfono opcional de hasta 40 caracteres y, cuando se proporciona, al menos 6 dígitos; mensaje recortado de 10–2000 caracteres. Teléfono vacío se almacena como `null`.
- Estados de seguimiento: `nueva`, `contactada`, `cerrada`. El panel permite filtrar por estado, actualizarlo y contactar por correo o WhatsApp. No hay envío automático de correo en la versión actual.

## Preferencias y funciones públicas
- Los visitantes pueden guardar slugs de propiedades favoritas y filtros de búsqueda en `localStorage`, sin iniciar sesión. Solo se guardan identificadores de propiedades y criterios de búsqueda; no se guardan nombre, correo, teléfono ni mensajes.
- Las colecciones locales usan claves versionadas propias. Si el contenido no se puede leer o guardar, la interfaz avisa y no reemplaza un valor inválido.
- Compartir una ficha usa el diálogo nativo del navegador o copia/expone el enlace público como alternativa.
- El mapa externo recibe únicamente la zona/ubicación pública y ciudad de la ficha. No se prometen coordenadas ni direcciones exactas.
- Ofrecer una propiedad crea una consulta pública sin `property_id`, usando el esquema y permisos existentes. El mensaje inicial identifica que se trata de una propuesta de propietario.
- Las búsquedas guardadas no envían notificaciones automáticas; los avisos requerirán una decisión y autorización posteriores.

## Autenticación, permisos y almacenamiento
- Supabase provee PostgreSQL, autenticación y almacenamiento. RLS y permisos de base de datos son la barrera de seguridad; ocultar controles en la interfaz no basta.
- El administrador se reconoce por `role: admin` en `app_metadata`. El público puede leer solo propiedades disponibles e insertar consultas nuevas; no puede leer consultas. Solo administradores autenticados gestionan propiedades y consultas.
- El bucket `property-images` es público para lectura; subir, actualizar y borrar requiere administrador autenticado. Formatos permitidos: JPEG, PNG y WebP; tamaño máximo: 5 MiB por archivo.
- La clave anon/publishable es pública por diseño. La clave `service_role`/secret nunca se utiliza en el frontend. `.env.local` contiene configuración local, está ignorado por Git y sus valores no deben copiarse a memoria ni documentación.
- Sin configuración de Supabase, el catálogo puede usar propiedades de ejemplo; las consultas no se pueden persistir y deben informar que falta conexión sin fingir éxito.

## Interfaz e identidad existentes
- **Identidad global**: todo el sitio (páginas públicas y panel de administración) usa una dirección editorial cálida con crema (`#f1ece6`), espresso (`#40251a`) y terracota (`#b5653a`) como acento. Titulares y UI en Inter; marca y wordmarks en Fraunces; radios de 8–14 px, bordes hairline y botones tipo pill. El encabezado adapta su tono en la portada y usa vidrio crema con blur leve en escritorio y fondo casi opaco sin blur en móvil; el pie es espresso con wordmark grande. Las páginas públicas (inicio, propiedades, ficha, contacto, propietarios, guardados y 404) comparten un fondo interactivo fijo de puntos WebGL y un halo cálido que sigue al puntero (`SiteBackground`), además de chispas al hacer clic (`ClickSpark`), navegación con subrayado animado y CTA con StarBorder. Los halos que siguen al puntero se trasladan con `transform` (sin repintar), las animaciones se pausan o reducen cuando no aportan y el movimiento reducido se respeta en todos los efectos. Se evitan numeraciones decorativas (métricas grandes, índices de zonas y numeración de pasos), etiquetas con barra (`/`), contadores visibles y listas de garantías o viñetas de marketing. Los textos buscan un tono concreto y cercano; las tarjetas muestran solo datos útiles de la propiedad y las listas quedan reservadas para información real (comodidades, resultados o datos del panel).
- **Portada (ruta `/`)**: hero fotográfico a pantalla completa con paralaje y luz que sigue al puntero, buscador superpuesto (conserva operación, zona y tipo), intro con marquee de fotos y secciones editoriales. Al cargar la portada se muestra una apertura breve con los elementos propios: se dibuja el contorno de la casa, se rellena con tres franjas inclinadas de la paleta y aparece el nombre de la marca con una línea fina; luego el emblema se convierte en paneles que pasan de color a fotos locales del catálogo (reveladas con un barrido vertical escalonado) y se abren hasta cubrir la pantalla, empalmando con la foto del hero; incluye «Saltar animación» y Escape, bloquea el scroll mientras dura y no se muestra con `prefers-reduced-motion`. El título del hero («Encontrá tu hogar») y el wordmark del pie son una trama halftone de puntos interactiva (`DotWordmark`) que se aparta y gira con el puntero o el toque y vuelve elásticamente a su forma; el título usa dos líneas con alineación alterna y en móvil se apila sin desbordar. Con `prefers-reduced-motion` se desactivan el movimiento y los efectos pointer-driven, y los puntos del wordmark solo se encogen bajo el puntero. Las secciones usan títulos directos, sin rótulos decorativos ni contadores de propiedades o zonas; el proceso no lleva numeración ni lista de garantías, el contacto no repite una lista de promesas y los testimonios son cuatro citas en una grilla estática.
- **Efectos visuales React Bits** (sin dependencias nuevas): ClickSpark en clics de páginas públicas, StarBorder en CTA principales, botones de WhatsApp y envíos de formularios, Magnet + ShinyText en CTA de portada, GlareHover en imágenes de tarjetas y galería, SpotlightCard en tarjetas y paneles y BorderGlow en filtros del catálogo. Los enlaces del menú tienen subrayado animado y el menú móvil de filtros aparece con una entrada suave. Las rutas usan carga diferida. Las fotos locales se sirven en WebP responsive (`-240`, `-480`, `-800` y original) mediante `<picture>`/`srcset` en `PropertyImage`, con el JPG como respaldo; el hero se precarga en WebP. Mantén estas decisiones salvo que una spec o el usuario acuerden cambiarlas.

## Decisiones de producto pendientes
- Dominio público y URLs canonical/sitemap: pendiente del dominio que elija el usuario.
- Sustituir el nombre, correo y datos de contacto de ejemplo por los reales antes de publicar.
- Evaluar correo automático en el futuro; requiere un servicio externo y autorización.

## Publicación y SEO acordados
- Proveedor seleccionado: Netlify. El repositorio prepara `npm run build`, salida `dist`, fallback para React Router y cabeceras; no se ha creado una cuenta ni publicado el sitio.
- Las rutas actualizan título, descripción y Open Graph en el navegador. El dominio determinará canonical y sitemap; el prerender para bots sin JavaScript queda fuera de esta SPA.
