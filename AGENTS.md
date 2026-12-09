# Proyecto Inmobiliaria — instrucciones para agentes

## Proyecto
Plataforma web para publicar, buscar y administrar propiedades en venta y alquiler. Está dirigida a visitantes interesados y administradores. Tipo: web SPA.

## Fuentes de verdad
1. `docs/constitution.md` > 2. spec activa en `specs/` > 3. `AGENTS.md` > 4. `MEMORY.md`.
Lee `docs/producto.md` antes de tocar código de la aplicación. La spec gobierna los requisitos de cada cambio; la memoria registra contexto y no reemplaza requisitos.

## Stack, estructura y comandos reales
- React 19, Vite 8, JavaScript ES modules, CSS propio, React Router, Supabase y npm. No hay TypeScript.
- `src/pages/`: páginas; `src/components/`: componentes; `src/lib/`: utilidades y acceso a datos; `src/context/`: contexto de autenticación; `src/styles/`: estilos globales.
- `supabase/migrations/` y `supabase/seed.sql`: esquema y datos iniciales. `tests/`: pruebas automatizadas con `node:test`.
- Scripts definidos en `package.json`: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`, `npm test`, `npm run supabase:check`, `npm run db:check`, `npm run security:check`.

## Flujo de trabajo
Leer contexto y spec → leer `docs/producto.md` → explorar el código → planificar si el cambio es grande → implementar en pasos pequeños → verificar con comandos reales → actualizar memoria cuando cambien estado, decisiones o deuda.

## Programación
- Mantén módulos con una responsabilidad, nombres claros y abstracciones justificadas.
- Separa lógica de aplicación, acceso a datos e interfaz; conserva las convenciones existentes.
- Pregunta antes de añadir dependencias o cambiar arquitectura o datos.

## Diseño web
- Usa HTML semántico y enfoque móvil primero; conserva foco visible y busca contraste WCAG AA.
- Reutiliza tokens y componentes existentes. Revisa jerarquía, estados, adaptación a pantallas y accesibilidad.
- No insertes datos del usuario con `innerHTML`; usa renderizado seguro de React.

## Errores y verificación
Reproduce el error, encuentra la causa, corrige y comprueba. Tras dos intentos fallidos, detente y explica. Nunca declares probado lo que no se ejecutó.

## Límites y seguridad
- Pregunta antes de borrar archivos o cambiar datos o arquitectura.
- Nunca guardes secretos en el repositorio ni publiques sin permiso.
- Conserva datos y cambios preexistentes; no edites manualmente archivos generados.
