---
name: diseno-web
description: Diseñar y mejorar interfaces web accesibles, adaptables y coherentes con el sistema visual existente.
---
# Diseño web

Antes de trabajar en la aplicación, lee AGENTS.md, docs/constitution.md, la spec activa y docs/producto.md. Inspecciona la interfaz, tokens, componentes y estilos existentes antes de proponer cambios.

- Conserva la identidad visual y reutiliza tokens y componentes; evita estilos duplicados y dependencias nuevas.
- Estructura con HTML semántico y diseña primero para pantallas pequeñas; amplía el diseño según los patrones del proyecto.
- Mantén jerarquía clara, texto legible, foco visible, navegación por teclado y contraste WCAG AA.
- Define estados de carga, vacío, error, éxito y deshabilitado cuando apliquen; no ocultes retroalimentación necesaria.
- Comprueba la adaptación a los tamaños solicitados y revisa consola y navegador si están disponibles.
- Mantén separadas presentación, reglas y acceso a datos. Nunca insertes datos del usuario con `innerHTML`.
- Informa qué se implementó y qué tamaños, estados o criterios no se pudieron verificar.
