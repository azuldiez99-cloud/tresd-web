import type { Block } from 'payload'

import { Cita } from './Cita/config'
import { Contacto } from './Contacto/config'
import { CtaPresupuesto } from './CtaPresupuesto/config'
import { Experiencia } from './Experiencia/config'
import { Fabricacion } from './Fabricacion/config'
import { Galeria } from './Galeria/config'
import { Hero } from './Hero/config'
import { ImagenCompleta } from './ImagenCompleta/config'
import { MaterialesAdelanto } from './MaterialesAdelanto/config'
import { PreguntasFrecuentes } from './PreguntasFrecuentes/config'
import { Proceso } from './Proceso/config'
import { ProyectoDestacado } from './ProyectoDestacado/config'
import { QueFabricamos } from './QueFabricamos/config'
import { QuienesSomos } from './QuienesSomos/config'
import { Servicios } from './Servicios/config'
import { Split } from './Split/config'
import { TextoRico } from './TextoRico/config'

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

/** Secciones del home, en el orden por defecto de docs/06 §2, más los genéricos. */
export const bloquesHome: Block[] = [
  Hero,
  QuienesSomos,
  Servicios,
  Experiencia,
  QueFabricamos,
  MaterialesAdelanto,
  Fabricacion,
  Proceso,
  ProyectoDestacado,
  CtaPresupuesto,
  Contacto,
  ...bloquesGenericos,
]
