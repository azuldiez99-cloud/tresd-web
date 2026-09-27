import type { DatosContacto } from '@/lib/contacto'
import type { Home, Pagina } from '@/payload-types'

/** Un bloque del home o de una página del CMS, tal como llega (mismas secciones, mismo componente). */
export type BloqueHome = NonNullable<Home['layout']>[number] | NonNullable<Pagina['layout']>[number]

/** Bloque de un tipo concreto: `Bloque<'hero'>`. */
export type Bloque<T extends BloqueHome['blockType']> = Extract<BloqueHome, { blockType: T }>

/** Lo que toda sección necesita además de su bloque, resuelto una vez por página. */
export type ContextoSeccion = {
  /** Marca "Ejemplo" en el contenido placeholder (Ajustes → mostrarAvisosPlaceholder). */
  mostrarAvisos: boolean
  /** wa.me del WhatsApp general, para CTAs con acción WhatsApp (null si no está confirmado). */
  whatsapp: string | null
  /** Aviso obligatorio en proyectos con imágenes ilustrativas (Ajustes, docs/11 §4). */
  avisoIlustrativas: string
  /** Datos de contacto publicables del global Contacto (null si la página no los necesita). */
  contacto: DatosContacto | null
  /** Datos que precargan el formulario de presupuesto desde esta página (`?tipologia=`). */
  parametrosPresupuesto?: Record<string, string>
  /** Ruta de la página (origen de las consultas que se envían desde ella). */
  ruta?: string
}
