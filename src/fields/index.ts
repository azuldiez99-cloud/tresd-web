import type { Field, GroupField, TextField } from 'payload'

// Campos reutilizables (docs/05 §5).

/** Convierte texto en español a slug: sin tildes, ñ → n, minúsculas, guiones. */
export function slugify(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Slug de la URL. Se genera una sola vez desde `fuente` si queda vacío; después solo cambia si
 * alguien lo edita a mano (así cambiar un nombre no rompe una URL publicada). D-025.
 */
export const slug = (fuente: string): TextField => ({
  name: 'slug',
  type: 'text',
  label: 'Slug (parte de la URL)',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description:
      'Se completa solo al guardar. Minúsculas, sin tildes y con guiones. Si lo cambiás en algo publicado, se crea una redirección 301.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const origen = data?.[fuente]
        return typeof origen === 'string' ? slugify(origen) : value
      },
    ],
  },
  validate: (v: string | null | undefined) =>
    (typeof v === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)) ||
    'Solo minúsculas, números y guiones (sin tildes ni espacios).',
})

export const esPlaceholder: Field = {
  name: 'esPlaceholder',
  type: 'checkbox',
  label: 'Contenido de ejemplo',
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description:
      'Marcar si este contenido es de ejemplo y todavía no es real (docs/PLACEHOLDERS.md).',
  },
}

export const TEMAS_FONDO = [
  { label: 'Crema (principal)', value: 'crema' },
  { label: 'Lino (alterno)', value: 'lino' },
  { label: 'Carbón (oscuro)', value: 'carbon' },
  { label: 'Nogal (madera oscura)', value: 'nogal' },
  { label: 'Cobre (solo bloque de presupuesto)', value: 'cobre' },
]

export const tema = (porDefecto = 'crema'): Field => ({
  name: 'tema',
  type: 'select',
  label: 'Fondo',
  defaultValue: porDefecto,
  options: TEMAS_FONDO,
  required: true,
  admin: { description: 'No repitas el mismo fondo en dos secciones seguidas.' },
})

/** Campos comunes a todos los bloques de sección. */
export const camposDeBloque = (temaPorDefecto = 'crema'): Field[] => [
  {
    type: 'row',
    fields: [
      tema(temaPorDefecto),
      {
        name: 'idAncla',
        type: 'text',
        label: 'Ancla (opcional)',
        admin: { description: 'Para links del tipo /#proceso. Minúsculas y guiones.' },
        validate: (v: string | null | undefined) =>
          !v || /^[a-z0-9-]+$/.test(v) || 'Solo minúsculas, números y guiones.',
      },
      {
        name: 'oculto',
        type: 'checkbox',
        label: 'Ocultar sección',
        defaultValue: false,
        admin: { description: 'La sección no se muestra, pero no se borra.' },
      },
    ],
  },
]

const COLECCIONES_ENLAZABLES = ['paginas', 'tipologias', 'proyectos', 'guias'] as const

/** Link interno (a un documento), externo (URL) o ancla dentro de la página. */
export const link = (name = 'link', label = 'Link'): GroupField => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'tipo',
          type: 'radio',
          label: 'Tipo',
          defaultValue: 'interno',
          options: [
            { label: 'Página del sitio', value: 'interno' },
            { label: 'Ruta fija', value: 'ruta' },
            { label: 'URL externa', value: 'externo' },
          ],
          admin: { layout: 'horizontal' },
        },
        {
          name: 'nuevaPestana',
          type: 'checkbox',
          label: 'Abrir en otra pestaña',
          defaultValue: false,
        },
      ],
    },
    {
      name: 'documento',
      type: 'relationship',
      label: 'Página',
      relationTo: [...COLECCIONES_ENLAZABLES],
      admin: { condition: (_, s) => s?.tipo === 'interno' },
    },
    {
      name: 'ruta',
      type: 'text',
      label: 'Ruta',
      admin: {
        condition: (_, s) => s?.tipo === 'ruta',
        description: 'Ruta del sitio, p. ej. /constructoras, /presupuesto o /#proceso.',
      },
      validate: (
        v: string | null | undefined,
        { siblingData }: { siblingData: { tipo?: string } },
      ) =>
        siblingData?.tipo !== 'ruta' ||
        (typeof v === 'string' && v.startsWith('/')) ||
        'Tiene que empezar con /.',
    },
    {
      name: 'url',
      type: 'text',
      label: 'URL',
      admin: { condition: (_, s) => s?.tipo === 'externo' },
      validate: (
        v: string | null | undefined,
        { siblingData }: { siblingData: { tipo?: string } },
      ) =>
        siblingData?.tipo !== 'externo' ||
        (typeof v === 'string' && /^https?:\/\//.test(v)) ||
        'Tiene que empezar con https://.',
    },
  ],
})

/** Llamada a la acción (docs/09 §2). */
export const cta = (name = 'cta', label = 'Botón'): GroupField => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Texto',
          maxLength: 28,
          admin: {
            description: 'Verbo + objeto, en voseo, máx. 4 palabras. Ej.: "Pedí tu presupuesto".',
          },
        },
        {
          name: 'accion',
          type: 'select',
          label: 'Acción',
          defaultValue: 'link',
          options: [
            { label: 'Ir a un link', value: 'link' },
            { label: 'Abrir formulario de presupuesto', value: 'presupuesto' },
            { label: 'Abrir WhatsApp', value: 'whatsapp' },
          ],
        },
        {
          name: 'variante',
          type: 'select',
          label: 'Estilo',
          defaultValue: 'primario',
          options: [
            { label: 'Primario', value: 'primario' },
            { label: 'Secundario', value: 'secundario' },
          ],
        },
      ],
    },
    { ...link('link', 'Destino'), admin: { condition: (_, s) => s?.accion === 'link' } },
    {
      name: 'idTracking',
      type: 'text',
      label: 'ID de medición (opcional)',
      admin: {
        description: 'Nombre para identificar el clic en analytics, p. ej. hero-presupuesto.',
      },
    },
  ],
})

/** Dato de contacto con marca de confirmado (docs/05 §4): el schema solo publica los confirmados. */
export const datoContacto = (
  name: string,
  label: string,
  opciones: { tipo?: 'text' | 'email' | 'textarea'; descripcion?: string } = {},
): GroupField => ({
  name,
  type: 'group',
  label,
  admin: { description: opciones.descripcion },
  fields: [
    {
      type: 'row',
      fields: [
        opciones.tipo === 'email'
          ? { name: 'valor', type: 'email', label: 'Valor' }
          : opciones.tipo === 'textarea'
            ? { name: 'valor', type: 'textarea', label: 'Valor' }
            : { name: 'valor', type: 'text', label: 'Valor' },
        {
          name: 'confirmado',
          type: 'checkbox',
          label: 'Confirmado',
          defaultValue: false,
          admin: {
            description: 'Solo los datos confirmados se publican para Google (schema.org).',
          },
        },
      ],
    },
  ],
})
