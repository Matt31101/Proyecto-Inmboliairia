# Spec: mejoras de experiencia pública

## Objetivo
Facilitar que visitantes contacten a la inmobiliaria, guarden propiedades y búsquedas, consulten la zona y compartan fichas, manteniendo la identidad editorial existente.

## Usuarios
Personas que buscan comprar o alquilar, y propietarios que quieren ofrecer un inmueble.

## Requisitos y criterios comprobables
- **REQ-01 — Captación de propiedades:** existe un recorrido para ofrecer una propiedad con el formulario público actual; se guarda como consulta ordinaria sin modificar el esquema ni permisos.
- **REQ-02 — Favoritos:** se puede marcar/desmarcar una propiedad desde su tarjeta y ficha, y consultar los guardados sin iniciar sesión.
- **REQ-03 — Búsquedas guardadas:** se puede guardar la búsqueda actual del catálogo, volver a aplicarla y quitarla. Se guarda solo en el navegador actual.
- **REQ-04 — Mapa por zona:** cada ficha permite abrir un mapa externo centrado en la zona y ciudad conocidas; no se presenta como ubicación exacta ni se inventan coordenadas.
- **REQ-05 — Compartir:** una ficha puede compartirse con el diálogo nativo del dispositivo o, si no existe, copiando su enlace; el resultado se anuncia accesiblemente.
- **REQ-06 — Navegación:** el CTA «Hablemos» del encabezado y menú móvil se sustituye por «Ofrecer propiedad», que lleva al recorrido de captación.
- **REQ-07 — Aparición al desplazarse:** Inicio, Propiedades y Contacto usan el efecto Reveal ya existente, con foco y contenido disponibles con movimiento reducido.
- **REQ-08 — Diseño coherente:** controles y vistas nuevas reutilizan paleta, tipografía, componentes, foco visible y comportamiento adaptable ya establecidos.

## Diseño
Conservar los fondos oscuros, salvia, latón y Fraunces/Inter Tight. Integrar guardados junto al catálogo y en una vista clara de favoritos; la captación mantiene el formulario y lenguaje de contacto actuales. El mapa se abre bajo demanda usando ubicación y ciudad, sin mostrar una dirección precisa.

## Casos límite
- Almacenamiento local inválido o no disponible no debe impedir navegar o consultar propiedades.
- Una búsqueda duplicada no genera otra entrada.
- Propiedades borradas o ya no disponibles no aparecen en el catálogo público aunque su slug siga guardado localmente.
- Si compartir/copia no está disponible, mostrar una indicación clara sin simular éxito.
- Con `prefers-reduced-motion`, Reveal presenta el contenido sin ocultarlo.

## Fuera de alcance
- Cuenta o sincronización de favoritos entre dispositivos.
- Alertas por correo/WhatsApp para nuevas propiedades o bajas de precio.
- Coordenadas, direcciones exactas, mapas propios o cambios al esquema Supabase.
- Registro automatizado o tasación automática de propiedades.

## Dudas
Ninguna para este alcance. Las coordenadas exactas quedan fuera hasta que existan datos confiables y autorización para cambiar el modelo.
