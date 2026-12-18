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
- **Portada (ruta `/`)**: dirección editorial cálida inspirada en plantillas de arquitectura, con crema (`#f1ece6`) y espresso (`#40251a`), titulares y UI en Inter, marca en Fraunces, hero fotográfico a pantalla completa, encabezado fijo que adapta su tono según la sección y pie espresso con wordmark grande. El buscador conserva operación, zona y tipo. El fondo de las secciones claras es un campo de puntos interactivo que reacciona al puntero y a los clics; el hero suma paralaje y una luz suave que sigue al cursor. Con `prefers-reduced-motion` se desactivan el movimiento y los efectos pointer-driven.
- **Resto del sitio público y panel de administración**: mantienen la estética editorial oscura con salvia (`#a9c7b4`) y latón (`#c9a86a`); el panel conserva su jerarquía de navegación y superficies de trabajo. Se usan Fraunces, Inter e Inter Tight con alternativas del sistema. Las rutas usan carga diferida. Mantén estas decisiones salvo que una spec o el usuario acuerden cambiarlas.

## Decisiones de producto pendientes
- Dominio público y URLs canonical/sitemap: pendiente del dominio que elija el usuario.
- Sustituir el nombre, correo y datos de contacto de ejemplo por los reales antes de publicar.
- Evaluar correo automático en el futuro; requiere un servicio externo y autorización.

## Publicación y SEO acordados
- Proveedor seleccionado: Netlify. El repositorio prepara `npm run build`, salida `dist`, fallback para React Router y cabeceras; no se ha creado una cuenta ni publicado el sitio.
- Las rutas actualizan título, descripción y Open Graph en el navegador. El dominio determinará canonical y sitemap; el prerender para bots sin JavaScript queda fuera de esta SPA.
