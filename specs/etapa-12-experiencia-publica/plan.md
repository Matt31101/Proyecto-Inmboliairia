# Plan: mejoras de experiencia pública

## Archivos afectados
- `src/components/Header.jsx` y `Header.css` — sustituir el CTA actual en encabezado y menú móvil.
- `src/App.jsx` — rutas públicas de propietarios y guardados.
- `src/components/PropertyCard.jsx`, `FavoriteButton.jsx` y estilos — control de favorito en tarjetas.
- `src/components/SharePropertyButton.jsx` — compartir con alternativa de copia.
- `src/pages/PropertyDetailPage.jsx` y estilos — favorito, compartir y mapa de zona.
- `src/pages/PropertiesPage.jsx`, `SavedItemsPage.jsx` y estilos — guardar búsquedas, consultar guardados y Reveal.
- `src/pages/OwnerLeadPage.jsx` y estilos — formulario de captación con el esquema actual.
- `src/pages/ContactPage.jsx`, `src/components/home/HomeHero.jsx`, `HomeContact.jsx` y `Footer.jsx` — Reveal y enlaces de propietarios.
- `src/lib/browserPreferences.js` y `propertyCatalog.js` — persistencia local segura y serialización de filtros.
- `specs/etapa-12-experiencia-publica/`, `docs/producto.md`, `docs/DECISIONES.md` y `MEMORY.md` — alcance y estado.

## Arquitectura
Reutilizar React, React Router, CSS, `Reveal`, `LeadForm` y el acceso a consultas existente. Guardar slugs y filtros en `localStorage`, protegidos con validación y manejo de errores; no almacenar datos de contacto. Generar enlaces externos de mapa desde zona/ciudad existentes. Compartir con Web Share API y fallback de portapapeles. No agregar dependencias, campos ni políticas.

## Decisiones
- Las búsquedas se serializan con los mismos parámetros de URL que ya usa el catálogo, para mantener filtros compatibles.
- Las consultas de propietarios siguen siendo consultas existentes y se identifican por el mensaje inicial del formulario.
- El mapa muestra una búsqueda por zona y ciudad; no se simulan pines precisos sin coordenadas.
- Se conserva la animación de entrada ya adoptada y se respeta la preferencia de movimiento reducido.

## Riesgos y mitigaciones
- El navegador puede bloquear almacenamiento o portapapeles: capturar fallos y dar alternativa o aviso.
- Un mapa externo recibe la consulta de ubicación al abrirse: limitarla a zona/ciudad pública y no enviar datos personales.
- `navigator.share` no está disponible en todos los navegadores: copiar enlace como fallback.

## Verificación
- `npm test`, `npm run lint` y `npm run build`.
- Probar guardar/quitar favorito, guardar/aplicar/eliminar búsqueda y persistencia al recargar en perfil temporal.
- Probar captación con datos de ejemplo sin envío a la base real; no completar la transmisión.
- Comprobar compartir y enlaces de mapa, estados accesibles, movimiento reducido y vistas a 375 px y escritorio.

## Orden
1. Crear almacenamiento local reutilizable y acciones de ficha.
2. Añadir captación y CTA del encabezado.
3. Añadir guardados al catálogo y mapa/compartir a ficha.
4. Extender Reveal y revisar accesibilidad/adaptación.
5. Ejecutar verificaciones y actualizar memoria.
