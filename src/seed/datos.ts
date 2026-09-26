import type { Proyecto } from '@/payload-types'

import type { Dibujo, Placeholder, Veta } from './imagenes'

type Ambiente = NonNullable<NonNullable<Proyecto['galeria']>[number]['ambiente']>

/**
 * Contenido de ejemplo del seed (Paso 1.4). Todo documento creado a partir de acá lleva
 * esPlaceholder: true. Los textos usan solo datos confirmados (docs/PLACEHOLDERS.md, docs/01 §3.6):
 * nada de nombres comerciales de placas, obras, clientes ni cifras sin confirmar.
 */

// ── Imágenes placeholder técnicas ──

const img = (
  archivo: string,
  dibujo: Dibujo,
  tipo: string,
  tema: string,
  ratio: [number, number],
  alt: string,
  oscuro = false,
): Placeholder => ({
  archivo,
  dibujo,
  tipo,
  tema,
  ratio,
  ancho: ratio[0] > ratio[1] ? 1920 : 1600,
  alt,
  oscuro,
})

export const IMAGENES = {
  hero: img(
    'seed-hero-cocina.png',
    'cocina',
    'AMBIENTE',
    'COCINA',
    [16, 9],
    'Imagen de ejemplo: cocina a medida terminada',
  ),
  cocina: img(
    'seed-cocina.png',
    'cocina',
    'AMBIENTE',
    'COCINA',
    [3, 2],
    'Imagen de ejemplo: cocina en melamina',
  ),
  placard: img(
    'seed-placard.png',
    'placard',
    'AMBIENTE',
    'PLACARD',
    [4, 5],
    'Imagen de ejemplo: placard a medida',
  ),
  bano: img(
    'seed-bano.png',
    'bano',
    'AMBIENTE',
    'BAÑO',
    [4, 5],
    'Imagen de ejemplo: vanitory a medida',
  ),
  dormitorio: img(
    'seed-dormitorio.png',
    'dormitorio',
    'AMBIENTE',
    'DORMITORIO',
    [3, 2],
    'Imagen de ejemplo: dormitorio con muebles a medida',
  ),
  living: img(
    'seed-living.png',
    'living',
    'AMBIENTE',
    'LIVING',
    [3, 2],
    'Imagen de ejemplo: mueble de living a medida',
  ),
  oficina: img(
    'seed-oficina.png',
    'oficina',
    'AMBIENTE',
    'OFICINA',
    [3, 2],
    'Imagen de ejemplo: oficina equipada a medida',
  ),
  personalizado: img(
    'seed-personalizado.png',
    'personalizado',
    'AMBIENTE',
    'PROYECTO ESPECIAL',
    [4, 5],
    'Imagen de ejemplo: mueble a medida para un proyecto especial',
  ),
  edificio: img(
    'seed-edificio.png',
    'edificio',
    'OBRA',
    'EDIFICIO',
    [16, 9],
    'Imagen de ejemplo: edificio de departamentos',
  ),
  detalleCantos: img(
    'seed-detalle-cantos.png',
    'detalle',
    'DETALLE',
    'CANTOS',
    [1, 1],
    'Imagen de ejemplo: detalle de canto de placa',
  ),
  detalleInterior: img(
    'seed-detalle-interior.png',
    'placard',
    'DETALLE',
    'INTERIOR',
    [4, 5],
    'Imagen de ejemplo: interior de placard',
  ),
  instalacion: img(
    'seed-instalacion.png',
    'instalacion',
    'INSTALACIÓN',
    'OBRA',
    [3, 2],
    'Imagen de ejemplo: instalación de muebles en obra',
  ),
  tallerCorte: img(
    'seed-taller-corte.png',
    'taller',
    'TALLER',
    'SECCIONADORA',
    [3, 2],
    'Imagen de ejemplo: corte de placas en seccionadora',
    true,
  ),
  tallerCnc: img(
    'seed-taller-cnc.png',
    'taller',
    'TALLER',
    'CNC',
    [3, 2],
    'Imagen de ejemplo: mecanizado en CNC',
    true,
  ),
  tallerCantos: img(
    'seed-taller-cantos.png',
    'detalle',
    'TALLER',
    'PEGADO DE CANTOS',
    [3, 2],
    'Imagen de ejemplo: pegado de cantos',
    true,
  ),
  tallerPerforado: img(
    'seed-taller-perforado.png',
    'detalle',
    'TALLER',
    'PERFORADO',
    [3, 2],
    'Imagen de ejemplo: perforado de piezas',
    true,
  ),
  tallerArmado: img(
    'seed-taller-armado.png',
    'personalizado',
    'TALLER',
    'ARMADO',
    [3, 2],
    'Imagen de ejemplo: armado de módulos en el taller',
    true,
  ),
  tallerPlacas: img(
    'seed-taller-placas.png',
    'detalle',
    'TALLER',
    'PLACAS EN STOCK',
    [3, 2],
    'Imagen de ejemplo: placas apiladas en el taller',
    true,
  ),
  tallerTerminacion: img(
    'seed-taller-terminacion.png',
    'detalle',
    'TALLER',
    'TERMINACIÓN',
    [3, 2],
    'Imagen de ejemplo: revisión de cantos y terminación',
    true,
  ),
} satisfies Record<string, Placeholder>

export type ClaveImagen = keyof typeof IMAGENES

// ── Catálogo ──

export const CATEGORIAS = [
  {
    nombre: 'Maderas',
    slug: 'maderas',
    descripcion: 'Vetas y tonos de madera para ambientes cálidos.',
  },
  {
    nombre: 'Lisos',
    slug: 'lisos',
    descripcion: 'Colores plenos, de blancos a oscuros, para líneas limpias.',
  },
  {
    nombre: 'Texturados',
    slug: 'texturados',
    descripcion: 'Superficies con relieve que se ven y se sienten.',
  },
  {
    nombre: 'Especiales',
    slug: 'especiales',
    descripcion: 'Acabados brillantes, mates profundos y metalizados.',
  },
]

export const ACABADOS = ['Mate', 'Poro', 'Soft-touch', 'Brillo', 'Texturado']

type PlacaSeed = {
  nombre: string
  familia: string
  tono: 'claro' | 'medio' | 'oscuro'
  acabado: string
  veta: Veta
  color: string
  destacado?: boolean
}

// colorReferencia es dato de contenido (color aproximado de cada muestra de ejemplo), no estilo.
export const PLACAS: PlacaSeed[] = [
  {
    nombre: 'Madera clara 01',
    familia: 'maderas',
    tono: 'claro',
    acabado: 'Poro',
    veta: 'madera',
    color: '#d9c3a0',
    destacado: true,
  },
  {
    nombre: 'Madera clara 02',
    familia: 'maderas',
    tono: 'claro',
    acabado: 'Poro',
    veta: 'madera',
    color: '#cfb48a',
  },
  {
    nombre: 'Madera media 01',
    familia: 'maderas',
    tono: 'medio',
    acabado: 'Poro',
    veta: 'madera',
    color: '#b08a5e',
    destacado: true,
  },
  {
    nombre: 'Madera media 02',
    familia: 'maderas',
    tono: 'medio',
    acabado: 'Mate',
    veta: 'madera',
    color: '#9c7650',
  },
  {
    nombre: 'Madera media 03',
    familia: 'maderas',
    tono: 'medio',
    acabado: 'Poro',
    veta: 'madera',
    color: '#a6825c',
  },
  {
    nombre: 'Madera oscura 01',
    familia: 'maderas',
    tono: 'oscuro',
    acabado: 'Poro',
    veta: 'madera',
    color: '#6b4a33',
    destacado: true,
  },
  {
    nombre: 'Madera oscura 02',
    familia: 'maderas',
    tono: 'oscuro',
    acabado: 'Mate',
    veta: 'madera',
    color: '#5a3d2b',
  },
  {
    nombre: 'Madera oscura 03',
    familia: 'maderas',
    tono: 'oscuro',
    acabado: 'Poro',
    veta: 'madera',
    color: '#4e3526',
  },
  {
    nombre: 'Liso blanco 01',
    familia: 'lisos',
    tono: 'claro',
    acabado: 'Mate',
    veta: 'liso',
    color: '#f2f0eb',
    destacado: true,
  },
  {
    nombre: 'Liso crema 01',
    familia: 'lisos',
    tono: 'claro',
    acabado: 'Mate',
    veta: 'liso',
    color: '#eae3d6',
  },
  {
    nombre: 'Liso gris 01',
    familia: 'lisos',
    tono: 'claro',
    acabado: 'Mate',
    veta: 'liso',
    color: '#c9c7c2',
  },
  {
    nombre: 'Liso gris 02',
    familia: 'lisos',
    tono: 'medio',
    acabado: 'Mate',
    veta: 'liso',
    color: '#9a9893',
    destacado: true,
  },
  {
    nombre: 'Liso gris 03',
    familia: 'lisos',
    tono: 'oscuro',
    acabado: 'Mate',
    veta: 'liso',
    color: '#5e5d5a',
  },
  {
    nombre: 'Liso grafito 01',
    familia: 'lisos',
    tono: 'oscuro',
    acabado: 'Soft-touch',
    veta: 'liso',
    color: '#3b3b3a',
    destacado: true,
  },
  {
    nombre: 'Liso negro 01',
    familia: 'lisos',
    tono: 'oscuro',
    acabado: 'Mate',
    veta: 'liso',
    color: '#232323',
  },
  {
    nombre: 'Liso verde 01',
    familia: 'lisos',
    tono: 'medio',
    acabado: 'Mate',
    veta: 'liso',
    color: '#7c8a74',
    destacado: true,
  },
  {
    nombre: 'Texturado lino 01',
    familia: 'texturados',
    tono: 'claro',
    acabado: 'Texturado',
    veta: 'texturado',
    color: '#d8d0c3',
    destacado: true,
  },
  {
    nombre: 'Texturado lino 02',
    familia: 'texturados',
    tono: 'medio',
    acabado: 'Texturado',
    veta: 'texturado',
    color: '#b9ae9e',
  },
  {
    nombre: 'Texturado piedra 01',
    familia: 'texturados',
    tono: 'medio',
    acabado: 'Texturado',
    veta: 'texturado',
    color: '#a8a39b',
    destacado: true,
  },
  {
    nombre: 'Texturado piedra 02',
    familia: 'texturados',
    tono: 'oscuro',
    acabado: 'Texturado',
    veta: 'texturado',
    color: '#6f6a63',
  },
  {
    nombre: 'Texturado tela 01',
    familia: 'texturados',
    tono: 'claro',
    acabado: 'Texturado',
    veta: 'texturado',
    color: '#c2b6a3',
  },
  {
    nombre: 'Brillante blanco 01',
    familia: 'especiales',
    tono: 'claro',
    acabado: 'Brillo',
    veta: 'especial',
    color: '#f5f4f0',
  },
  {
    nombre: 'Mate profundo 01',
    familia: 'especiales',
    tono: 'oscuro',
    acabado: 'Soft-touch',
    veta: 'especial',
    color: '#262626',
    destacado: true,
  },
  {
    nombre: 'Metalizado 01',
    familia: 'especiales',
    tono: 'medio',
    acabado: 'Brillo',
    veta: 'especial',
    color: '#8e8c88',
  },
]

// ── Preguntas frecuentes: solo respuestas confirmadas por TRES D (PH-018, PH-027, PH-028, PH-029, PH-030) ──

export const FAQ_COMUNES = [
  {
    pregunta: '¿La medición tiene costo?',
    respuesta: 'No. Vamos a tu casa u obra y medimos sin costo.',
  },
  {
    pregunta: '¿Puedo ver el diseño antes de que lo fabriquen?',
    respuesta: 'Sí. Antes de fabricar te entregamos un render del mueble para que lo apruebes.',
  },
  {
    pregunta: '¿Quién hace la instalación?',
    respuesta: 'Nuestro propio equipo. Lo fabricamos en nuestro taller y lo instalamos nosotros.',
  },
  {
    pregunta: '¿Qué formas de pago aceptan?',
    respuesta: 'Seña, tarjeta de crédito sin interés, e-check y contado.',
  },
  {
    pregunta: '¿Qué cubre la garantía?',
    respuesta:
      'Todos nuestros muebles cuentan con la garantía legal correspondiente y el respaldo de TRES D frente a defectos de fabricación e instalación. Cubre fallas atribuibles a la fabricación, los materiales o la instalación realizada por nuestro equipo, según las condiciones de cada presupuesto. No cubre golpes o roturas producidas por el usuario, uso inadecuado, modificaciones o reparaciones de terceros, daños por humedad o filtraciones ajenas al producto, ni el desgaste normal de algunos componentes.',
  },
]

// ── Tipologías (D-020): orden por prioridad comercial ──

type TipologiaSeed = {
  nombre: string
  slug: string
  titular: string
  resumen: string
  cta: string
  portada: ClaveImagen
  galeria: ClaveImagen[]
  afines: [string, string]
}

export const TIPOLOGIAS: TipologiaSeed[] = [
  {
    nombre: 'Cocinas',
    slug: 'cocinas',
    titular: 'Cocinas a medida',
    resumen:
      'Bajo mesadas, alacenas y columnas diseñadas para tu espacio, fabricadas en nuestro taller e instaladas por nuestro equipo.',
    cta: 'Cotizá tu cocina',
    portada: 'cocina',
    galeria: ['hero', 'detalleCantos', 'detalleInterior'],
    afines: ['banos', 'placares'],
  },
  {
    nombre: 'Placares',
    slug: 'placares',
    titular: 'Placares a medida',
    resumen:
      'Placares con el interior pensado para lo que guardás, a la medida exacta de la pared.',
    cta: 'Cotizá tu placard',
    portada: 'placard',
    galeria: ['detalleInterior', 'detalleCantos', 'instalacion'],
    afines: ['dormitorios', 'living'],
  },
  {
    nombre: 'Baños y vanitorys',
    slug: 'banos',
    titular: 'Vanitorys y muebles de baño a medida',
    resumen: 'Vanitorys y muebles de baño en melamina, a la medida exacta del espacio.',
    cta: 'Cotizá tu vanitory',
    portada: 'bano',
    galeria: ['detalleCantos', 'detalleInterior', 'instalacion'],
    afines: ['cocinas', 'placares'],
  },
  {
    nombre: 'Dormitorios',
    slug: 'dormitorios',
    titular: 'Muebles de dormitorio a medida',
    resumen: 'Muebles de dormitorio que aprovechan cada centímetro, diseñados con vos.',
    cta: 'Cotizá tu dormitorio',
    portada: 'dormitorio',
    galeria: ['placard', 'detalleInterior', 'detalleCantos'],
    afines: ['placares', 'living'],
  },
  {
    nombre: 'Living',
    slug: 'living',
    titular: 'Muebles de living a medida',
    resumen: 'Muebles de living diseñados para tu espacio y para cómo lo usás.',
    cta: 'Cotizá tu living',
    portada: 'living',
    galeria: ['detalleCantos', 'detalleInterior', 'instalacion'],
    afines: ['dormitorios', 'placares'],
  },
  {
    nombre: 'Oficinas y locales',
    slug: 'oficinas',
    titular: 'Muebles de oficina a medida',
    resumen:
      'Escritorios, guardado y mobiliario para oficinas y locales, con un solo interlocutor.',
    cta: 'Cotizá tu oficina',
    portada: 'oficina',
    galeria: ['detalleCantos', 'instalacion', 'detalleInterior'],
    afines: ['proyectos-personalizados', 'living'],
  },
  {
    nombre: 'Proyectos personalizados',
    slug: 'proyectos-personalizados',
    titular: 'Muebles a medida para proyectos especiales',
    resumen:
      'Cuando lo que necesitás no entra en una categoría, lo diseñamos y lo fabricamos igual.',
    cta: 'Cotizá tu proyecto',
    portada: 'personalizado',
    galeria: ['detalleCantos', 'detalleInterior', 'instalacion'],
    afines: ['oficinas', 'cocinas'],
  },
]

// ── Proyectos: el caso real de 85 departamentos (PH-013) + ejemplos marcados como tales ──

type ProyectoSeed = {
  titulo: string
  slug: string
  tipo: 'vivienda' | 'multi-unidad' | 'oficina' | 'comercial'
  unidades?: number
  alcance: string
  resumen: string
  portada: ClaveImagen
  galeria: { imagen: ClaveImagen; ambiente: Ambiente }[]
  tipologias: string[]
  destacado?: boolean
  /** Relato (desafío, solución, resultado): párrafos y títulos con "## ". Solo hechos confirmados. */
  relato?: string[]
}

export const PROYECTOS: ProyectoSeed[] = [
  {
    titulo: 'Edificio residencial · 85 unidades',
    slug: 'edificio-85-departamentos',
    tipo: 'multi-unidad',
    unidades: 85,
    alcance: 'Cocinas, vanitorys, placares y equipamiento de oficinas',
    resumen:
      'Fabricamos e instalamos el mobiliario de un edificio de 85 departamentos para una constructora: cocinas, vanitorys, placares y parte del equipamiento de oficinas, con un mismo estándar en cada unidad.',
    portada: 'edificio',
    galeria: [
      { imagen: 'cocina', ambiente: 'cocina' },
      { imagen: 'bano', ambiente: 'bano' },
      { imagen: 'placard', ambiente: 'placard' },
      { imagen: 'oficina', ambiente: 'oficina' },
      { imagen: 'detalleCantos', ambiente: 'detalle' },
      { imagen: 'instalacion', ambiente: 'instalacion' },
    ],
    tipologias: ['cocinas', 'banos', 'placares', 'oficinas'],
    destacado: true,
    // Solo lo confirmado (docs/01 §3.3): alcance, fabricación propia e instalación con equipo
    // propio. Nombre, ubicación, año y constructora siguen en PH-013.
    relato: [
      '## El desafío',
      'Un edificio entero, no un ambiente: 85 departamentos con cocina, vanitory y placares que tenían que quedar iguales, más parte del equipamiento de oficinas.',
      '## Cómo lo resolvimos',
      'Fabricamos todo el mobiliario en nuestro taller de Plottier y lo instaló nuestro propio equipo, unidad por unidad.',
      '## El resultado',
      '85 departamentos equipados, cada uno con el mismo estándar.',
    ],
  },
  {
    titulo: 'Cocina en vivienda (ejemplo)',
    slug: 'ejemplo-cocina-vivienda',
    tipo: 'vivienda',
    alcance: 'Cocina completa',
    resumen:
      'Proyecto de ejemplo para diseñar la página. Se reemplaza por una obra real con fotos (PH-034).',
    portada: 'cocina',
    galeria: [
      { imagen: 'hero', ambiente: 'cocina' },
      { imagen: 'detalleCantos', ambiente: 'detalle' },
    ],
    tipologias: ['cocinas'],
  },
  {
    titulo: 'Placares en departamento (ejemplo)',
    slug: 'ejemplo-placares-departamento',
    tipo: 'vivienda',
    alcance: 'Placares y dormitorio',
    resumen:
      'Proyecto de ejemplo para diseñar la página. Se reemplaza por una obra real con fotos (PH-034).',
    portada: 'placard',
    galeria: [
      { imagen: 'dormitorio', ambiente: 'dormitorio' },
      { imagen: 'detalleInterior', ambiente: 'placard' },
    ],
    tipologias: ['placares', 'dormitorios'],
  },
  {
    titulo: 'Oficina (ejemplo)',
    slug: 'ejemplo-oficina',
    tipo: 'oficina',
    alcance: 'Escritorios y guardado',
    resumen:
      'Proyecto de ejemplo para diseñar la página. Se reemplaza por una obra real con fotos (PH-034).',
    portada: 'oficina',
    galeria: [
      { imagen: 'oficina', ambiente: 'oficina' },
      { imagen: 'instalacion', ambiente: 'instalacion' },
    ],
    tipologias: ['oficinas'],
  },
]

// ── Zona de trabajo confirmada (PH-005, usuaria 2026-09-24) ──

export const ZONA: { localidad: string; provincia: 'neuquen' | 'rio-negro' }[] = [
  ...[
    'Plottier',
    'Neuquén Capital',
    'Senillosa',
    'Centenario',
    'Zapala',
    'Caviahue',
    'Copahue',
    'Las Ovejas',
    'Añelo',
    'Rincón de los Sauces',
    'Loncopué',
  ].map((localidad) => ({ localidad, provincia: 'neuquen' as const })),
  ...['Cipolletti', 'General Roca', 'Catriel', 'Allen'].map((localidad) => ({
    localidad,
    provincia: 'rio-negro' as const,
  })),
]
