-- =========================================================
-- Proyecto Inmobiliaria — Datos iniciales
-- Etapa 7: 10 propiedades de ejemplo (9 disponibles y 1 vendida)
--
-- Ejecutar después del esquema, en Supabase:
-- Dashboard > SQL Editor > New query > pegar y Run.
-- =========================================================

begin;

insert into public.properties (
  id, slug, title, description, operation, property_type, price, currency,
  location, city, bedrooms, bathrooms, area, images, amenities, status,
  featured, created_at
)
values
  (
    1, 'villa-con-piscina-solanas', 'Villa con piscina y jardín', 'Villa de líneas contemporáneas con amplios ventanales, piscina y jardín consolidado. Se encuentra en un entorno tranquilo de Solanas, a pocos minutos de las playas y de Punta del Este.',
    'venta', 'casa', 19500000, 'UYU',
    'Solanas, Maldonado', 'Maldonado', 4, 3, 280,
    array['/images/villa-piscina.jpg', '/images/casa-jardin.jpg', '/images/hero.jpg'], array['Piscina', 'Jardín', 'Terraza', 'Garaje', 'Calefacción'], 'disponible', true,
    '2026-11-20'
  ),
  (
    2, 'apartamento-luminoso-centro', 'Apartamento luminoso en el centro', 'Apartamento de dos dormitorios, muy luminoso y bien distribuido. Está en el Centro de Montevideo, cerca de transporte, comercios y servicios.',
    'alquiler', 'apartamento', 45000, 'UYU',
    'Centro, Montevideo', 'Montevideo', 2, 2, 95,
    array['/images/apartamento.jpg', '/images/estudio.jpg', '/images/loft.jpg'], array['Ascensor', 'Portería', 'Balcón', 'Amueblado'], 'disponible', true,
    '2026-11-18'
  ),
  (
    3, 'casa-moderna-con-jardin', 'Casa moderna con jardín', 'Casa moderna con jardín y espacios abiertos, pensada para la vida familiar. Ubicada en Carrasco, combina tranquilidad residencial con fácil acceso a la ciudad.',
    'venta', 'casa', 17800000, 'UYU',
    'Carrasco, Montevideo', 'Montevideo', 4, 3, 220,
    array['/images/casa-jardin.jpg', '/images/villa-piscina.jpg', '/images/casa-blanca.jpg'], array['Jardín', 'Garaje', 'Parrillero', 'Calefacción'], 'disponible', true,
    '2026-11-15'
  ),
  (
    4, 'atico-con-terraza-pocitos', 'Ático con terraza y vistas', 'Ático con terraza propia y vistas despejadas. Tres dormitorios, ambientes amplios y una ubicación privilegiada en Pocitos.',
    'venta', 'atico', 16200000, 'UYU',
    'Pocitos, Montevideo', 'Montevideo', 3, 2, 120,
    array['/images/atico-terraza.jpg', '/images/piso-salon.jpg', '/images/apartamento.jpg'], array['Terraza', 'Vista despejada', 'Ascensor', 'Aire acondicionado'], 'disponible', false,
    '2026-11-12'
  ),
  (
    5, 'estudio-acogedor-parque-rodo', 'Estudio acogedor junto al centro', 'Estudio funcional y amueblado, ideal para una persona o pareja. A pasos del Parque Rodó, la rambla y los principales servicios.',
    'alquiler', 'apartamento', 26500, 'UYU',
    'Parque Rodó, Montevideo', 'Montevideo', 1, 1, 45,
    array['/images/estudio.jpg', '/images/apartamento.jpg', '/images/loft.jpg'], array['Amueblado', 'Ascensor', 'Cocina equipada'], 'disponible', false,
    '2026-11-10'
  ),
  (
    6, 'duplex-familiar-buceo', 'Dúplex familiar en Buceo', 'Dúplex familiar de tres dormitorios con patio y espacio de parrillero. Se ubica en Buceo, cerca de la rambla y de zona comercial.',
    'venta', 'duplex', 12400000, 'UYU',
    'Buceo, Montevideo', 'Montevideo', 3, 2, 150,
    array['/images/duplex.jpg', '/images/piso-salon.jpg', '/images/casa-jardin.jpg'], array['Patio', 'Garaje', 'Parrillero'], 'disponible', false,
    '2026-11-08'
  ),
  (
    7, 'piso-reformado-ciudad-vieja', 'Piso reformado en Ciudad Vieja', 'Piso reformado en el corazón de la Ciudad Vieja. Conserva el encanto del casco histórico con comodidades actuales.',
    'venta', 'apartamento', 14900000, 'UYU',
    'Ciudad Vieja, Montevideo', 'Montevideo', 3, 2, 105,
    array['/images/piso-salon.jpg', '/images/atico-terraza.jpg', '/images/apartamento.jpg'], array['Reformado', 'Balcón', 'Ascensor'], 'disponible', false,
    '2026-11-05'
  ),
  (
    8, 'casa-adosada-ciudad-de-la-costa', 'Casa adosada con jardín', 'Casa adosada con jardín, parrillero y garaje. Pensada para familias que buscan tranquilidad sin alejarse de los servicios.',
    'alquiler', 'casa', 65000, 'UYU',
    'Ciudad de la Costa, Canelones', 'Canelones', 4, 3, 200,
    array['/images/chalet.jpg', '/images/casa-jardin.jpg', '/images/hero.jpg'], array['Jardín', 'Parrillero', 'Garaje'], 'disponible', false,
    '2026-11-02'
  ),
  (
    9, 'loft-con-altillo-punta-carretas', 'Loft con altillo y mucha luz', 'Loft con altillo, mucha luz natural y ambientes integrados. En Punta Carretas, cerca de la rambla y de todo lo necesario.',
    'alquiler', 'apartamento', 52000, 'UYU',
    'Punta Carretas, Montevideo', 'Montevideo', 1, 1, 70,
    array['/images/loft.jpg', '/images/estudio.jpg', '/images/apartamento.jpg'], array['Altillo', 'Luminoso', 'Ascensor'], 'disponible', false,
    '2026-10-28'
  ),
  (
    10, 'chalet-familiar-punta-del-este', 'Chalet familiar con piscina', 'Chalet familiar con piscina, jardín y amplios espacios comunes. A minutos de las playas de Punta del Este.',
    'venta', 'casa', 21000000, 'UYU',
    'Punta del Este, Maldonado', 'Maldonado', 5, 4, 320,
    array['/images/casa-blanca.jpg', '/images/villa-piscina.jpg', '/images/casa-jardin.jpg'], array['Piscina', 'Jardín', 'Garaje', 'Seguridad'], 'vendida', false,
    '2026-10-20'
  )
on conflict (slug) do nothing;

-- Deja el contador listo para la próxima propiedad que se cree.
select setval(
  pg_get_serial_sequence('public.properties', 'id'),
  (select max(id) from public.properties),
  true
);

commit;
