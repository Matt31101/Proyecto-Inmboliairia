# Plan: optimización inicial de recursos

## Archivos afectados
- `index.html` — tipografías y metadatos públicos iniciales.
- `src/lib/useDocumentTitle.js` y páginas públicas/privadas — actualizar título, description, Open Graph y robots por ruta.
- `src/pages/admin/LoginPage.css`, `src/components/admin/AdminGate.jsx`, `src/components/admin/AdminGate.css`, `src/components/admin/AdminLayout.css`, `src/pages/admin/*.css`, `src/components/admin/PropertyForm.css` y `src/styles/global.css` — identidad visual del acceso y panel autenticado.
- `src/components/reactbits/` — sincronizar opciones de animación tras el commit.
- `netlify.toml` — build, publicación de `dist`, fallback SPA y cabeceras.
- `README.md`, `docs/producto.md`, `docs/DECISIONES.md`, `MEMORY.md` y esta spec — documentar decisiones y estado.
## Arquitectura
La SPA actualiza metadatos por ruta en el cliente, sin simular un canonical antes de conocer el dominio. Netlify ejecuta el build real de Vite, publica `dist` y reescribe rutas a `index.html`. El acceso usa tokens oscuros existentes; no cambia la autenticación ni los permisos.

## Decisiones
- Reparar la URL ya configurada en vez de cambiar tipografías o agregar paquetes; Fraunces e Inter Tight ya constan como identidad existente.
- Mantener sin cambios los preconnect y las alternativas de `global.css`.
- Netlify como proveedor seleccionado por el plan gratuito y soporte de SPA; no se crea sitio ni se publica desde una cuenta.
- Canonical y sitemap absoluto se difieren hasta conocer el dominio.
- El acceso y el panel autenticado reutilizan la identidad pública; no cambian las reglas de autenticación ni los datos.

- Lint exigía evitar dependencias de objetos reconstruidos en cada render; se sincroniza la ref tras cada commit.
## Riesgos y mitigaciones
- La red puede impedir descargar Google Fonts; las fuentes alternativas mantienen el contenido legible.
- El build no comprueba respuestas de servicios externos; la URL se inspecciona y el documento se compila.
- Los metadatos actualizados en cliente no sustituyen prerender para redes sociales o bots sin JavaScript.
- No se ejecuta un deploy ni se transmiten variables a un proveedor externo.

## Verificación
- `npm run build` para comprobar la salida de producción.
- `npm test`, `npm run lint` y `npm run security:check` en modo local seguro.
- Verificar en navegador metadatos por ruta, acceso en escritorio y 375 px, estados visibles y consola.
- Revisar el TOML de Netlify y probar que las rutas profundas sirvan la SPA.
- Inspección de la URL final y de las reglas tipográficas de respaldo.

- `npm run lint` debe terminar sin avisos y `npm run build` debe completar correctamente.
## Orden
1. Completar configuración de Netlify y metadatos iniciales.
2. Actualizar metadatos por ruta y reglas de indexación.
3. Aplicar la identidad pública a login y estados de acceso.
4. Verificar rutas, responsive, consola, seguridad, tests, lint y build.
5. Documentar que canonical y publicación real esperan dominio y autorización.
