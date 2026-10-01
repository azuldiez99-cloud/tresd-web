import { cacheado, payload } from './cache'

/** Placas marcadas como destacadas y disponibles, en el orden del catálogo (adelanto del home). */
export const getPlacasDestacadas = cacheado(
  async (limite: number) =>
    (
      await (
        await payload()
      ).find({
        collection: 'materiales',
        where: { and: [{ destacado: { equals: true } }, { disponible: { not_equals: false } }] },
        sort: '_order',
        limit: limite,
        depth: 1,
      })
    ).docs,
  'placas-destacadas',
  ['materiales', 'media'],
)

/** El catálogo completo: placas disponibles, en el orden de /admin, con familia, acabado e imágenes. */
export const getCatalogo = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'materiales',
        where: { disponible: { not_equals: false } },
        sort: '_order',
        depth: 1,
        limit: 1000,
        pagination: false,
        select: {
          nombre: true,
          slug: true,
          codigo: true,
          marca: true,
          linea: true,
          estilos: true,
          resistenteHumedad: true,
          combinaciones: true,
          familia: true,
          tono: true,
          acabado: true,
          descripcion: true,
          imagenTextura: true,
          imagenAmbiente: true,
          colorReferencia: true,
          formato: true,
          espesores: true,
          destacado: true,
          esPlaceholder: true,
        },
        populate: {
          categoriasMaterial: { nombre: true, slug: true },
          acabadosMaterial: { nombre: true },
          lineasMaterial: { nombre: true, slug: true },
          // "Combina con": solo el slug; la ficha la resuelve con las placas ya cargadas.
          materiales: { slug: true },
        },
      })
    ).docs,
  'catalogo',
  ['materiales', 'media'],
)

/** Líneas del catálogo (una sección de /materiales cada una), en el orden de /admin. */
export const getLineas = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'lineasMaterial',
        sort: '_order',
        depth: 0,
        limit: 100,
        select: { nombre: true, slug: true, bajada: true },
      })
    ).docs,
  'lineas',
  // Las líneas revalidan con el tag de materiales (src/collections/LineasMaterial.ts).
  ['materiales'],
)

/** Tipologías publicadas con sus placas sugeridas (para "Usala en cocinas…" en la ficha). */
export const getUsosDePlacas = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'tipologias',
        overrideAccess: false,
        sort: '_order',
        depth: 0,
        limit: 50,
        select: { nombre: true, slug: true, materialesSugeridos: true },
      })
    ).docs,
  'usos-placas',
  ['tipologias'],
)

/** Placas disponibles con lo que necesita el muestrario del home: foto, código, línea y RH. */
export const getPlacasMuestrario = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'materiales',
        where: { disponible: { not_equals: false } },
        sort: '_order',
        depth: 1,
        limit: 1000,
        pagination: false,
        select: {
          nombre: true,
          slug: true,
          codigo: true,
          linea: true,
          resistenteHumedad: true,
          imagenTextura: true,
          colorReferencia: true,
        },
        populate: { lineasMaterial: { nombre: true } },
      })
    ).docs,
  'placas-muestrario',
  ['materiales', 'media'],
)

/** Placas disponibles para el formulario del servicio de taller (D-050): nombre, slug y línea. */
export const getPlacasParaPedido = cacheado(
  async () =>
    (
      await (
        await payload()
      ).find({
        collection: 'materiales',
        where: { disponible: { not_equals: false } },
        sort: '_order',
        depth: 1,
        limit: 1000,
        pagination: false,
        select: { nombre: true, slug: true, linea: true },
        populate: { lineasMaterial: { nombre: true } },
      })
    ).docs,
  'placas-pedido',
  ['materiales'],
)
