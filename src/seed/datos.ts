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

// ── Guías (Paso 5.4, D-043) ──
// Contenido de búsqueda de largo plazo. Medidas y recomendaciones de referencia del rubro, no datos
// de TRES D: van marcadas como ejemplo hasta que TRES D las revise (PH-046). Solo afirman lo
// confirmado de la empresa (muestras de material, medición sin costo). Los párrafos admiten links
// internos "[texto](/ruta)" y títulos H2 con "## ".

type BloqueGuiaSeed =
  | { tipo: 'texto'; parrafos: string[] }
  | { tipo: 'medidas'; titular: string; filas: [string, string][]; nota?: string }
  | { tipo: 'imagen'; imagen: ClaveImagen; epigrafe?: string }

type GuiaSeed = {
  titulo: string
  slug: string
  resumen: string
  portada: ClaveImagen
  contenido: BloqueGuiaSeed[]
  tipologias: string[]
}

export const GUIAS: GuiaSeed[] = [
  {
    titulo: 'Cómo elegir la melamina para tus muebles',
    slug: 'como-elegir-melamina',
    resumen:
      'Qué mirar en una placa antes de decidir: el color con la luz de tu casa, la familia, el espesor, los cantos y el lugar donde va a estar el mueble.',
    portada: 'tallerPlacas',
    tipologias: ['cocinas', 'placares', 'banos'],
    contenido: [
      {
        tipo: 'texto',
        parrafos: [
          'Una placa de melamina es un tablero de aglomerado o de MDF revestido de los dos lados con un papel decorativo impregnado en resina. Ese papel le da el color y la veta, y hace que la superficie aguante el uso diario y se limpie con un paño húmedo.',
          'Elegir bien no es solo elegir un color: también importan la familia, el espesor, los cantos y el lugar donde va a estar el mueble.',
          '## Mirá el color con la luz de tu casa',
          'Una textura en pantalla nunca se ve igual que la placa. Si podés, pedí una muestra y mirala de día y de noche, apoyada junto al piso, la mesada o la pared que la va a acompañar.',
          'En el [catálogo de materiales](/materiales) podés filtrar por familia y tono hasta quedarte con dos o tres opciones. Después, la decisión se toma con la muestra en la mano.',
          '## Maderas, lisos y texturados',
          'Las maderas suman calidez y disimulan mejor las marcas del uso diario. Los lisos claros agrandan los espacios chicos; los lisos oscuros son elegantes, pero muestran más las huellas y el polvo. Los texturados tienen relieve al tacto y lucen en los frentes que se ven de cerca.',
          'Una combinación que funciona en muchos espacios: la estructura en un liso claro y los frentes en una madera.',
          '## Espesor y cantos',
          'En muebles de melamina, lo habitual es usar placas de 18 mm para la estructura, los estantes y las puertas, y un fondo más delgado atrás. El canto es la tira que cubre el borde de la placa: la protege de la humedad y de los golpes, y puede ir del mismo color o de uno que contraste.',
          'En los bordes que se tocan y se golpean, como los frentes de cajones y puertas, conviene un canto más grueso; en las partes internas alcanza con uno fino.',
        ],
      },
      {
        tipo: 'medidas',
        titular: 'Espesores y cantos de referencia',
        filas: [
          ['Estructura, estantes y puertas', '18 mm'],
          ['Fondos', '3 a 5,5 mm'],
          ['Canto en frentes y bordes expuestos', '2 mm'],
          ['Canto en partes internas', '0,45 mm'],
        ],
        nota: 'Son valores habituales en muebles de melamina. Los de tu mueble se definen en el diseño, según el uso de cada pieza.',
      },
      {
        tipo: 'imagen',
        imagen: 'detalleCantos',
        epigrafe: 'El canto cubre el borde de la placa. Imagen ilustrativa.',
      },
      {
        tipo: 'texto',
        parrafos: [
          '## Dónde va a estar el mueble',
          'Cerca del agua —bajo mesadas, vanitorys, lavaderos— el punto débil no es la cara de la placa sino sus bordes. Ahí importan un canto bien pegado en todo el contorno y no dejar agua estancada. Para esos lugares también hay placas con núcleo resistente a la humedad: consultanos si conviene en tu caso.',
          '¿Ya tenés una idea? Mirá cómo trabajamos las [cocinas a medida](/muebles-a-medida/cocinas) y los [vanitorys](/muebles-a-medida/banos).',
        ],
      },
    ],
  },
  {
    titulo: 'Placares a medida: medidas de referencia',
    slug: 'medidas-de-placares',
    resumen:
      'Profundidad, altura de los barrales, estantes y puertas: las medidas de las que parte un placard antes de ajustarlo a tu pared y a lo que guardás.',
    portada: 'placard',
    tipologias: ['placares', 'dormitorios'],
    contenido: [
      {
        tipo: 'texto',
        parrafos: [
          'Un placard a medida parte de unas pocas medidas que casi no cambian —las de la ropa y las del cuerpo— y se ajusta a lo que cambia en cada casa: el ancho de la pared, la altura del techo y lo que vas a guardar.',
          '## Profundidad',
          'Una percha con ropa ocupa unos 50 cm de ancho, así que el interior necesita entre 55 y 60 cm de profundidad para que las puertas cierren sin aplastar nada. Con puertas corredizas hay que sumar el espacio de los rieles.',
          'Si la pared no da para esa profundidad, se puede colgar la ropa de frente, con barrales extraíbles, o dedicar ese placard a estantes y cajones.',
          '## Barrales: según lo que colgás',
          'La ropa larga —tapados, vestidos— necesita entre 150 y 160 cm libres debajo del barral. Para la ropa corta —camisas, sacos, pantalones colgados— alcanzan 90 a 100 cm, y en un placard alto entran dos barrales, uno arriba del otro.',
          'El barral va unos centímetros por debajo del estante que tiene encima, para que las perchas entren y salgan sin trabarse.',
        ],
      },
      {
        tipo: 'medidas',
        titular: 'Medidas de referencia de un placard',
        filas: [
          ['Profundidad interior', '55 a 60 cm'],
          ['Espacio libre para ropa larga', '150 a 160 cm'],
          ['Espacio libre para ropa corta', '90 a 100 cm'],
          ['Separación entre estantes', '30 a 40 cm'],
        ],
        nota: 'Son puntos de partida. En la medición se ajustan a tu pared y a lo que vas a guardar.',
      },
      {
        tipo: 'texto',
        parrafos: [
          '## Estantes y cajones',
          'Para ropa doblada, los estantes rinden más cada 30 a 40 cm: más separados, las pilas se desarman. Los cajones conviene ubicarlos entre la cintura y el pecho, donde se ven y se abren sin agacharse. Arriba de todo, un maletero para lo que se usa poco: valijas, ropa de otra temporada.',
          '## Puertas batientes o corredizas',
          'Las batientes dejan ver todo el placard de una vez, pero necesitan espacio libre adelante para abrirse. Las corredizas no ocupan lugar al abrir y resuelven pasillos y dormitorios chicos, aunque dejan llegar a una parte por vez.',
        ],
      },
      {
        tipo: 'imagen',
        imagen: 'detalleInterior',
        epigrafe: 'Barral, estantes y cajones en un mismo módulo. Imagen ilustrativa.',
      },
      {
        tipo: 'texto',
        parrafos: [
          'Mirá cómo resolvemos los [placares a medida](/muebles-a-medida/placares) y los [muebles de dormitorio](/muebles-a-medida/dormitorios).',
        ],
      },
    ],
  },
  {
    titulo: 'Cocina a medida: medidas de referencia',
    slug: 'medidas-de-cocina',
    resumen:
      'Altura de la mesada, profundidad de bajo mesadas y alacenas, y el paso libre para moverse: las medidas con las que empieza el diseño de una cocina.',
    portada: 'cocina',
    tipologias: ['cocinas'],
    contenido: [
      {
        tipo: 'texto',
        parrafos: [
          'El diseño de una cocina empieza por un puñado de medidas de referencia: la altura de la mesada, la profundidad de los muebles y el espacio para moverse. Después se ajustan a quien cocina y a los electrodomésticos que van a ir.',
          '## Altura de la mesada',
          'La mesada terminada suele quedar entre 85 y 90 cm del piso. La referencia más cómoda es trabajar con los codos unos 10 a 15 cm por encima de la mesada: si en tu casa cocina alguien muy alto o muy bajo, vale la pena ajustarla.',
          '## Bajo mesadas',
          'Los bajo mesadas tienen alrededor de 60 cm de profundidad, la medida de la mesada y de la mayoría de los electrodomésticos de empotrar. Abajo llevan un zócalo retirado, para que los pies no choquen con los frentes.',
          'En los bajo mesadas, los cajones rinden más que las puertas: se ve lo que hay al fondo sin agacharse.',
          '## Alacenas',
          'Las alacenas son menos profundas, entre 30 y 35 cm, y se cuelgan dejando entre 55 y 65 cm libres sobre la mesada: lo justo para trabajar y para los electrodomésticos chicos. Sobre el anafe, la distancia la indica el fabricante de la campana.',
        ],
      },
      {
        tipo: 'medidas',
        titular: 'Medidas de referencia de una cocina',
        filas: [
          ['Altura de la mesada terminada', '85 a 90 cm'],
          ['Profundidad de bajo mesadas', '60 cm'],
          ['Profundidad de alacenas', '30 a 35 cm'],
          ['Espacio entre mesada y alacena', '55 a 65 cm'],
          ['Paso entre muebles enfrentados', 'desde 90 cm'],
        ],
        nota: 'Son referencias habituales. Las de tu cocina se definen en la medición, con los electrodomésticos que vas a usar.',
      },
      {
        tipo: 'texto',
        parrafos: [
          '## Circulación y electrodomésticos',
          'Entre dos muebles enfrentados conviene dejar al menos 90 cm de paso, y más si cocinan dos personas a la vez. Antes del diseño, anotá las medidas de la heladera, el horno y el lavavajillas —o de los modelos que pensás comprar—: cada uno pide su espacio y su ventilación según el fabricante.',
          'Mirá cómo trabajamos las [cocinas a medida](/muebles-a-medida/cocinas) y elegí la placa en el [catálogo de materiales](/materiales).',
        ],
      },
    ],
  },
]

// ── SEO on-page (Paso 4.1, docs/08 §2–3) ──
// Título sin la plantilla: con " · TRES D Amoblamientos" no pasa de 60 caracteres. Descripción de
// 140 a 160 caracteres, con la búsqueda de la página, un beneficio y una acción. Solo datos
// confirmados (taller en Plottier, zona, medición sin costo, render, Faplac, el caso de 85).
export type SeoSeed = {
  coleccion: 'paginas' | 'tipologias' | 'proyectos' | 'guias'
  slug: string
  title?: string
  description: string
}

export const SEO_HOME =
  'Diseñamos, fabricamos e instalamos muebles a medida en Neuquén y Río Negro: medición sin costo, render antes de fabricar y taller propio en Plottier.'

export const SEO: SeoSeed[] = [
  {
    coleccion: 'tipologias',
    slug: 'cocinas',
    title: 'Cocinas a medida en Neuquén',
    description:
      'Cocinas a medida en melamina: bajo mesadas, alacenas y columnas diseñadas para tu espacio y fabricadas en nuestro taller de Plottier. Pedí tu presupuesto.',
  },
  {
    coleccion: 'tipologias',
    slug: 'placares',
    title: 'Placares a medida en Neuquén',
    description:
      'Placares a medida con el interior pensado para lo que guardás, fabricados en melamina en nuestro taller de Plottier. Medición sin costo: pedí tu presupuesto.',
  },
  {
    coleccion: 'tipologias',
    slug: 'banos',
    title: 'Vanitorys y muebles de baño a medida',
    description:
      'Vanitorys y muebles de baño en melamina, a la medida exacta del espacio. Los fabricamos en Plottier y los instalamos en Neuquén y Río Negro. Pedí presupuesto.',
  },
  {
    coleccion: 'tipologias',
    slug: 'dormitorios',
    title: 'Muebles de dormitorio a medida',
    description:
      'Muebles de dormitorio que aprovechan cada centímetro: los diseñamos con vos, te mostramos un render antes de fabricar y los instala nuestro equipo. Consultanos.',
  },
  {
    coleccion: 'tipologias',
    slug: 'living',
    title: 'Muebles de living y racks a medida',
    description:
      'Racks de TV y muebles de living a medida, diseñados para tu espacio y para cómo lo usás, fabricados en nuestro taller de Plottier. Pedí tu presupuesto.',
  },
  {
    coleccion: 'tipologias',
    slug: 'oficinas',
    title: 'Muebles de oficina y locales a medida',
    description:
      'Escritorios, guardado y mobiliario para oficinas y locales, a medida y con un solo interlocutor: diseño, fabricación en Plottier e instalación. Consultanos.',
  },
  {
    coleccion: 'tipologias',
    slug: 'proyectos-personalizados',
    title: 'Proyectos especiales a medida',
    description:
      'Cuando lo que necesitás no entra en una categoría, lo diseñamos con vos, te mostramos un render y lo fabricamos en nuestro taller de Plottier. Contanos tu idea.',
  },
  {
    coleccion: 'paginas',
    slug: 'muebles-a-medida',
    title: 'Amoblamientos y muebles a medida',
    description:
      'Cocinas, placares, vanitorys, dormitorios, living y oficinas a medida: los diseñamos con vos, los fabricamos en Plottier y los instala nuestro propio equipo.',
  },
  {
    coleccion: 'paginas',
    slug: 'constructoras',
    title: 'Mobiliario para obras y constructoras',
    description:
      'Cocinas, vanitorys y placares para obras de múltiples unidades, fabricados en nuestro taller e instalados por nuestro equipo. Ya equipamos 85 departamentos.',
  },
  {
    coleccion: 'paginas',
    slug: 'proyectos',
    title: 'Proyectos de muebles a medida',
    description:
      'Lo que diseñamos, fabricamos e instalamos, desde una cocina hasta el mobiliario de un edificio de 85 departamentos. Mirá los proyectos y pedí tu presupuesto.',
  },
  {
    coleccion: 'paginas',
    slug: 'materiales',
    title: 'Catálogo de placas y melaminas',
    description:
      'Explorá las placas de melamina Faplac con las que trabajamos: filtrá por familia y tono, mirá cada textura de cerca y consultanos por la que te guste.',
  },
  {
    coleccion: 'paginas',
    slug: 'nosotros',
    title: 'Quiénes somos: taller en Plottier',
    description:
      'Somos TRES D, un taller de Plottier, Neuquén, que diseña, fabrica e instala muebles a medida en melamina para casas, departamentos, oficinas y edificios.',
  },
  {
    coleccion: 'paginas',
    slug: 'presupuesto',
    title: 'Presupuesto de muebles a medida',
    description:
      'Contanos qué mueble necesitás y te respondemos por WhatsApp o por email. La medición es sin costo y ves un render antes de fabricar. Pedí tu presupuesto.',
  },
  {
    coleccion: 'paginas',
    slug: 'contacto',
    title: 'Contacto: taller en Plottier, Neuquén',
    description:
      'Nuestro taller está en Plottier, Neuquén, y trabajamos en Neuquén y Río Negro. Escribinos por WhatsApp, llamanos o pedí tu presupuesto desde el sitio.',
  },
  {
    coleccion: 'paginas',
    slug: 'politica-de-privacidad',
    description:
      'Qué datos nos das cuando nos escribís, para qué los usamos, cuánto tiempo los guardamos y cómo podés pedir que los corrijamos o que los borremos.',
  },
  {
    coleccion: 'paginas',
    slug: 'arquitectos',
    title: 'Muebles a medida para arquitectos',
    description:
      'Fabricamos tu diseño con el detalle que especificaste: placas Faplac, herrajes Häfele y Grupo Euro, render antes de fabricar y taller propio en Plottier.',
  },
  {
    coleccion: 'paginas',
    slug: 'guias',
    title: 'Guías para muebles a medida',
    description:
      'Medidas de referencia, materiales y decisiones que conviene tomar con tiempo antes de encargar una cocina, un placard o un vanitory a medida. Leé las guías.',
  },
  {
    coleccion: 'guias',
    slug: 'como-elegir-melamina',
    title: 'Cómo elegir melamina para muebles',
    description:
      'Cómo elegir la melamina para tus muebles: el color con la luz de tu casa, maderas, lisos o texturados, espesores, cantos y placas para lugares con humedad.',
  },
  {
    coleccion: 'guias',
    slug: 'medidas-de-placares',
    title: 'Medidas de un placard a medida',
    description:
      'Las medidas de referencia de un placard a medida: profundidad, espacio para ropa larga y corta, estantes, cajones y puertas batientes o corredizas.',
  },
  {
    coleccion: 'guias',
    slug: 'medidas-de-cocina',
    title: 'Medidas de una cocina a medida',
    description:
      'Las medidas de referencia de una cocina a medida: altura de la mesada, profundidad de bajo mesadas y alacenas, espacio entre ellas y paso para circular.',
  },
  {
    coleccion: 'proyectos',
    slug: 'edificio-85-departamentos',
    description:
      'El mobiliario de un edificio de 85 departamentos: cocinas, vanitorys, placares y parte de las oficinas, fabricado e instalado con un mismo estándar por unidad.',
  },
]
