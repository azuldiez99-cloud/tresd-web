import type { GlobalConfig } from 'payload'

import { anyone, isAdminField, isEditorOrAdmin } from '@/access'
import { revalidarGlobal } from '@/hooks/revalidate'

// Ajustes generales (docs/05 §4). La analítica solo la ve y edita un administrador.
export const Ajustes: GlobalConfig = {
  slug: 'ajustes',
  label: 'Ajustes',
  admin: { group: 'Configuración' },
  access: { read: anyone, update: isEditorOrAdmin },
  hooks: { afterChange: [revalidarGlobal({ tags: ['ajustes'], layout: true })] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            {
              name: 'nombreSitio',
              type: 'text',
              label: 'Nombre del sitio',
              defaultValue: 'TRES D Amoblamientos',
            },
            {
              name: 'marca',
              type: 'group',
              label: 'Logo',
              admin: {
                description:
                  'Wordmark horizontal, idealmente SVG, con fondo transparente. Sin logo, se muestra el nombre del sitio en texto.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'logo',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Sobre fondos claros',
                    },
                    {
                      name: 'logoSobreOscuro',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Sobre fondos oscuros y fotos',
                    },
                  ],
                },
              ],
            },
            {
              name: 'seoPorDefecto',
              type: 'group',
              label: 'SEO por defecto',
              fields: [
                {
                  name: 'plantillaTitulo',
                  type: 'text',
                  label: 'Plantilla de título',
                  defaultValue: '%s · TRES D Amoblamientos',
                  admin: {
                    description: '%s se reemplaza por el título de cada página (docs/08 §2).',
                  },
                },
                {
                  name: 'descripcion',
                  type: 'textarea',
                  label: 'Descripción por defecto',
                  maxLength: 160,
                },
                {
                  name: 'imagenOG',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Imagen para compartir (1200 × 630)',
                },
              ],
            },
          ],
        },
        {
          label: 'Funciones',
          fields: [
            {
              name: 'flags',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'mostrarProductos',
                  type: 'checkbox',
                  label: 'Mostrar productos / tienda',
                  defaultValue: false,
                  admin: { description: 'Fase 5 (D-008). Dejar apagado en la v1.' },
                },
                {
                  name: 'mostrarTestimonios',
                  type: 'checkbox',
                  label: 'Mostrar testimonios',
                  defaultValue: false,
                  admin: { description: 'Solo se muestran los testimonios autorizados.' },
                },
                {
                  name: 'mostrarAvisosPlaceholder',
                  type: 'checkbox',
                  label: 'Mostrar avisos de contenido de ejemplo',
                  defaultValue: true,
                  admin: {
                    description:
                      'Marca en pantalla los datos e imágenes de ejemplo. En producción se apaga (docs/11 §5).',
                  },
                },
              ],
            },
            {
              name: 'avisoImagenesIlustrativas',
              type: 'text',
              label: 'Aviso de imágenes ilustrativas',
              defaultValue: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
              maxLength: 90,
              admin: {
                description:
                  'Se muestra siempre en los proyectos marcados como "Imágenes ilustrativas" (docs/11 §4), también en producción.',
              },
            },
          ],
        },
        {
          label: 'Páginas de tipología',
          fields: [
            {
              name: 'plantillaTipologia',
              type: 'group',
              label: 'Textos fijos de las páginas de tipología',
              admin: {
                description:
                  'Títulos de las secciones que comparten las 7 páginas de /muebles-a-medida. El contenido de cada sección sale de la tipología.',
              },
              fields: [
                {
                  name: 'tituloGaleria',
                  type: 'text',
                  label: 'Galería',
                  defaultValue: 'Qué resolvemos',
                  required: true,
                },
                {
                  name: 'tituloMateriales',
                  type: 'text',
                  label: 'Materiales sugeridos',
                  defaultValue: 'Placas que funcionan acá',
                  required: true,
                },
                {
                  name: 'linkMateriales',
                  type: 'text',
                  label: 'Link al catálogo',
                  defaultValue: 'Explorá los materiales',
                  required: true,
                },
                {
                  name: 'tituloProceso',
                  type: 'text',
                  label: 'Proceso',
                  defaultValue: 'Cómo trabajamos',
                  required: true,
                },
                {
                  name: 'linkProceso',
                  type: 'text',
                  label: 'Link al proceso completo',
                  defaultValue: 'Mirá el proceso completo',
                  required: true,
                },
                {
                  name: 'tituloProyectos',
                  type: 'text',
                  label: 'Proyectos relacionados',
                  defaultValue: 'Proyectos',
                  required: true,
                },
                {
                  name: 'tituloPreguntas',
                  type: 'text',
                  label: 'Preguntas frecuentes',
                  defaultValue: 'Preguntas frecuentes',
                  required: true,
                },
                {
                  name: 'tituloAfines',
                  type: 'text',
                  label: 'Tipologías afines',
                  defaultValue: 'También fabricamos',
                  required: true,
                },
                {
                  name: 'tituloGuias',
                  type: 'text',
                  label: 'Guías relacionadas',
                  defaultValue: 'Para leer antes de decidir',
                  required: true,
                  admin: {
                    description: 'Solo aparece si alguna guía está relacionada con la tipología.',
                  },
                },
                {
                  name: 'tituloCierre',
                  type: 'text',
                  label: 'Llamado final',
                  defaultValue: '¿Lo hacemos? Contanos qué necesitás.',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Páginas de proyecto',
          fields: [
            {
              name: 'plantillaProyecto',
              type: 'group',
              label: 'Textos fijos de las páginas de proyecto',
              admin: {
                description:
                  'Títulos y botones que comparten todas las páginas de /proyectos. El contenido de cada página sale del proyecto.',
              },
              fields: [
                {
                  name: 'tituloGaleria',
                  type: 'text',
                  label: 'Galería por ambiente',
                  defaultValue: 'Ambiente por ambiente',
                  required: true,
                },
                {
                  name: 'rotuloSiguiente',
                  type: 'text',
                  label: 'Proyecto siguiente',
                  defaultValue: 'Proyecto siguiente',
                  required: true,
                },
                {
                  name: 'tituloCierre',
                  type: 'text',
                  label: 'Llamado final',
                  defaultValue: '¿Tenés un proyecto parecido? Contanos qué necesitás.',
                  required: true,
                },
                {
                  name: 'ctaCierre',
                  type: 'text',
                  label: 'Botón del llamado final',
                  defaultValue: 'Pedí tu presupuesto',
                  required: true,
                },
                {
                  name: 'tituloCierreObra',
                  type: 'text',
                  label: 'Llamado final en obras de múltiples unidades',
                  defaultValue: '¿Tenés una obra de varias unidades? Cotizala con nosotros.',
                  required: true,
                },
                {
                  name: 'ctaCierreObra',
                  type: 'text',
                  label: 'Botón en obras de múltiples unidades',
                  defaultValue: 'Cotizá una obra similar',
                  required: true,
                  admin: { description: 'Lleva al formulario de /constructoras.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Guías',
          fields: [
            {
              name: 'plantillaGuia',
              type: 'group',
              label: 'Textos fijos de las guías',
              admin: {
                description:
                  'Títulos y botones que comparten todas las páginas de /guias. El contenido de cada guía sale de la guía.',
              },
              fields: [
                {
                  name: 'tituloTipologias',
                  type: 'text',
                  label: 'Tipologías relacionadas',
                  defaultValue: 'Lo fabricamos a tu medida',
                  required: true,
                },
                {
                  name: 'tituloOtras',
                  type: 'text',
                  label: 'Otras guías',
                  defaultValue: 'Otras guías',
                  required: true,
                },
                {
                  name: 'tituloCierre',
                  type: 'text',
                  label: 'Llamado final',
                  defaultValue: '¿Ya tenés las medidas? Contanos qué necesitás.',
                  required: true,
                },
                {
                  name: 'ctaCierre',
                  type: 'text',
                  label: 'Botón del llamado final',
                  defaultValue: 'Pedí tu presupuesto',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Página no encontrada',
          fields: [
            {
              name: 'pagina404',
              type: 'group',
              label: 'Página no encontrada (404)',
              admin: {
                description:
                  'Lo que ve quien llega a un link roto o viejo. Los links a tipologías, proyectos, materiales y contacto se arman solos.',
              },
              fields: [
                {
                  name: 'titular',
                  type: 'text',
                  label: 'Titular',
                  defaultValue: 'Esta página no existe, pero tu mueble sí puede.',
                  required: true,
                  maxLength: 80,
                },
                {
                  name: 'texto',
                  type: 'textarea',
                  label: 'Texto',
                  defaultValue:
                    'Puede que el link esté viejo o mal escrito. Te dejamos por dónde seguir.',
                  maxLength: 200,
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'ctaPresupuesto',
                      type: 'text',
                      label: 'Botón a presupuesto',
                      defaultValue: 'Pedí tu presupuesto',
                      required: true,
                    },
                    {
                      name: 'ctaInicio',
                      type: 'text',
                      label: 'Link al inicio',
                      defaultValue: 'Volvé al inicio',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'tituloLinks',
                  type: 'text',
                  label: 'Título de los links',
                  defaultValue: 'Por dónde seguir',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Catálogo de materiales',
          fields: [
            {
              name: 'plantillaCatalogo',
              type: 'group',
              label: 'Textos fijos de la ficha de una placa',
              admin: {
                description:
                  'El mensaje de WhatsApp se edita en Contacto → Mensajes de WhatsApp → Desde una placa.',
              },
              fields: [
                {
                  name: 'ctaConsulta',
                  type: 'text',
                  label: 'Botón de consulta por WhatsApp',
                  defaultValue: 'Consultar por esta placa',
                  required: true,
                },
                {
                  name: 'rotuloUsos',
                  type: 'text',
                  label: 'Rótulo de las tipologías que la sugieren',
                  defaultValue: 'Usala en',
                  required: true,
                },
                {
                  name: 'rotuloCombinaciones',
                  type: 'text',
                  label: 'Rótulo de las placas que combinan',
                  defaultValue: 'Combina con',
                  required: true,
                },
                {
                  name: 'ctaCorte',
                  type: 'text',
                  label: 'Link al servicio de taller',
                  defaultValue: 'Pedir corte en este material',
                  maxLength: 40,
                  admin: {
                    description:
                      'Abre el formulario de /servicio-de-taller con la placa elegida. Vacío: no se muestra.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Formularios',
          fields: [
            {
              name: 'textosFormulario',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'exito',
                  type: 'textarea',
                  label: 'Mensaje de éxito',
                  defaultValue: 'Recibimos tu consulta, {nombre}.',
                  admin: { description: '{nombre} se reemplaza por el nombre de la persona.' },
                },
                {
                  name: 'queSigue',
                  type: 'textarea',
                  label: 'Qué pasa ahora',
                  admin: { description: 'Próximos pasos y plazo de respuesta (PH-023).' },
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'tituloPasos',
                      type: 'text',
                      label: '/presupuesto: título de los pasos',
                      defaultValue: 'Qué pasa después',
                      admin: {
                        description:
                          'Columna al lado del formulario; los pasos salen del Proceso del home.',
                      },
                    },
                    {
                      name: 'tituloContacto',
                      type: 'text',
                      label: '/presupuesto: título de los datos de contacto',
                      defaultValue: '¿Preferís hablar?',
                    },
                  ],
                },
                {
                  name: 'error',
                  type: 'textarea',
                  label: 'Mensaje de error del servidor',
                  defaultValue:
                    'No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp: no perdiste lo que escribiste.',
                },
                {
                  name: 'enviarAcuse',
                  type: 'checkbox',
                  label: 'Enviar email de acuse al cliente',
                  defaultValue: false,
                },
                {
                  name: 'asuntoAcuse',
                  type: 'text',
                  label: 'Asunto del acuse',
                  defaultValue: 'Recibimos tu consulta',
                  admin: { condition: (_, s) => Boolean(s?.enviarAcuse) },
                },
                {
                  name: 'textoAcuse',
                  type: 'textarea',
                  label: 'Texto del acuse',
                  admin: {
                    condition: (_, s) => Boolean(s?.enviarAcuse),
                    description:
                      'Va después del saludo con el nombre. Qué pasa ahora y en cuánto respondemos (PH-023). Sin este texto, el acuse no se envía.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Analítica',
          fields: [
            {
              name: 'analytics',
              type: 'group',
              label: false,
              access: { read: isAdminField, update: isAdminField },
              fields: [
                {
                  name: 'gaId',
                  type: 'text',
                  label: 'ID de Google Analytics (opcional)',
                  admin: { description: 'Se usa solo con consentimiento de cookies (docs/08 §7).' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
