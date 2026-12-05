# Configuración de Supabase

Supabase es la base de datos, el sistema de autenticación y el almacenamiento
de fotografías del proyecto. La conexión, el esquema y las políticas de
seguridad ya están configurados (Etapa 7); el inicio de sesión del
administrador se añade en la Etapa 8.

## 1. Crear la cuenta y el proyecto

1. Entra en [supabase.com/dashboard](https://supabase.com/dashboard) e inicia
   sesión o crea una cuenta gratuita.
2. Pulsa **New project**.
3. Completa los datos:
   - **Name:** `proyecto-inmobiliaria` (o el nombre real de la inmobiliaria).
   - **Database Password:** genera una contraseña segura y guárdala en un lugar
     privado. No se usa en el frontend, pero la necesitarás para administrar la
     base de datos.
   - **Region:** `South America (São Paulo)`, la opción más cercana a Uruguay.
   - **Plan:** Free.
4. Crea el proyecto y espera uno o dos minutos hasta que termine de prepararse.

## 2. Obtener la URL y la clave pública

Dentro del proyecto:

1. Abre **Project Settings** (el engranaje) → **API** o **Data API**.
2. Copia estos dos valores:
   - **Project URL:** algo como `https://abcdefgh.supabase.co`.
   - **anon public** o **Publishable key:** una clave larga que puede empezar
     por `sb_publishable_...`.
3. **Nunca uses en el frontend** la clave **service_role** ni una **secret key**
   (`sb_secret_...`). Esa clave salta todas las reglas de seguridad y debe
   quedarse solo en un servidor.

La URL y la clave anon/publishable son públicas por diseño. La seguridad real
la aplican las políticas RLS (Row Level Security) de la base de datos.

## 3. Completar `.env.local`

En la carpeta del proyecto ya existe un archivo `.env.local` (ignorado por Git)
con las dos variables vacías. Ábrelo y completa:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-anon-o-publishable
```

Reglas:

- Sin comillas y sin espacios alrededor del `=`.
- No añadas `/rest/v1` al final de la URL.
- El archivo `.env.local` **no se sube a Git**.
- Si el servidor de desarrollo estaba encendido, reinícialo para que lea los
  valores nuevos.

Si necesitas empezar de cero, copia el archivo de ejemplo:

```powershell
Copy-Item .env.example .env.local
```

## 4. Verificar la conexión

Con los valores completos, ejecuta:

```powershell
npm run supabase:check
```

Resultado esperado:

```text
✅ Conexión correcta con Supabase.
   Proyecto: https://tu-proyecto.supabase.co
   Clave pública válida (anon/publishable).
```

El verificador también revisa que no hayas pegado por error una clave secreta
y se niega a continuar si detecta `service_role`.

## 5. Qué queda configurado

| Pieza | Estado |
|---|---|
| Dependencia `@supabase/supabase-js` | Instalada |
| Variables en `.env.local` | Completas y verificadas |
| Cliente en `src/lib/supabaseClient.js` | Listo |
| Verificador `npm run db:check` | Listo; confirma tablas, datos y RLS |
| Tablas, relaciones y RLS | Creadas y verificadas (Etapa 7) |
| Inicio de sesión del administrador | Listo (Etapa 8) |
| Almacenamiento de fotografías | Listo (Etapa 8; ejecutar migración de Storage) |

Si falta configuración, la web usa los datos de ejemplo de
`src/data/properties.js` para poder seguir trabajando sin conexión.

## 6. Problemas frecuentes

| Mensaje | Qué revisar |
|---|---|
| `Faltan VITE_SUPABASE_URL...` | Que `.env.local` exista y las dos variables tengan valor |
| `Supabase respondió con el estado 401` | La clave no es la anon/publishable del proyecto |
| `Supabase respondió con el estado 404` | La URL tiene un sufijo de más, como `/rest/v1` |
| `No se pudo conectar` | Conexión a internet o URL mal escrita |
| El cambio no se aplica en la web | Reinicia `npm run dev` después de editar `.env.local` |

## 7. Seguridad

- `.env.local` está en `.gitignore`: no se sube al repositorio.
- La clave anon/publishable puede estar en el navegador; no es un secreto.
- La clave service_role/secret **nunca** se usa en React ni se comparte.
- Las políticas RLS son la verdadera barrera de seguridad.

## 8. Crear las tablas y cargar los datos (Etapa 7)

La clave anon no puede crear tablas: eso es intencional. El esquema se ejecuta
una sola vez desde el panel de Supabase.

1. Abre **SQL Editor → New query** en tu proyecto.
2. Abre el archivo [`supabase/migrations/20261204000000_initial_schema.sql`](../supabase/migrations/20261204000000_initial_schema.sql),
   copia todo su contenido y pégalo en el editor.
3. Pulsa **Run**. Debe terminar con un mensaje de éxito.
4. Crea otra consulta, abre [`supabase/seed.sql`](../supabase/seed.sql), copia
   todo y ejecútalo. Carga 10 propiedades de ejemplo: 9 disponibles y 1 vendida.
5. Comprueba la conexión:

```powershell
npm run db:check
```

Resultado esperado:

```text
✅ Base de datos conectada. 9 propiedades visibles.
✅ Las propiedades disponibles se leen correctamente.
✅ RLS oculta las propiedades vendidas, alquiladas o reservadas.
```

La web consulta las propiedades desde Supabase. Los filtros de texto, operación,
tipo, dormitorios, precio y orden se aplican sobre las propiedades disponibles
que devuelve la base de datos. Las búsquedas siguen ignorando tildes y
mayúsculas, como en la Etapa 4.

## 9. Seguridad del modelo de datos

- `properties`: el público solo puede leer filas con estado `disponible`.
- `inquiries`: cualquier visitante puede **crear** una consulta, pero nadie sin
  sesión de administrador puede leer las consultas de otras personas.
- El administrador se reconoce por el rol `admin` guardado en `app_metadata` de
  su usuario de Supabase. Ese dato solo lo puede modificar el panel del
  proyecto, no el navegador.
- El esquema usa permisos explícitos y RLS. Aunque alguien conozca la clave
  pública, la base no le devuelve propiedades retiradas ni consultas privadas.

## 10. Activar el panel de administración (Etapa 8)

1. **Crear el usuario administrador** en Supabase: Authentication → Users → Add user (correo + contraseña).
2. **Asignar el rol admin** (SQL Editor), reemplazando el correo:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'tu-correo@ejemplo.com';
```

3. **Crear el bucket de fotografías** ejecutando la migración
   [`supabase/migrations/20261204010000_property_images_storage.sql`](../supabase/migrations/20261204010000_property_images_storage.sql)
   en el SQL Editor (igual que el esquema de la Etapa 7).
4. Inicia sesión en `http://localhost:5173/admin/login` y prueba crear/editar/eliminar una propiedad.

> Nota: si el usuario ya tenía sesión, debe cerrar sesión y volver a entrar para que el rol nuevo quede en el token.
