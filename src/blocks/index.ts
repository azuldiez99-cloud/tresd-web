import type { Block } from 'payload'

import { Cita } from './Cita/config'
import { Contacto } from './Contacto/config'
import { CtaPresupuesto } from './CtaPresupuesto/config'
import { Despiece } from './Despiece/config'
import { Experiencia } from './Experiencia/config'
import { Fabricacion } from './Fabricacion/config'
import { FormularioObra } from './FormularioObra/config'
import { FormularioTaller } from './FormularioTaller/config'
import { Galeria } from './Galeria/config'
import { Hero } from './Hero/config'
import { ImagenCompleta } from './ImagenCompleta/config'
import { MaterialesAdelanto } from './MaterialesAdelanto/config'
import { Muestrario } from './Muestrario/config'
import { PreguntasFrecuentes } from './PreguntasFrecuentes/config'
import { Proceso } from './Proceso/config'
import { ProyectoDestacado } from './ProyectoDestacado/config'
import { QueFabricamos } from './QueFabricamos/config'
import { QuienesSomos } from './QuienesSomos/config'
import { Servicios } from './Servicios/config'
import { Split } from './Split/config'
import { TextoRico } from './TextoRico/config'
import { ZonaTrabajo } from './ZonaTrabajo/config'

// Registro de bloques (docs/05 §5). El mapeo blockType → componente se agrega en la Fase 2.

/** Bloques genéricos: páginas, tipologías y proyectos. */
export const bloquesGenericos: Block[] = [
  TextoRico,
  Galeria,
  Cita,
  ImagenCompleta,
  Split,
  PreguntasFrecuentes,
]

/** Páginas del CMS (hub de tipologías, constructoras, nosotros, fabricación…): genéricos + secciones del home, los formularios de obra y de taller, el despiece y la zona de trabajo. */
export const bloquesPaginas: Block[] = [
  ...bloquesGenericos,
  // Nombre corto en la base solo acá: dentro de las versiones de páginas los enums del bloque pasan
  // el límite de 63 caracteres de Postgres. En el home conserva sus tablas (y sus datos).
  { ...QueFabricamos, dbName: 'que_fab' },
  QuienesSomos,
  { ...ProyectoDestacado, dbName: 'destacado' },
  Proceso,
  MaterialesAdelanto,
  Muestrario,
  FormularioObra,
  FormularioTaller,
  Despiece,
  Fabricacion,
  ZonaTrabajo,
  Contacto,
  CtaPresupuesto,
]

/** Secciones del home, en el orden por defecto de docs/06 §2, más los genéricos. */
export const bloquesHome: Block[] = [
  Hero,
  QuienesSomos,
  Servicios,
  Experiencia,
  QueFabricamos,
  Muestrario,
  MaterialesAdelanto,
  Fabricacion,
  Proceso,
  ProyectoDestacado,
  CtaPresupuesto,
  Contacto,
  ...bloquesGenericos,
]
