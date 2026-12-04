# Proyecto Inmobiliaria

Plataforma web para publicar, buscar y administrar propiedades en venta y
alquiler. Incluye un sitio público (catálogo, fichas y contacto) y un panel
privado para gestionar publicaciones, fotografías y consultas de interesados.

**Estado actual:** Etapa 2 de 11 completada (proyecto React creado y funcionando).

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz de usuario |
| Vite 8 | Entorno de desarrollo y build |
| JavaScript | Lenguaje del proyecto (sin TypeScript) |
| CSS puro | Diseño, sin frameworks de estilos |
| React Router | Navegación entre páginas (se usará desde la Etapa 3) |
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

## Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Previsualiza localmente la versión de producción |
| `npm run lint` | Revisa el código con Oxlint |

## Estructura del proyecto

```text
Proyecto Inmobiliaria/
├─ docs/
│  └─ DECISIONES.md        # Registro de decisiones técnicas
├─ public/
│  └─ favicon.svg          # Icono del sitio
├─ src/
│  ├─ components/          # Componentes reutilizables (Etapa 3+)
│  ├─ lib/                 # Cliente de Supabase y utilidades (Etapa 7)
│  ├─ pages/               # Páginas de la aplicación (Etapa 3+)
│  ├─ styles/
│  │  └─ global.css        # Reset, variables y utilidades de diseño
│  ├─ App.jsx              # Raíz de la interfaz
│  └─ main.jsx             # Punto de entrada de React
├─ .gitignore
├─ index.html              # Documento HTML base
├─ package.json
├─ README.md
└─ vite.config.js
```

## Variables de entorno (a partir de la Etapa 6)

Se guardarán en un archivo `.env.local` en la raíz del proyecto. **Nunca se
sube a Git** (ya está incluido en `.gitignore`).

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-publica-anon
```

- La `anon key` es pública por diseño: los permisos reales los aplican las
  políticas RLS de Supabase.
- La `service_role key` **nunca** se usará en el frontend.

## Seguridad

- El panel de administración usará autenticación de Supabase.
- Las operaciones de escritura estarán protegidas por políticas RLS.
- Los formularios se validarán antes de enviar datos.
- Las consultas de interesados solo podrán leerlas administradores autenticados.

## Hoja de ruta

- [x] Etapa 1 — Preparación del entorno.
- [x] Etapa 2 — Creación del proyecto React.
- [ ] Etapa 3 — Diseño de la página principal.
- [ ] Etapa 4 — Catálogo de propiedades.
- [ ] Etapa 5 — Detalles de propiedades.
- [ ] Etapa 6 — Configuración de Supabase.
- [ ] Etapa 7 — Conexión de la base de datos.
- [ ] Etapa 8 — Panel administrativo.
- [ ] Etapa 9 — Automatización de consultas.
- [ ] Etapa 10 — Seguridad y pruebas.
- [ ] Etapa 11 — Optimización y publicación.

## Convención de commits

Cada etapa se cierra con un commit que funciona:

```text
etapa-N: descripción breve de lo completado
```

Las decisiones técnicas se anotan en [`docs/DECISIONES.md`](docs/DECISIONES.md).
