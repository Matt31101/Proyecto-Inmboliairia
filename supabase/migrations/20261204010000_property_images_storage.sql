-- =========================================================
-- Proyecto Inmobiliaria — Fotografías de propiedades
-- Etapa 8: bucket público y escritura solo para administradores
--
-- Ejecutar una sola vez en Supabase:
-- Dashboard > SQL Editor > New query > pegar y Run.
-- =========================================================

begin;

-- ---------------------------------------------------------
-- 1. Bucket público
--
-- "public" permite mostrar las imágenes por URL sin iniciar
-- sesión. Subir, cambiar o borrar sigue reservado al admin.
-- ---------------------------------------------------------

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'property-images',
  'property-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------------------------------------------------------
-- 2. Lectura pública de las fotografías
-- ---------------------------------------------------------

drop policy if exists "Public can read property images"
  on storage.objects;

create policy "Public can read property images"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'property-images');

-- ---------------------------------------------------------
-- 3. Subida y borrado solo para administradores
-- ---------------------------------------------------------

drop policy if exists "Admins can upload property images"
  on storage.objects;

create policy "Admins can upload property images"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'property-images'
  and public.is_admin()
);

drop policy if exists "Admins can update property images"
  on storage.objects;

create policy "Admins can update property images"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'property-images'
  and public.is_admin()
)
with check (
  bucket_id = 'property-images'
  and public.is_admin()
);

drop policy if exists "Admins can delete property images"
  on storage.objects;

create policy "Admins can delete property images"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'property-images'
  and public.is_admin()
);

commit;
