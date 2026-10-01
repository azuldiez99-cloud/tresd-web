import { readFile } from 'node:fs/promises'
import path from 'node:path'

import config from '@payload-config'
import { getPayload, type CollectionSlug, type Payload } from 'payload'

import type { Home } from '@/payload-types'

import { slugify } from '@/fields'
import {
  CATEGORIAS,
  FAQ_COMUNES,
  GUIAS,
  IMAGENES,
  LINEAS,
  PLACAS_DESTACADAS,
  PLACAS_SUGERIDAS,
  PROYECTOS,
  SEO,
  SEO_HOME,
  TIPOLOGIAS,
  ZONA,
  type ClaveImagen,
} from './datos'
import { cta, interno, richText, ruta } from './helpers'
import {
  CARPETA_FAPLAC,
  colorYTono,
  leerCatalogoFaplac,
  leerMuestrario,
  tonoDeLaDescripcion,
  type PlacaFaplac,
} from './faplac'
import { placeholderTecnico } from './imagenes'
import { logosDeMarca } from './logos'

/**
 * Seed de contenido de ejemplo (`pnpm seed`) — docs/05 §8, D-026.
 *
 * - Idempotente por clave estable (slug o nombre de archivo): crea lo que falta y actualiza solo
 *   lo marcado con esPlaceholder. Nunca toca contenido real ni cambia IDs.
 * - Globals: solo si están vacíos. `pnpm seed globales` los sobrescribe.
 * - `pnpm seed limpiar` borra todo el contenido de ejemplo (antes de lanzar, D-019).
 *
 * `payload run` solo reenvía argumentos posicionales (descarta los que empiezan con --).
 */

const args = process.argv.slice(2).map((a) => a.replace(/^--/, ''))
const LIMPIAR = args.includes('limpiar')
const FORZAR_GLOBALES = args.includes('globales')

const payload: Payload = await getPayload({ config })
const context = { disableRevalidate: true }
const log = (msg: string) => payload.logger.info(`seed · ${msg}`)

type DocBase = { id: number; esPlaceholder?: boolean | null }

async function buscar(
  collection: CollectionSlug,
  campo: string,
  valor: string,
): Promise<DocBase | undefined> {
  const { docs } = await payload.find({
    collection,
    where: { [campo]: { equals: valor } },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
  })
  return docs[0] as DocBase | undefined
}

/** Devuelve el id a usar, o null si existe contenido real con esa clave (no se toca). */
function decidir(existente: DocBase | undefined, clave: string): 'crear' | 'actualizar' | number {
  if (!existente) return 'crear'
  if (existente.esPlaceholder === false) {
    log(`"${clave}" es contenido real: no se modifica`)
    return existente.id
  }
  return 'actualizar'
}

// ── Limpieza ──

if (LIMPIAR) {
  const colecciones: CollectionSlug[] = [
    'guias',
    'proyectos',
    'tipologias',
    'paginas',
    'materiales',
    'media',
  ]
  for (const collection of colecciones) {
    const { docs } = await payload.delete({
      collection,
      where: { esPlaceholder: { equals: true } },
      context,
      overrideAccess: true,
    })
    log(`${collection}: ${docs.length} documentos de ejemplo borrados`)
  }
  log(
    'Limpieza terminada. Revisá los globals (Home, Navegación, Footer): pueden apuntar a contenido borrado.',
  )
  process.exit(0)
}

// ── Media ──

const media: Partial<Record<ClaveImagen, number>> = {}

async function subirImagen(clave: ClaveImagen): Promise<number> {
  const p = IMAGENES[clave]
  const existente = await buscar('media', 'filename', p.archivo)
  if (existente) return existente.id
  const data = await placeholderTecnico(p)
  const doc = await payload.create({
    collection: 'media',
    data: { alt: p.alt, tipoOrigen: 'generada', esPlaceholder: true },
    file: { data, mimetype: 'image/png', name: p.archivo, size: data.length },
    context,
  })
  return doc.id
}

for (const clave of Object.keys(IMAGENES) as ClaveImagen[]) media[clave] = await subirImagen(clave)
const m = (clave: ClaveImagen): number => {
  const id = media[clave]
  if (!id) throw new Error(`Falta la imagen ${clave}`)
  return id
}
log(`imágenes placeholder: ${Object.keys(media).length}`)

// ── Catálogo ──

const categorias: Record<string, number> = {}
for (const c of CATEGORIAS) {
  const existente = await buscar('categoriasMaterial', 'slug', c.slug)
  categorias[c.slug] = existente
    ? existente.id
    : (await payload.create({ collection: 'categoriasMaterial', data: c, context })).id
}

const catalogo = await leerCatalogoFaplac()

const acabados: Record<string, number> = {}
for (const nombre of new Set(catalogo.map((p) => p.acabado))) {
  const slug = slugify(nombre)
  const existente = await buscar('acabadosMaterial', 'slug', slug)
  acabados[nombre] = existente
    ? existente.id
    : (await payload.create({ collection: 'acabadosMaterial', data: { nombre, slug }, context })).id
}

/**
 * Foto de la placa en la biblioteca. Si en `faplac-web/imagenes/` se reemplaza por la oficial con
 * el mismo nombre (LEEME del catálogo), el próximo seed actualiza el archivo sin cambiar el id.
 */
async function subirFotoPlaca(p: PlacaFaplac, data: Buffer): Promise<number> {
  const archivo = `faplac-${p.slug}.jpg`
  const file = { data, mimetype: 'image/jpeg', name: archivo, size: data.length }
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { equals: archivo } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  const existente = docs[0]
  if (existente) {
    if (existente.filesize !== data.length)
      await payload.update({ collection: 'media', id: existente.id, data: {}, file, context })
    return existente.id
  }
  const alt = p.imagen?.generada
    ? `Muestra de color de la placa ${p.nombre}, línea ${p.linea} de Faplac`
    : `Textura de la placa ${p.nombre}, línea ${p.linea} de Faplac`
  return (
    await payload.create({
      collection: 'media',
      // Foto del catálogo del fabricante (stock). Los unicolores sin foto: muestra de color generada.
      data: { alt, tipoOrigen: p.imagen?.generada ? 'generada' : 'stock', esPlaceholder: false },
      file,
      context,
    })
  ).id
}

// Líneas (secciones de /materiales, D-048): se crean si faltan; los textos se editan en /admin.
const lineas: Record<string, number> = {}
for (const l of LINEAS) {
  const slug = slugify(l.nombre)
  const existente = await buscar('lineasMaterial', 'slug', slug)
  lineas[l.nombre] = existente
    ? existente.id
    : (await payload.create({ collection: 'lineasMaterial', data: { ...l, slug }, context })).id
}

// El catálogo real es contenido real (esPlaceholder: false): se crea si falta y después se edita
// en /admin; el seed solo refresca las fotos. Sin foto (Blanco Nature) se publica sin textura: la
// página muestra "Imagen próximamente".
const placas: Record<string, number> = {}
const sinFoto: string[] = []
for (const p of catalogo) {
  const foto = p.imagen ? await readFile(path.join(CARPETA_FAPLAC, p.imagen.ruta)) : null
  const imagen = foto ? await subirFotoPlaca(p, foto) : null
  if (!foto) sinFoto.push(p.nombre)
  const existente = await buscar('materiales', 'slug', p.slug)
  if (existente) {
    placas[p.slug] = existente.id
    continue
  }
  const familia = categorias[slugify(p.familia)]
  if (!familia) throw new Error(`Familia inexistente: ${p.familia}`)
  const deLaFoto = foto ? await colorYTono(foto) : null
  // Sin foto ni tono en la ficha no hay de dónde sacarlo: "medio" y se corrige en /admin.
  const tono = tonoDeLaDescripcion(p.primeraOracion) ?? deLaFoto?.tono ?? 'medio'
  const notas = !p.imagen
    ? 'El catálogo Faplac 2026 no trae foto: cargar la textura cuando esté.'
    : p.imagen.generada
      ? 'Muestra de color generada a partir del catálogo Faplac 2026: reemplazar por la foto oficial.'
      : 'Foto del catálogo Faplac 2026.'
  placas[p.slug] = (
    await payload.create({
      collection: 'materiales',
      data: {
        nombre: p.nombre,
        slug: p.slug,
        codigo: p.codigo,
        marca: 'Faplac',
        linea: lineas[p.linea],
        familia,
        tono,
        acabado: acabados[p.acabado],
        imagenTextura: imagen,
        descripcion: p.descripcion,
        estilos: p.estilos,
        colorReferencia: deLaFoto?.color,
        disponible: true,
        resistenteHumedad: p.resistenteHumedad,
        destacado: PLACAS_DESTACADAS.includes(p.slug),
        notas: `${notas} Color de referencia calculado de la foto; tono según la ficha o, si no lo dice, la foto.`,
        esPlaceholder: false,
      },
      context,
    })
  ).id
}
if (sinFoto.length) log(`sin foto (se publican con "Imagen próximamente"): ${sinFoto.join(', ')}`)

// Línea, estilos y "Combina con…" (este necesita todas las placas creadas): solo se completan si
// están vacíos, así no pisan lo que se edite en /admin.
let completadas = 0
for (const p of catalogo) {
  const id = placas[p.slug]
  if (!id) continue
  const actual = await payload.findByID({ collection: 'materiales', id, depth: 0 })
  const combinaciones = p.combinaciones.map((s) => placas[s]).filter((c): c is number => !!c)
  const data = {
    ...(!actual.linea && lineas[p.linea] ? { linea: lineas[p.linea] } : {}),
    ...(!actual.estilos?.length && p.estilos.length ? { estilos: p.estilos } : {}),
    ...(!actual.combinaciones?.length && combinaciones.length ? { combinaciones } : {}),
  }
  if (!Object.keys(data).length) continue
  await payload.update({ collection: 'materiales', id, data, context })
  completadas++
}
if (completadas) log(`línea, estilos y "Combina con" completados en ${completadas} placas`)

// Las placas de ejemplo (texturas generadas) quedan reemplazadas por el catálogo real.
const { docs: ejemplo } = await payload.delete({
  collection: 'materiales',
  where: { and: [{ esPlaceholder: { equals: true } }, { slug: { not_in: Object.keys(placas) } }] },
  context,
  overrideAccess: true,
})
if (ejemplo.length) {
  await payload.delete({
    collection: 'media',
    where: { filename: { like: 'seed-placa-' } },
    context,
    overrideAccess: true,
  })
  log(`placas de ejemplo borradas: ${ejemplo.length}`)
}

// Familias y acabados que ya no usa ninguna placa (los de ejemplo): fuera, para no dejar filtros vacíos.
for (const [collection, campo, vigentes] of [
  ['categoriasMaterial', 'familia', Object.values(categorias)],
  ['acabadosMaterial', 'acabado', Object.values(acabados)],
] as const) {
  const { docs } = await payload.find({
    collection,
    where: { id: { not_in: vigentes } },
    depth: 0,
    limit: 100,
    overrideAccess: true,
  })
  for (const d of docs) {
    const { totalDocs } = await payload.count({
      collection: 'materiales',
      where: { [campo]: { equals: d.id } },
      overrideAccess: true,
    })
    if (totalDocs === 0)
      await payload.delete({ collection, id: d.id, context, overrideAccess: true })
    else log(`"${d.nombre}" sigue en uso: no se borra`)
  }
}
log(
  `catálogo Faplac: ${CATEGORIAS.length} familias, ${Object.keys(acabados).length} acabados, ${Object.keys(placas).length} placas`,
)

const placasPor = (slugs: string[]): number[] =>
  slugs.map((s) => placas[s]).filter((id): id is number => Boolean(id))

// Muestrario animado (Paso 5.2d): filas en el orden de faplac-web/muestrario.json. Los números del
// titular y de la línea de datos se completan con el catálogo publicado.
const ORDEN_MUESTRARIO = await leerMuestrario()
type BloqueMuestrario = Extract<NonNullable<Home['layout']>[number], { blockType: 'muestrario' }>
const muestrario = (
  tema: BloqueMuestrario['tema'],
  textos: { titular: string; texto: string } = {
    titular: 'Más de {decena} diseños para tu mueble',
    texto: 'Maderas, piedras, textiles y lisos de Faplac. Elegí el que mejor va con tu espacio.',
  },
): BloqueMuestrario => ({
  blockType: 'muestrario',
  tema,
  eyebrow: 'Materiales',
  ...textos,
  fila1: placasPor(ORDEN_MUESTRARIO.fila1),
  fila2: placasPor(ORDEN_MUESTRARIO.fila2),
  datos: '{total} diseños · {lineas} líneas · {rh} resistentes a la humedad',
  cta: cta('Explorá los materiales', { link: ruta('/materiales') }),
})

// Servicio de taller (Paso 5.7, D-050): la línea "¿Sos carpintero?" del bloque Fabricación propia.
const accesoTaller = {
  texto: '¿Sos carpintero?',
  cta: cta('Usá nuestro taller', {
    link: ruta('/servicio-de-taller'),
    variante: 'secundario',
    idTracking: 'fabricacion-taller',
  }),
}

// ── Tipologías ──

const tipologias: Record<string, number> = {}
for (const t of TIPOLOGIAS) {
  const data = {
    nombre: t.nombre,
    slug: t.slug,
    titular: t.titular,
    resumen: t.resumen,
    imagenPortada: m(t.portada),
    galeria: t.galeria.map(m),
    materialesSugeridos: placasPor(PLACAS_SUGERIDAS),
    preguntasFrecuentes: FAQ_COMUNES,
    cta: cta(t.cta, { accion: 'presupuesto', idTracking: `tipologia-${t.slug}` }),
    esPlaceholder: true,
    _status: 'published' as const,
  }
  const existente = await buscar('tipologias', 'slug', t.slug)
  const accion = decidir(existente, t.nombre)
  if (typeof accion === 'number') tipologias[t.slug] = accion
  else if (accion === 'crear')
    tipologias[t.slug] = (await payload.create({ collection: 'tipologias', data, context })).id
  else
    tipologias[t.slug] = (
      await payload.update({ collection: 'tipologias', id: existente!.id, data, context })
    ).id
}
const tip = (slug: string): number => {
  const id = tipologias[slug]
  if (!id) throw new Error(`Tipología inexistente: ${slug}`)
  return id
}

// ── Proyectos ──

const proyectos: Record<string, number> = {}
for (const p of PROYECTOS) {
  const data = {
    titulo: p.titulo,
    slug: p.slug,
    tipo: p.tipo,
    unidades: p.unidades,
    alcance: p.alcance,
    resumen: p.resumen,
    esConceptual: true,
    portada: m(p.portada),
    galeria: p.galeria.map((g) => ({ imagen: m(g.imagen), ambiente: g.ambiente })),
    tipologias: p.tipologias.map(tip),
    destacado: Boolean(p.destacado),
    contenido: p.relato
      ? [{ blockType: 'textoRico' as const, tema: 'lino' as const, contenido: richText(p.relato) }]
      : [],
    esPlaceholder: true,
    _status: 'published' as const,
  }
  const existente = await buscar('proyectos', 'slug', p.slug)
  const accion = decidir(existente, p.titulo)
  if (typeof accion === 'number') proyectos[p.slug] = accion
  else if (accion === 'crear')
    proyectos[p.slug] = (await payload.create({ collection: 'proyectos', data, context })).id
  else
    proyectos[p.slug] = (
      await payload.update({ collection: 'proyectos', id: existente!.id, data, context })
    ).id
}
log(`${TIPOLOGIAS.length} tipologías y ${PROYECTOS.length} proyectos`)

// Relaciones que necesitan que ya existan los dos lados.
for (const t of TIPOLOGIAS) {
  const id = tipologias[t.slug]!
  const actual = await buscar('tipologias', 'slug', t.slug)
  if (actual?.esPlaceholder === false) continue
  await payload.update({
    collection: 'tipologias',
    id,
    data: {
      tipologiasAfines: t.afines.map(tip),
      proyectosRelacionados: PROYECTOS.filter((p) => p.tipologias.includes(t.slug)).map(
        (p) => proyectos[p.slug]!,
      ),
      _status: 'published',
    },
    context,
  })
}

// ── Guías (Paso 5.4) ──

for (const g of GUIAS) {
  const data = {
    titulo: g.titulo,
    slug: g.slug,
    resumen: g.resumen,
    portada: m(g.portada),
    contenido: g.contenido.map((b) =>
      b.tipo === 'texto'
        ? { blockType: 'guiaTexto' as const, contenido: richText(b.parrafos) }
        : b.tipo === 'medidas'
          ? {
              blockType: 'guiaMedidas' as const,
              titular: b.titular,
              filas: b.filas.map(([concepto, medida]) => ({ concepto, medida })),
              nota: b.nota,
            }
          : { blockType: 'guiaImagen' as const, imagen: m(b.imagen), epigrafe: b.epigrafe },
    ),
    tipologiasRelacionadas: g.tipologias.map(tip),
    esPlaceholder: true,
    _status: 'published' as const,
  }
  const existente = await buscar('guias', 'slug', g.slug)
  const accion = decidir(existente, g.titulo)
  if (accion === 'crear') await payload.create({ collection: 'guias', data, context })
  else if (accion === 'actualizar')
    await payload.update({ collection: 'guias', id: existente!.id, data, context })
}
log(`${GUIAS.length} guías`)

// ── Páginas ──

const PAGINAS = [
  {
    // Guías (/guias, Paso 5.4): título, bajada y cierre. El listado sale de la colección.
    titulo: 'Guías',
    slug: 'guias',
    bajada:
      'Lo que conviene saber antes de encargar un mueble a medida: medidas de referencia, materiales y decisiones que vale la pena tomar con tiempo.',
    layout: [
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Tenés un proyecto en mente? Contanos qué necesitás.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'guias-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Catálogo de materiales (/materiales, Paso 3.4): título, bajada y cierre. Las placas salen de la colección.
    titulo: 'Materiales',
    slug: 'materiales',
    bajada:
      'Elegí la placa con tiempo: recorré el catálogo línea por línea, mirá cada textura de cerca y consultanos por la que te guste.',
    layout: [
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Ya elegiste la placa? Contanos qué querés hacer con ella.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'materiales-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Listado de proyectos (/proyectos, Paso 3.3): título, bajada y cierre. El listado sale de la colección.
    titulo: 'Proyectos',
    slug: 'proyectos',
    bajada:
      'Lo que diseñamos, fabricamos e instalamos: desde una cocina hasta el mobiliario de un edificio de 85 departamentos.',
    layout: [
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Tenés un proyecto? Contanos qué necesitás.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'proyectos-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Hub de tipologías (/muebles-a-medida, Paso 3.1): el H1 no repite el del home (docs/06 §1.2).
    titulo: 'Muebles a medida',
    slug: 'muebles-a-medida',
    bajada:
      'Cocinas, placares, vanitorys, dormitorios, living y oficinas: los diseñamos para tu espacio, los fabricamos en nuestro taller de Plottier y los instala nuestro equipo.',
    layout: [
      {
        blockType: 'queFabricamos' as const,
        tema: 'crema' as const,
        titular: 'Elegí qué necesitás',
        tipologias: TIPOLOGIAS.map((t) => tip(t.slug)),
        tarjetaObras: {
          titulo: 'Obras de múltiples unidades',
          imagen: m('edificio'),
          cta: cta('Cotizá tu obra', { link: ruta('/constructoras'), variante: 'secundario' }),
        },
        variante: 'mosaico' as const,
      },
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Ya sabés qué necesitás? Pedinos un presupuesto.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'hub-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Landing B2B (Paso 3.2, docs/06 §6). Solo afirmaciones confirmadas (docs/01 §3.3 y §3.6):
    // nada de plazos (PH-019) ni de unidad modelo o cronograma (PH-045) hasta que TRES D los confirme.
    titulo: 'Mobiliario para obras de múltiples unidades',
    slug: 'constructoras',
    bajada:
      'Nos hacemos cargo del mobiliario de tu obra: cocinas, vanitorys y placares fabricados en nuestro taller e instalados por nuestro equipo.',
    layout: [
      {
        blockType: 'queFabricamos' as const,
        tema: 'lino' as const,
        titular: 'Qué resolvemos en una obra',
        tipologias: ['cocinas', 'placares', 'banos'].map(tip),
        variante: 'tira' as const,
      },
      {
        blockType: 'quienesSomos' as const,
        tema: 'crema' as const,
        eyebrow: 'Capacidad',
        titular: 'Un mismo estándar en cada unidad.',
        texto:
          'Fabricamos en nuestro taller de Plottier, con seccionadora, CNC y pegadora de cantos. Así controlamos el corte, los cantos y la terminación de cada módulo, en una unidad o en todo el edificio.',
        imagenes: [m('tallerCorte'), m('detalleCantos')],
        puntos: [
          {
            titulo: 'Fabricación propia',
            frase: 'Seccionadora, CNC y pegadora de cantos en Plottier.',
          },
          {
            titulo: 'Cómputo por tipología',
            frase: 'Te entregamos el cómputo de mobiliario por tipología de unidad.',
          },
          { titulo: 'Instalación propia', frase: 'Instala nuestro equipo, unidad por unidad.' },
          {
            titulo: 'Un solo responsable',
            frase: 'Si la obra no coincide con el plano, adaptamos la solución.',
          },
        ],
        cta: cta('Conocé el taller', { link: ruta('/fabricacion'), variante: 'secundario' }),
      },
      {
        blockType: 'proyectoDestacado' as const,
        tema: 'carbon' as const,
        proyecto: proyectos['edificio-85-departamentos']!,
        titular: 'Un proyecto. 85 departamentos. Un mismo estándar.',
        bajada:
          'Cocinas, vanitorys, placares y parte del equipamiento de oficinas, fabricados en serie e instalados por nuestro equipo para una constructora.',
        imagenesSeleccionadas: [
          m('edificio'),
          m('cocina'),
          m('bano'),
          m('placard'),
          m('detalleCantos'),
        ],
        ctaPrimario: cta('Mirá el caso completo', {
          link: interno('proyectos', proyectos['edificio-85-departamentos']!),
          variante: 'secundario',
        }),
      },
      {
        blockType: 'proceso' as const,
        tema: 'crema' as const,
        titular: 'Cómo trabajamos con obras.',
        pasos: [
          {
            titulo: 'Relevamos la obra',
            frase: 'Revisamos los planos y medimos en obra.',
            imagen: m('edificio'),
          },
          {
            titulo: 'Calculamos por tipología',
            frase: 'Te pasamos el cómputo y el presupuesto por tipo de unidad.',
            imagen: m('detalleInterior'),
          },
          {
            titulo: 'Fabricamos en el taller',
            frase: 'Cortamos, canteamos y armamos cada módulo en Plottier.',
            imagen: m('tallerCorte'),
          },
          {
            titulo: 'Instalamos unidad por unidad',
            frase: 'Coloca nuestro propio equipo.',
            imagen: m('instalacion'),
          },
          {
            titulo: 'Coordinamos lo que rodea al mueble',
            frase: 'Mesadas, pintura y conexiones, sin sumar proveedores.',
            imagen: m('cocina'),
          },
        ],
      },
      muestrario('lino', {
        titular: 'Placas Faplac, con muestras.',
        texto: 'Elegí las terminaciones con muestras en la mano, antes de fabricar.',
      }),
      {
        blockType: 'formularioObra' as const,
        tema: 'crema' as const,
        idAncla: 'cotizar',
        titular: 'Cotizá tu obra',
        texto:
          'Contanos cuántas unidades tiene y qué lleva cada una. Si tenés planos, adjuntalos: con eso preparamos el cómputo por tipología.',
      },
    ],
  },
  {
    // Arquitectos y estudios (/arquitectos, Paso 5.6, D-044): mensaje y apoyos de docs/01 §3.3,
    // todos confirmados (PH-043; Faplac, Häfele y Grupo Euro se pueden nombrar, usuaria 2026-09-27).
    titulo: 'Muebles a medida para arquitectos',
    slug: 'arquitectos',
    bajada:
      'Tu diseño, fabricado con el detalle que especificaste: placas Faplac, herrajes Häfele y Grupo Euro, y un render para aprobar antes de fabricar.',
    layout: [
      {
        blockType: 'quienesSomos' as const,
        tema: 'lino' as const,
        eyebrow: 'Del plano al taller',
        titular: 'El detalle se resuelve en taller, no en obra.',
        texto:
          'Leemos tus planos con vos y definimos encuentros, cantos y herrajes antes de cortar la primera placa. Si en obra algo no coincide con el plano, adaptamos la solución y te consultamos.',
        imagenes: [m('tallerCnc'), m('detalleCantos'), m('detalleInterior')],
        puntos: [
          {
            titulo: 'Render antes de fabricar',
            frase: 'Aprobás el diseño, vos o tu cliente, antes de que empecemos.',
          },
          {
            titulo: 'Placas Faplac',
            frase: 'Con muestras de material para elegir con la luz del lugar.',
          },
          {
            titulo: 'Herrajes Häfele y Grupo Euro',
            frase: 'Bisagras, correderas y sistemas de marcas reconocidas.',
          },
          {
            titulo: 'Fabricación propia',
            frase: 'Seccionadora, CNC y pegadora de cantos en Plottier.',
          },
        ],
        cta: cta('Conocé el taller', { link: ruta('/fabricacion'), variante: 'secundario' }),
      },
      {
        blockType: 'galeria' as const,
        tema: 'crema' as const,
        titular: 'Las terminaciones, de cerca.',
        imagenes: [
          m('detalleCantos'),
          m('tallerTerminacion'),
          m('detalleInterior'),
          m('tallerCantos'),
        ],
      },
      {
        blockType: 'proceso' as const,
        tema: 'lino' as const,
        titular: 'Cómo trabajamos con estudios.',
        pasos: [
          {
            titulo: 'Revisamos tus planos',
            frase: 'Los leemos con vos y medimos en obra, sin costo.',
            imagen: m('edificio'),
          },
          {
            titulo: 'Resolvemos el detalle',
            frase: 'Encuentros, cantos y herrajes, definidos antes de fabricar.',
            imagen: m('detalleCantos'),
          },
          {
            titulo: 'Te mostramos el render',
            frase: 'Lo aprueban vos o tu cliente antes de cortar una placa.',
            imagen: m('cocina'),
          },
          {
            titulo: 'Fabricamos en el taller',
            frase: 'Cada módulo se corta, se cantea y se arma en Plottier.',
            imagen: m('tallerCorte'),
          },
          {
            titulo: 'Instalamos y coordinamos',
            frase: 'Coloca nuestro equipo y coordinamos mesadas, pintura y conexiones.',
            imagen: m('instalacion'),
          },
        ],
      },
      muestrario('crema', {
        titular: 'Placas Faplac, con muestras.',
        texto:
          'Recorré el catálogo línea por línea y pedinos las muestras para definir las terminaciones con tu cliente.',
      }),
      {
        blockType: 'queFabricamos' as const,
        tema: 'carbon' as const,
        titular: 'Lo que fabricamos para tus proyectos',
        tipologias: TIPOLOGIAS.map((t) => tip(t.slug)),
        variante: 'tira' as const,
      },
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Tenés un proyecto en el tablero? Contanos qué necesitás.',
        ctaPrimario: cta('Consultá tu proyecto', {
          accion: 'presupuesto',
          idTracking: 'arquitectos-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Servicio de taller (/servicio-de-taller, Paso 5.7, D-050): para carpinteros y profesionales
    // que tienen su despiece. Confirmado: CNC y perforadora múltiple, placas del catálogo y sin pedido
    // mínimo (usuaria, 2026-10-01). Precios, plazos, espesores de canto, formatos de archivo y
    // retiro o envío no se afirman hasta tenerlos (PH-047 a PH-051).
    titulo: 'Corte de placas a medida, pegado de canto y perforado',
    slug: 'servicio-de-taller',
    bajada:
      'Nuestro taller, a disposición de tu proyecto. Mandanos tu despiece y te entregamos las piezas listas para armar.',
    ctaEncabezado: cta('Enviá tu despiece', {
      link: ruta('/servicio-de-taller#pedir'),
      idTracking: 'taller-despiece',
    }),
    whatsappEncabezado: true,
    layout: [
      {
        blockType: 'fabricacion' as const,
        tema: 'nogal' as const,
        titular: 'Lo que hacemos con tu despiece.',
        texto:
          'Cortamos tus placas de melamina con la misma maquinaria con la que fabricamos nuestros muebles, en nuestro taller de Plottier.',
        capacidades: [
          {
            nombre: 'Corte a medida',
            frase: 'Cada pieza, cortada a escuadra en la seccionadora según tu lista.',
            imagen: m('tallerCorte'),
          },
          {
            nombre: 'Pegado de canto',
            frase: 'La pegadora de cantos cierra los lados que nos indiques.',
            imagen: m('tallerCantos'),
          },
          {
            nombre: 'Mecanizado CNC',
            frase: 'Ranuras, rebajes y formas que una sierra no resuelve.',
            imagen: m('tallerCnc'),
          },
          {
            nombre: 'Perforado múltiple',
            frase: 'Perforaciones para bisagras, correderas y uniones, todas a la misma medida.',
            imagen: m('tallerPerforado'),
          },
        ],
        cta: cta('Conocé el taller', { link: ruta('/fabricacion'), variante: 'secundario' }),
      },
      {
        blockType: 'proceso' as const,
        tema: 'crema' as const,
        titular: 'Cómo funciona.',
        pasos: [
          {
            titulo: 'Enviá tu despiece',
            frase:
              'Con las medidas, la placa y los lados con canto. Por el formulario o por WhatsApp.',
            imagen: m('tallerDespiece'),
          },
          {
            titulo: 'Revisamos y presupuestamos',
            frase: 'Si algo no cierra, te avisamos antes de cortar.',
            imagen: m('tallerPlacas'),
          },
          {
            titulo: 'Fabricamos en el taller',
            frase: 'Cortamos, pegamos el canto, mecanizamos y perforamos cada pieza.',
            imagen: m('tallerCorte'),
          },
          {
            titulo: 'Retirás o te lo enviamos',
            frase: 'Las piezas, listas para armar.',
            imagen: m('tallerPiezas'),
          },
        ],
      },
      {
        blockType: 'despiece' as const,
        tema: 'lino' as const,
        titular: 'Qué necesitamos de vos.',
        texto: 'Con estos datos revisamos tu despiece y te pasamos el presupuesto.',
        items: [
          {
            titulo: 'Las medidas',
            detalle: 'Largo y ancho de cada pieza, en milímetros, y cuántas de cada una.',
          },
          { titulo: 'La placa', detalle: 'Elegida de nuestro catálogo de placas Faplac.' },
          { titulo: 'El canto', detalle: 'Qué lados de cada pieza llevan canto.' },
          {
            titulo: 'Las perforaciones',
            detalle: 'Dónde van, o un plano con la posición de cada una.',
          },
          // PH-050: los formatos con los que trabaja TRES D.
          { titulo: 'El archivo', detalle: 'Formatos que trabajamos: (a definir por TRES D).' },
        ],
        ejemplo: {
          titulo: 'Ejemplo: bajo mesada de 60 cm',
          filas: [
            { pieza: 'Lateral', medidas: '720 × 560', cantidad: 2, canto: '1 lado largo' },
            { pieza: 'Base', medidas: '564 × 560', cantidad: 1, canto: '1 lado largo' },
            { pieza: 'Estante', medidas: '564 × 520', cantidad: 1, canto: '1 lado largo' },
            { pieza: 'Puerta', medidas: '716 × 297', cantidad: 2, canto: '4 lados' },
          ],
        },
      },
      muestrario('crema', {
        titular: 'Trabajamos con las placas de nuestro catálogo.',
        texto:
          'Elegí la placa para tu despiece entre más de {decena} diseños de Faplac. Si querés verla en persona, tenemos muestras.',
      }),
      {
        blockType: 'formularioTaller' as const,
        tema: 'lino' as const,
        idAncla: 'pedir',
        titular: 'Enviá tu despiece',
        texto: 'Adjuntá tu lista de corte y contanos qué placa usás. No hay pedido mínimo.',
        queSigue:
          'Revisamos tu despiece y te respondemos con el presupuesto. Si algo no cierra, te avisamos antes de cortar.',
      },
    ],
  },
  {
    // Nosotros (/nosotros, Paso 3.5, docs/06 §9): manifiesto, hechos, taller y zona. Solo lo
    // confirmado (docs/01 §3.3); año de inicio, equipo y sus fotos siguen en PH-011, PH-025 y PH-038.
    titulo: 'Diseñamos, fabricamos e instalamos.',
    slug: 'nosotros',
    bajada:
      'Somos TRES D, un taller de Plottier, Neuquén, que hace muebles a medida en melamina para casas, departamentos, oficinas y edificios.',
    layout: [
      {
        blockType: 'imagenCompleta' as const,
        tema: 'nogal' as const,
        imagen: m('tallerArmado'),
      },
      {
        blockType: 'textoRico' as const,
        tema: 'crema' as const,
        contenido: richText([
          '## Un taller que se hace cargo',
          'Empezamos por escucharte y medir tu espacio, sin costo. Antes de cortar una placa te mostramos un render para que veas cómo va a quedar.',
          'Cada mueble se fabrica en nuestro taller, con placas Faplac y herrajes Häfele y Grupo Euro, y lo instala nuestro propio equipo. Si la obra no coincide con el plano, adaptamos la solución.',
          'Coordinamos lo que rodea al mueble —mesadas, pintura, conexiones— para que tengas un solo responsable de principio a fin. Trabajamos igual en una cocina que en un [edificio de 85 departamentos](/proyectos/edificio-85-departamentos): mirá [nuestros proyectos](/proyectos).',
        ]),
      },
      {
        blockType: 'quienesSomos' as const,
        tema: 'lino' as const,
        titular: 'Lo que hacemos, en hechos.',
        imagenes: [m('tallerCorte'), m('tallerCantos'), m('detalleCantos')],
        puntos: [
          { titulo: 'Taller propio', frase: 'Seccionadora, CNC y pegadora de cantos en Plottier.' },
          { titulo: 'Medición sin costo', frase: 'Vamos a tu casa u obra antes de presupuestar.' },
          { titulo: 'Render antes de fabricar', frase: 'Ves cómo queda antes de que cortemos.' },
          { titulo: 'Instalación propia', frase: 'Lo coloca nuestro equipo, no un tercero.' },
        ],
        cta: cta('Conocé el taller', { link: ruta('/fabricacion'), variante: 'secundario' }),
      },
      {
        blockType: 'galeria' as const,
        tema: 'carbon' as const,
        titular: 'El taller y el equipo',
        imagenes: [m('tallerCnc'), m('tallerPlacas'), m('tallerPerforado'), m('instalacion')],
      },
      {
        blockType: 'zonaTrabajo' as const,
        tema: 'crema' as const,
        titular: 'Dónde trabajamos',
        texto:
          'Desde Plottier medimos, fabricamos e instalamos en estas localidades de Neuquén y Río Negro.',
        cta: cta('Ver datos de contacto', { link: ruta('/contacto'), variante: 'secundario' }),
      },
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Tenés un proyecto? Contanos qué necesitás.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'nosotros-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Fabricación (/fabricacion, Paso 3.5, docs/06 §10): el recorrido por el taller en etapas con la
    // maquinaria confirmada (PH-015). Sin "embalaje": no está confirmado. Fotos reales: PH-015.
    titulo: 'Fabricación propia en Plottier',
    slug: 'fabricacion',
    bajada:
      'Cortamos, canteamos, mecanizamos y armamos cada mueble antes de llevarlo a tu casa u obra. Así controlamos el material, el corte, los cantos y la terminación.',
    layout: [
      {
        blockType: 'fabricacion' as const,
        tema: 'nogal' as const,
        titular: 'De la placa a tu casa, en ocho etapas.',
        texto: 'Cada etapa, en nuestro taller y con nuestro equipo.',
        capacidades: [
          {
            nombre: 'Placas',
            frase: 'Placas Faplac en maderas, lisos y texturas, elegidas con muestras.',
            imagen: m('tallerPlacas'),
          },
          {
            nombre: 'Corte',
            frase: 'Cada pieza, cortada a medida en la seccionadora.',
            imagen: m('tallerCorte'),
          },
          {
            nombre: 'Canteado',
            frase: 'La pegadora de cantos cierra cada borde a la vista.',
            imagen: m('tallerCantos'),
          },
          {
            nombre: 'Mecanizado',
            frase: 'La CNC mecaniza con precisión repetible, pieza tras pieza.',
            imagen: m('tallerCnc'),
          },
          {
            nombre: 'Perforado',
            frase: 'Perforaciones exactas para herrajes Häfele y Grupo Euro.',
            imagen: m('tallerPerforado'),
          },
          {
            nombre: 'Armado',
            frase: 'Módulos armados y revisados en el taller.',
            imagen: m('tallerArmado'),
          },
          {
            nombre: 'Terminación',
            frase: 'Revisamos cantos, medidas y terminación antes de que salga.',
            imagen: m('tallerTerminacion'),
          },
          {
            nombre: 'Instalación',
            frase: 'Lo coloca nuestro propio equipo, en tu casa o en la obra.',
            imagen: m('instalacion'),
          },
        ],
        cta: cta('Mirá lo que fabricamos', { link: ruta('/proyectos'), variante: 'secundario' }),
        acceso: accesoTaller,
      },
      {
        blockType: 'textoRico' as const,
        tema: 'crema' as const,
        contenido: richText([
          '## La maquinaria',
          'Trabajamos con seccionadora, CNC, pegadora de cantos, perforadora, lijadoras y compresores. Es lo que nos deja repetir la misma calidad en una cocina y en un [edificio de 85 departamentos](/proyectos/edificio-85-departamentos).',
        ]),
      },
      {
        blockType: 'split' as const,
        tema: 'lino' as const,
        titular: 'Materiales que conocemos',
        texto: richText([
          'Placas Faplac en maderas, lisos y texturas, y herrajes Häfele y Grupo Euro. Tenemos muestras para que elijas en persona.',
        ]),
        imagen: m('detalleInterior'),
        imagenA: 'izquierda' as const,
        cta: cta('Explorá los materiales', { link: ruta('/materiales'), variante: 'secundario' }),
      },
      {
        blockType: 'split' as const,
        tema: 'crema' as const,
        titular: '¿Tenés una obra de varias unidades?',
        texto: richText([
          'Con fabricación propia repetimos el mismo estándar en cada unidad, y te entregamos el cómputo de mobiliario por tipología.',
        ]),
        imagen: m('edificio'),
        imagenA: 'derecha' as const,
        cta: cta('Cotizá tu obra', { link: ruta('/constructoras'), variante: 'secundario' }),
      },
      {
        blockType: 'ctaPresupuesto' as const,
        tema: 'cobre' as const,
        titular: '¿Lo fabricamos para vos? Contanos qué necesitás.',
        ctaPrimario: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'fabricacion-presupuesto',
        }),
        mostrarWhatsApp: true,
      },
    ],
  },
  {
    // Presupuesto (/presupuesto, Paso 3.6, docs/09 §4.1): título y bajada. El formulario y la
    // columna lateral los arma la ruta; los textos de éxito, error y títulos, en Ajustes → Formularios.
    titulo: 'Pedí tu presupuesto',
    slug: 'presupuesto',
    bajada:
      'Contanos qué necesitás y te respondemos por WhatsApp o por email. La medición es sin costo.',
    layout: [],
  },
  {
    // Contacto (/contacto, Paso 3.6, docs/06 §11): sin formulario propio (D-022). Datos del global
    // Contacto, mapa, zona de trabajo y el botón a /presupuesto.
    titulo: 'Contacto',
    slug: 'contacto',
    bajada:
      'Nuestro taller está en Plottier, Neuquén. Escribinos por WhatsApp, llamanos o pedí tu presupuesto.',
    layout: [
      {
        blockType: 'contacto' as const,
        tema: 'lino' as const,
        titular: 'Hablemos de tu proyecto',
        cta: cta('Pedí tu presupuesto', {
          accion: 'presupuesto',
          idTracking: 'contacto-presupuesto',
        }),
        mostrarDatos: true,
        mostrarMapa: true,
      },
      {
        blockType: 'zonaTrabajo' as const,
        tema: 'crema' as const,
        titular: 'Dónde trabajamos',
        texto:
          'Desde Plottier medimos, fabricamos e instalamos en estas localidades de Neuquén y Río Negro.',
      },
    ],
  },
  {
    titulo: 'Política de privacidad',
    slug: 'politica-de-privacidad',
    // Borrador (PH-042) según la Ley 25.326 y lo que hacen los formularios (Paso 3.6). Lo valida
    // TRES D, idealmente con un profesional; al validarlo se destilda "de ejemplo". Titular y CUIT
    // (PH-020) van solo acá (docs/06 §12). Los datos que TRES D todavía tiene que definir, marcados.
    bajada:
      'Qué datos nos das cuando nos escribís, para qué los usamos y cómo podés pedir que los corrijamos o los borremos.',
    layout: [
      {
        blockType: 'textoRico' as const,
        tema: 'crema' as const,
        contenido: richText([
          'Borrador pendiente de revisión por TRES D (PH-042). Los puntos marcados «a definir» se completan antes de publicar.',
          '## Quién es responsable de tus datos',
          'El responsable de la base de datos es Emanuel Fabián Diez (CUIT 23-39458948-9), titular de TRES D Amoblamientos, con taller en Plottier, Neuquén. Para cualquier pedido sobre tus datos, escribinos por los canales de la página de [contacto](/contacto).',
          '## Qué datos juntamos',
          'Solo los que nos das en los formularios de [presupuesto](/presupuesto), de obras y del [servicio de taller](/servicio-de-taller): nombre, teléfono o WhatsApp, email, localidad, qué mueble necesitás, lo que nos cuentes en el mensaje y los planos, fotos o despieces que adjuntes. Si es una obra, también la empresa, tu cargo, la cantidad de unidades, la etapa y la fecha estimada. Si es un pedido de taller, también tu taller o empresa, las placas, la cantidad, lo que necesitás además del corte, si lo retirás o te lo enviamos y para cuándo.',
          'Junto con la consulta guardamos desde qué página del sitio la enviaste y, si llegaste desde una campaña, su identificación. Este sitio no usa cookies de seguimiento ni herramientas de analítica.',
          '## Para qué los usamos',
          'Para responder tu consulta, preparar el presupuesto y, si avanzamos, coordinar la medición, la fabricación y la instalación. No los vendemos ni los cedemos a nadie para publicidad.',
          '## Con quién los compartimos',
          'Solo con los servicios que hacen funcionar el sitio: el alojamiento del sitio y de la base de datos, el envío de emails y la verificación anti-spam de Cloudflare, que revisa la conexión del navegador para distinguir personas de robots. Algunos de estos servicios pueden guardar datos fuera de la Argentina (proveedores a definir con el alojamiento del sitio).',
          '## Cuánto tiempo los guardamos',
          'Mientras dure tu consulta o el trabajo, y después el tiempo que exijan las normas contables y fiscales. Las consultas que no avanzan se borran a los (plazo a definir por TRES D).',
          '## Tus derechos',
          'Podés pedirnos en cualquier momento acceder a tus datos, corregirlos o que los borremos, por los canales de [contacto](/contacto). Respondemos dentro de los plazos de la Ley 25.326: 10 días corridos para el acceso y 5 días hábiles para la rectificación o la supresión.',
          'El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326. La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
          '## Cómo los cuidamos',
          'Las consultas se guardan en un sistema al que solo accede el equipo de TRES D, y los planos y fotos que adjuntás no son públicos.',
          '## Cambios en esta política',
          'Si la cambiamos, publicamos la versión nueva en esta misma página. Última actualización: (fecha de publicación, a definir).',
        ]),
      },
    ],
  },
]

const paginas: Record<string, number> = {}
for (const p of PAGINAS) {
  const data = { ...p, esPlaceholder: true, _status: 'published' as const }
  const existente = await buscar('paginas', 'slug', p.slug)
  const accion = decidir(existente, p.titulo)
  if (typeof accion === 'number') paginas[p.slug] = accion
  else if (accion === 'crear')
    paginas[p.slug] = (await payload.create({ collection: 'paginas', data, context })).id
  else
    paginas[p.slug] = (
      await payload.update({ collection: 'paginas', id: existente!.id, data, context })
    ).id
}
const pag = (slug: string): number => {
  const id = paginas[slug]
  if (!id) throw new Error(`Página inexistente: ${slug}`)
  return id
}
log(`${PAGINAS.length} páginas`)

// Servicio de taller (D-050): el 5.º ítem de Servicios del home y su link en el menú y el footer.
const servicioTaller = () => ({
  titulo: 'Carpinteros y profesionales',
  frase: 'Cortamos, pegamos el canto y perforamos tu despiece.',
  imagen: m('tallerCorte'),
  cta: cta('Conocé el servicio de taller', {
    link: interno('paginas', pag('servicio-de-taller')),
    variante: 'secundario',
  }),
})
const linkTaller = (label: string) => ({
  label,
  link: interno('paginas', pag('servicio-de-taller')),
})
const SUBMENU_TALLER = '¿Tenés tu despiece? Servicio de taller'

// ── Globals (solo si están vacíos, salvo --globales) ──

const caso85 = proyectos['edificio-85-departamentos']!
const presupuesto = (label = 'Pedí tu presupuesto', idTracking?: string) =>
  cta(label, { accion: 'presupuesto', idTracking })

const home = await payload.findGlobal({ slug: 'home', draft: true, depth: 0 })
if (FORZAR_GLOBALES || !home.layout?.length) {
  const layout: NonNullable<Home['layout']> = [
    {
      blockType: 'hero',
      tema: 'crema',
      titular: 'Diseñamos, fabricamos e instalamos muebles a medida.',
      bajada:
        'Cocinas, placares y dormitorios para casas, departamentos y edificios en Neuquén y Río Negro. Taller propio y un solo responsable de principio a fin.',
      media: m('hero'),
      // La imagen de ejemplo es clara arriba: el menú va en tono oscuro.
      tonoHeader: 'oscuro',
      ctaPrimario: presupuesto('Pedí tu presupuesto', 'hero-presupuesto'),
      accesoB2B: {
        texto: '¿Sos constructora o desarrolladora?',
        cta: cta('Cotizá tu obra', {
          link: ruta('/constructoras'),
          variante: 'secundario',
          idTracking: 'hero-b2b',
        }),
      },
    },
    {
      blockType: 'quienesSomos',
      tema: 'crema',
      idAncla: 'quienes-somos',
      eyebrow: 'Quiénes somos',
      titular: 'Un taller que se hace cargo de tu proyecto.',
      texto:
        'Somos un taller de Plottier que diseña, fabrica e instala muebles a medida en melamina. Medimos sin costo, te mostramos el render antes de fabricar y colocamos cada mueble con nuestro propio equipo.',
      imagenes: [m('tallerArmado'), m('detalleCantos')],
      puntos: [
        { titulo: 'Taller propio', frase: 'Seccionadora, CNC y pegadora de cantos en Plottier.' },
        { titulo: 'Medición sin costo', frase: 'Vamos a tu casa u obra a tomar las medidas.' },
        {
          titulo: 'Render antes de fabricar',
          frase: 'Ves el diseño antes de que cortemos la primera placa.',
        },
        { titulo: 'Instalación propia', frase: 'Cada mueble lo coloca nuestro equipo.' },
      ],
      cta: cta('Conocé TRES D', {
        link: interno('paginas', pag('nosotros')),
        variante: 'secundario',
      }),
    },
    {
      blockType: 'servicios',
      tema: 'lino',
      titular: 'Trabajamos para cada tipo de proyecto.',
      items: [
        {
          titulo: 'Particulares',
          frase: 'Tu cocina o tu placard, a la medida de tu casa y colocados por nosotros.',
          imagen: m('cocina'),
          cta: cta('Mirá qué fabricamos', {
            link: ruta('/muebles-a-medida'),
            variante: 'secundario',
          }),
        },
        {
          titulo: 'Arquitectos y estudios',
          frase: 'Tu diseño, fabricado con el detalle que especificaste.',
          imagen: m('detalleCantos'),
          cta: cta('Consultá tu proyecto', {
            link: interno('paginas', pag('arquitectos')),
            variante: 'secundario',
          }),
        },
        {
          titulo: 'Constructoras y desarrolladoras',
          frase: 'Nos hacemos cargo del mobiliario de tu obra.',
          imagen: m('edificio'),
          cta: cta('Cotizá tu obra', { link: ruta('/constructoras'), variante: 'secundario' }),
        },
        {
          titulo: 'Empresas',
          frase: 'Oficinas y locales a medida, con un solo interlocutor.',
          imagen: m('oficina'),
          cta: cta('Equipá tu oficina', {
            link: interno('tipologias', tip('oficinas')),
            variante: 'secundario',
          }),
        },
        servicioTaller(),
      ],
    },
    {
      blockType: 'experiencia',
      tema: 'carbon',
      titular: 'Proyectos entregados.',
      texto: 'Viviendas, oficinas y edificios completos: cada mueble sale de nuestro taller.',
      proyectos: PROYECTOS.map((p) => proyectos[p.slug]!),
      cifras: [{ valor: '85', descripcion: 'departamentos equipados en un solo edificio' }],
      cta: cta('Mirá los proyectos', { link: ruta('/proyectos'), variante: 'secundario' }),
    },
    {
      blockType: 'queFabricamos',
      tema: 'crema',
      titular: 'Qué fabricamos',
      tipologias: TIPOLOGIAS.map((t) => tip(t.slug)),
      tarjetaObras: {
        titulo: 'Obras de múltiples unidades',
        imagen: m('edificio'),
        cta: cta('Cotizá tu obra', { link: ruta('/constructoras'), variante: 'secundario' }),
      },
      variante: 'mosaico',
      cta: cta('Mirá qué fabricamos', { link: ruta('/muebles-a-medida'), variante: 'secundario' }),
    },
    muestrario('lino'),
    {
      blockType: 'fabricacion',
      tema: 'nogal',
      titular: 'Lo que ves instalado, primero se fabrica en nuestro taller.',
      texto: 'Cortamos, mecanizamos, canteamos y armamos cada módulo antes de llevarlo a la obra.',
      capacidades: [
        {
          nombre: 'Corte',
          frase: 'Placas cortadas a medida en seccionadora.',
          imagen: m('tallerCorte'),
        },
        {
          nombre: 'CNC',
          frase: 'Mecanizado y perforado con precisión repetible.',
          imagen: m('tallerCnc'),
        },
        {
          nombre: 'Cantos',
          frase: 'Pegado de cantos en cada pieza a la vista.',
          imagen: m('tallerCantos'),
        },
        {
          nombre: 'Perforado',
          frase: 'Perforaciones para herrajes Häfele y Grupo Euro.',
          imagen: m('tallerPerforado'),
        },
        {
          nombre: 'Armado',
          frase: 'Módulos armados y revisados en el taller.',
          imagen: m('tallerArmado'),
        },
        {
          nombre: 'Instalación',
          frase: 'Colocación en obra con nuestro propio equipo.',
          imagen: m('instalacion'),
        },
      ],
      cta: cta('Conocé el taller', {
        link: interno('paginas', pag('fabricacion')),
        variante: 'secundario',
      }),
      acceso: accesoTaller,
    },
    {
      blockType: 'proceso',
      tema: 'crema',
      idAncla: 'proceso',
      titular: 'Del diseño al espacio terminado.',
      pasos: [
        {
          titulo: 'Nos contás qué necesitás',
          frase: 'Por WhatsApp o con el formulario. Medimos sin costo.',
          imagen: m('instalacion'),
        },
        {
          titulo: 'Diseñamos la solución',
          frase: 'Te mostramos el render antes de fabricar.',
          imagen: m('cocina'),
        },
        {
          titulo: 'Fabricamos',
          frase: 'Cada pieza sale de nuestro taller.',
          imagen: m('tallerCorte'),
        },
        {
          titulo: 'Instalamos',
          frase: 'Lo coloca nuestro propio equipo.',
          imagen: m('instalacion'),
        },
        {
          titulo: 'Entregamos el espacio terminado',
          frase: 'Con los trabajos que lo rodean coordinados.',
          imagen: m('hero'),
        },
      ],
    },
    {
      blockType: 'proyectoDestacado',
      tema: 'carbon',
      proyecto: caso85,
      titular: 'Un proyecto. 85 departamentos. Un mismo estándar.',
      bajada:
        'Cocinas, vanitorys, placares y parte del equipamiento de oficinas, fabricados en serie e instalados por nuestro equipo para una constructora.',
      imagenesSeleccionadas: [
        m('edificio'),
        m('cocina'),
        m('bano'),
        m('placard'),
        m('detalleCantos'),
        m('instalacion'),
      ],
      ctaPrimario: cta('Mirá el caso completo', {
        link: interno('proyectos', caso85),
        variante: 'secundario',
      }),
      ctaSecundario: cta('Cotizá una obra similar', { link: ruta('/constructoras#cotizar') }),
    },
    {
      blockType: 'ctaPresupuesto',
      tema: 'cobre',
      titular: '¿Tenés un proyecto? Contanos qué necesitás.',
      ctaPrimario: presupuesto('Pedí tu presupuesto', 'cta-final-presupuesto'),
      mostrarWhatsApp: true,
    },
    {
      blockType: 'contacto',
      tema: 'crema',
      idAncla: 'contacto',
      titular: 'Hablemos de tu proyecto.',
      // Secundario: el llamado a presupuesto de arriba ya tiene el primario (docs/09 §2, uno por pantalla).
      cta: {
        ...presupuesto('Pedí tu presupuesto', 'contacto-presupuesto'),
        variante: 'secundario',
      },
      mostrarDatos: true,
      mostrarMapa: true,
    },
  ]
  await payload.updateGlobal({ slug: 'home', data: { layout, _status: 'published' }, context })
  log('global Home cargado')
} else log('global Home con contenido: no se modifica (usá `pnpm seed globales` para forzar)')

// Contacto: confirmado = true solo para lo confirmado en docs/PLACEHOLDERS.md (2026-09-24).
const contacto = await payload.findGlobal({ slug: 'contacto', depth: 0 })
if (FORZAR_GLOBALES || !contacto.telefono?.valor) {
  const dato = (valor: string, confirmado: boolean) => ({ valor, confirmado })
  await payload.updateGlobal({
    slug: 'contacto',
    data: {
      telefono: dato('299 595-8060', true), // PH-001 OK
      whatsapp: dato('5492995958060', false), // PH-002: se asume el mismo número
      email: dato('contacto@ejemplo.com', false), // PH-003
      direccion: dato('Pellegrini y Maitén 1367', false), // PH-004 parcial: falta confirmar la forma exacta
      localidad: dato('Plottier', true),
      provincia: dato('Neuquén', true),
      codigoPostal: dato('', false),
      horarios: dato('', false), // PH-006
      mapsUrl: dato('', false),
      googleBusinessUrl: dato('', false), // PH-009
      zonaResumen: 'Neuquén y Río Negro', // PH-005: frase corta a validar
      zonaTrabajo: ZONA,
      redes: [{ red: 'instagram', url: 'https://www.instagram.com/tresdamoblamientos/' }], // PH-007 OK
    },
    context,
  })
  log('global Contacto cargado')
} else log('global Contacto con datos: no se modifica')

const navegacion = await payload.findGlobal({ slug: 'navegacion', depth: 0 })
if (FORZAR_GLOBALES || !navegacion.items?.length) {
  await payload.updateGlobal({
    slug: 'navegacion',
    data: {
      items: [
        {
          label: 'Muebles a medida',
          link: ruta('/muebles-a-medida'),
          hijos: [
            ...TIPOLOGIAS.map((t) => ({
              label: t.nombre,
              link: interno('tipologias', tip(t.slug)),
            })),
            { label: 'Ver todo', link: ruta('/muebles-a-medida') },
            { label: '¿Es para una obra? Constructoras', link: ruta('/constructoras') },
            linkTaller(SUBMENU_TALLER),
          ],
        },
        { label: 'Constructoras', link: ruta('/constructoras') },
        { label: 'Proyectos', link: ruta('/proyectos') },
        { label: 'Materiales', link: ruta('/materiales') },
        { label: 'Fabricación', link: interno('paginas', pag('fabricacion')) },
        { label: 'Contacto', link: ruta('/contacto') },
        { label: 'Nosotros', link: interno('paginas', pag('nosotros')), soloMobile: true },
      ],
      ctaHeader: presupuesto('Pedí tu presupuesto', 'header-presupuesto'),
      ctaHeaderMobile: 'Presupuesto',
    },
    context,
  })
  log('global Navegación cargado')
} else log('global Navegación con ítems: no se modifica')

const footer = await payload.findGlobal({ slug: 'footer', depth: 0 })
if (FORZAR_GLOBALES || !footer.columnas?.length) {
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      frase: '¿Tenés un proyecto? Contanos qué necesitás.',
      cta: presupuesto('Pedí tu presupuesto', 'footer-presupuesto'),
      textoMarca:
        'Diseñamos, fabricamos e instalamos muebles a medida. Taller propio en Plottier, Neuquén.',
      columnas: [
        {
          titulo: 'Muebles a medida',
          links: TIPOLOGIAS.map((t) => ({
            label: t.nombre,
            link: interno('tipologias', tip(t.slug)),
          })),
        },
        {
          titulo: 'Empresa',
          links: [
            { label: 'Constructoras', link: ruta('/constructoras') },
            { label: 'Arquitectos', link: interno('paginas', pag('arquitectos')) },
            linkTaller('Servicio de taller'),
            { label: 'Proyectos', link: ruta('/proyectos') },
            { label: 'Materiales', link: ruta('/materiales') },
            { label: 'Fabricación', link: interno('paginas', pag('fabricacion')) },
            { label: 'Nosotros', link: interno('paginas', pag('nosotros')) },
            { label: 'Guías', link: interno('paginas', pag('guias')) },
          ],
        },
      ],
      linksLegales: [
        {
          label: 'Política de privacidad',
          link: interno('paginas', pag('politica-de-privacidad')),
        },
      ],
      mostrarDatosContacto: true,
    },
    context,
  })
  log('global Footer cargado')
} else log('global Footer con columnas: no se modifica')

const ajustes = await payload.findGlobal({ slug: 'ajustes', depth: 0 })
if (FORZAR_GLOBALES || !ajustes.seoPorDefecto?.descripcion) {
  await payload.updateGlobal({
    slug: 'ajustes',
    data: {
      nombreSitio: 'TRES D Amoblamientos',
      seoPorDefecto: {
        plantillaTitulo: '%s · TRES D Amoblamientos',
        descripcion:
          'Diseñamos, fabricamos e instalamos muebles a medida en Neuquén y Río Negro. Medición sin costo, render antes de fabricar y taller propio.',
        imagenOG: m('hero'),
      },
      flags: { mostrarProductos: false, mostrarTestimonios: false, mostrarAvisosPlaceholder: true },
      textosFormulario: {
        exito: 'Recibimos tu consulta, {nombre}.',
        queSigue: 'Te contactamos para coordinar la medición sin costo.',
        error:
          'No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp: no perdiste lo que escribiste.',
        enviarAcuse: false,
      },
    },
    context,
  })
  log('global Ajustes cargado')
} else log('global Ajustes con datos: no se modifica')

// ── Logo (Paso 1.6) ──
// Contenido real (de los archivos de TRES D), no de ejemplo: esPlaceholder false, `limpiar` no lo
// borra. Se completa solo si falta, así no pisa un logo cargado desde /admin (el vector, PH-021).
const ajustesMarca = await payload.findGlobal({ slug: 'ajustes', depth: 0 })
if (!ajustesMarca.marca?.logo || !ajustesMarca.marca?.logoSobreOscuro) {
  const { sobreClaro, sobreOscuro } = await logosDeMarca()
  const subirLogo = async (archivo: string, data: Buffer) =>
    (await buscar('media', 'filename', archivo))?.id ??
    (
      await payload.create({
        collection: 'media',
        data: { alt: 'TRES D Amoblamientos', tipoOrigen: 'grafica', esPlaceholder: false },
        file: { data, mimetype: 'image/png', name: archivo, size: data.length },
        context,
      })
    ).id
  await payload.updateGlobal({
    slug: 'ajustes',
    data: {
      marca: {
        logo: ajustesMarca.marca?.logo ?? (await subirLogo('logo-tres-d.png', sobreClaro)),
        logoSobreOscuro:
          ajustesMarca.marca?.logoSobreOscuro ??
          (await subirLogo('logo-tres-d-sobre-oscuro.png', sobreOscuro)),
      },
    },
    context,
  })
  log('logo cargado en Ajustes')
}

// Campos nuevos de globals ya cargados: se completan solo si están vacíos.
const footerActual = await payload.findGlobal({ slug: 'footer', depth: 0 })
if (!footerActual.tituloContacto) {
  await payload.updateGlobal({ slug: 'footer', data: { tituloContacto: 'Contacto' }, context })
  log('Footer: título de contacto completado')
}

// Paso 2.4: texto del aviso de imágenes ilustrativas (docs/11 §4), para que se vea y se edite.
const ajustesActual = await payload.findGlobal({ slug: 'ajustes', depth: 0 })
if (!ajustesActual.avisoImagenesIlustrativas) {
  await payload.updateGlobal({
    slug: 'ajustes',
    data: { avisoImagenesIlustrativas: 'Imágenes ilustrativas. Fotos del proyecto próximamente.' },
    context,
  })
  log('Ajustes: aviso de imágenes ilustrativas completado')
}

// Paso 5.6: el ítem "Arquitectos y estudios" de Servicios apuntaba a /presupuesto mientras no existía
// /arquitectos. Solo se cambia si sigue con ese valor del seed (lo editado en /admin no se toca).
const homeServicios = await payload.findGlobal({ slug: 'home', depth: 0 })
let servicioMovido = false
const layoutServicios = (homeServicios.layout ?? []).map((b) => {
  if (b.blockType !== 'servicios') return b
  return {
    ...b,
    items: (b.items ?? []).map((item) => {
      const link = item.cta?.link
      if (link?.tipo !== 'ruta' || link.ruta !== '/presupuesto?origen=estudios') return item
      servicioMovido = true
      return { ...item, cta: { ...item.cta, link: interno('paginas', pag('arquitectos')) } }
    }),
  }
})
if (servicioMovido) {
  await payload.updateGlobal({ slug: 'home', data: { layout: layoutServicios }, context })
  log('Home: Servicios → Arquitectos apunta a /arquitectos')
}

// Pasos 5.4 y 5.6: el footer suma Arquitectos y Guías en la columna Empresa. Solo si la columna
// sigue exactamente como la dejó el seed anterior; si alguien la editó en /admin, no se toca.
const EMPRESA_ANTERIOR = ['Constructoras', 'Proyectos', 'Materiales', 'Fabricación', 'Nosotros']
const footerLinks = await payload.findGlobal({ slug: 'footer', depth: 0 })
const empresa = footerLinks.columnas?.find((c) => c.titulo === 'Empresa')
const rotulos = (empresa?.links ?? []).map((l) => l.label)
if (empresa && rotulos.join('|') === EMPRESA_ANTERIOR.join('|')) {
  const links = empresa.links ?? []
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      columnas: (footerLinks.columnas ?? []).map((c) =>
        c.id !== empresa.id
          ? c
          : {
              ...c,
              links: [
                links[0]!,
                { label: 'Arquitectos', link: interno('paginas', pag('arquitectos')) },
                ...links.slice(1),
                { label: 'Guías', link: interno('paginas', pag('guias')) },
              ],
            },
      ),
    },
    context,
  })
  log('Footer: Arquitectos y Guías sumados a la columna Empresa')
}

// Paso 5.2d: el adelanto de materiales del home pasa a ser el muestrario animado. Solo si la sección
// sigue con el titular del seed; si alguien la editó en /admin, no se toca.
const homeMateriales = await payload.findGlobal({ slug: 'home', depth: 0 })
let muestrarioNuevo = false
const layoutMuestrario = (homeMateriales.layout ?? []).map((b) => {
  if (b.blockType !== 'materialesAdelanto' || b.titular !== 'Placas para elegir con nosotros.')
    return b
  muestrarioNuevo = true
  return { ...muestrario(b.tema ?? 'lino'), idAncla: b.idAncla, oculto: b.oculto }
})
if (muestrarioNuevo) {
  await payload.updateGlobal({ slug: 'home', data: { layout: layoutMuestrario }, context })
  log('Home: Materiales pasa a ser el muestrario animado')
}

// Paso 5.7 (D-050): el servicio de taller en bases ya cargadas. Cada cambio, solo si esa parte sigue
// como la dejó el seed; lo editado en /admin no se toca.
const SERVICIOS_ANTERIOR = [
  'Particulares',
  'Arquitectos y estudios',
  'Constructoras y desarrolladoras',
  'Empresas',
]
const FABRICACION_HOME = 'Lo que ves instalado, primero se fabrica en nuestro taller.'
const homeTaller = await payload.findGlobal({ slug: 'home', depth: 0 })
const cambiosHome: string[] = []
const layoutTaller = (homeTaller.layout ?? []).map((b) => {
  if (
    b.blockType === 'servicios' &&
    (b.items ?? []).map((i) => i.titulo).join('|') === SERVICIOS_ANTERIOR.join('|')
  ) {
    cambiosHome.push('5.º ítem de Servicios')
    return { ...b, items: [...(b.items ?? []), servicioTaller()] }
  }
  if (b.blockType === 'fabricacion' && b.titular === FABRICACION_HOME && !b.acceso?.cta?.label) {
    cambiosHome.push('acceso en Fabricación propia')
    return { ...b, acceso: accesoTaller }
  }
  return b
})
if (cambiosHome.length) {
  await payload.updateGlobal({ slug: 'home', data: { layout: layoutTaller }, context })
  log(`Home: servicio de taller (${cambiosHome.join(' y ')})`)
}

const SUBMENU_ANTERIOR = [
  ...TIPOLOGIAS.map((t) => t.nombre),
  'Ver todo',
  '¿Es para una obra? Constructoras',
]
const navTaller = await payload.findGlobal({ slug: 'navegacion', depth: 0 })
const muebles = navTaller.items?.find((i) => i.label === 'Muebles a medida')
if (muebles && (muebles.hijos ?? []).map((h) => h.label).join('|') === SUBMENU_ANTERIOR.join('|')) {
  await payload.updateGlobal({
    slug: 'navegacion',
    data: {
      items: (navTaller.items ?? []).map((i) =>
        i.id !== muebles.id ? i : { ...i, hijos: [...(i.hijos ?? []), linkTaller(SUBMENU_TALLER)] },
      ),
    },
    context,
  })
  log('Navegación: servicio de taller en el submenú de Muebles a medida')
}

const EMPRESA_CON_GUIAS = [
  'Constructoras',
  'Arquitectos',
  'Proyectos',
  'Materiales',
  'Fabricación',
  'Nosotros',
  'Guías',
]
const footerTaller = await payload.findGlobal({ slug: 'footer', depth: 0 })
const empresaTaller = footerTaller.columnas?.find((c) => c.titulo === 'Empresa')
if (
  empresaTaller &&
  (empresaTaller.links ?? []).map((l) => l.label).join('|') === EMPRESA_CON_GUIAS.join('|')
) {
  const links = empresaTaller.links ?? []
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      columnas: (footerTaller.columnas ?? []).map((c) =>
        c.id !== empresaTaller.id
          ? c
          : {
              ...c,
              links: [...links.slice(0, 2), linkTaller('Servicio de taller'), ...links.slice(2)],
            },
      ),
    },
    context,
  })
  log('Footer: servicio de taller en la columna Empresa')
}

// Textos nuevos de globals ya cargados (D-050): se completan solo si están vacíos.
const contactoTaller = await payload.findGlobal({ slug: 'contacto', depth: 0 })
if (!contactoTaller.mensajesWhatsApp?.taller) {
  await payload.updateGlobal({
    slug: 'contacto',
    data: {
      mensajesWhatsApp: {
        ...contactoTaller.mensajesWhatsApp,
        taller: 'Hola TRES D, quiero consultar por el servicio de taller.',
      },
    },
    context,
  })
  log('Contacto: mensaje de WhatsApp del servicio de taller completado')
}
const ajustesTaller = await payload.findGlobal({ slug: 'ajustes', depth: 0 })
if (ajustesTaller.plantillaCatalogo && !ajustesTaller.plantillaCatalogo.ctaCorte) {
  await payload.updateGlobal({
    slug: 'ajustes',
    data: {
      plantillaCatalogo: {
        ...ajustesTaller.plantillaCatalogo,
        ctaCorte: 'Pedir corte en este material',
      },
    },
    context,
  })
  log('Ajustes: link "Pedir corte en este material" completado')
}

// SEO (Paso 1.7): título del home y privacidad fuera de los buscadores, si no se cargaron.
const homeSeo = await payload.findGlobal({ slug: 'home', depth: 0 })
if (!homeSeo.meta?.title) {
  await payload.updateGlobal({
    slug: 'home',
    // Patrón de docs/08 §2 con la localidad confirmada (la frase de zona sigue en PH-005).
    data: {
      meta: { ...homeSeo.meta, title: 'TRES D Amoblamientos · Muebles a medida en Neuquén' },
    },
    context,
  })
  log('Home: título SEO completado')
}

// Hero (Paso 2.1): tono del menú sobre la foto. La imagen de ejemplo es clara arriba: mientras
// siga siendo la del hero, el menú va oscuro (con texto claro no se leería).
const homeHero = await payload.findGlobal({ slug: 'home', depth: 1 })
const hero = homeHero.layout?.find((b) => b.blockType === 'hero')
const heroConEjemplo =
  hero?.blockType === 'hero' && typeof hero.media === 'object' && hero.media?.esPlaceholder
if (hero?.blockType === 'hero' && hero.tonoHeader !== 'oscuro' && heroConEjemplo) {
  const layoutPlano = (await payload.findGlobal({ slug: 'home', depth: 0 })).layout ?? []
  await payload.updateGlobal({
    slug: 'home',
    data: {
      layout: layoutPlano.map((b) =>
        b.id === hero.id ? { ...b, tonoHeader: 'oscuro' as const } : b,
      ),
    },
    context,
  })
  log('Home: tono del menú sobre el hero completado')
}

// SEO on-page (Paso 4.1): título y descripción de cada página. Solo completa lo vacío: lo que se
// cargó en /admin (pestaña SEO) no se pisa.
if (!homeSeo.meta?.description) {
  const home = await payload.findGlobal({ slug: 'home', depth: 0 })
  await payload.updateGlobal({
    slug: 'home',
    data: { meta: { ...home.meta, description: SEO_HOME } },
    context,
  })
  log('Home: descripción SEO completada')
}
let seoCompletados = 0
for (const s of SEO) {
  const { docs } = await payload.find({
    collection: s.coleccion,
    where: { slug: { equals: s.slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  const doc = docs[0]
  if (!doc || (doc.meta?.description && (doc.meta.title || !s.title))) continue
  const meta = {
    ...doc.meta,
    title: doc.meta?.title || s.title || null,
    description: doc.meta?.description || s.description,
  }
  await payload.update({
    collection: s.coleccion,
    id: doc.id,
    data: { meta },
    draft: doc._status !== 'published',
    context,
  })
  seoCompletados++
}
if (seoCompletados) log(`SEO: título y descripción de ${seoCompletados} páginas completados`)

const privacidad = await payload.find({
  collection: 'paginas',
  where: { slug: { equals: 'politica-de-privacidad' } },
  limit: 1,
  depth: 0,
  draft: true,
})
const docPrivacidad = privacidad.docs[0]
if (docPrivacidad && docPrivacidad.meta?.noIndexar !== true) {
  await payload.update({
    collection: 'paginas',
    id: docPrivacidad.id,
    data: { meta: { ...docPrivacidad.meta, noIndexar: true } },
    draft: docPrivacidad._status !== 'published',
    context,
  })
  log('Política de privacidad: fuera de los buscadores (docs/06 §1.2)')
}

log('listo')
process.exit(0)
