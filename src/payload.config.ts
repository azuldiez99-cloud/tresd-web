import { postgresAdapter } from '@payloadcms/db-postgres'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { es } from '@payloadcms/translations/languages/es'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { isAdmin, isEditorOrAdmin } from './access'
import { AcabadosMaterial } from './collections/AcabadosMaterial'
import { AdjuntosConsultas } from './collections/AdjuntosConsultas'
import { CategoriasMaterial } from './collections/CategoriasMaterial'
import { LineasMaterial } from './collections/LineasMaterial'
import { Consultas } from './collections/Consultas'
import { Guias } from './collections/Guias'
import { Materiales } from './collections/Materiales'
import { Media } from './collections/Media'
import { Paginas } from './collections/Paginas'
import { Productos } from './collections/Productos'
import { Proyectos } from './collections/Proyectos'
import { Testimonios } from './collections/Testimonios'
import { Tipologias } from './collections/Tipologias'
import { Users } from './collections/Users'
import { Ajustes } from './globals/Ajustes'
import { Contacto } from './globals/Contacto'
import { Footer } from './globals/Footer'
import { Home } from './globals/Home'
import { Navegacion } from './globals/Navegacion'
import { getEnv } from './lib/env'
import { origenesDelPanel } from './lib/origenes'
import { rutaPublica } from './lib/rutas'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const env = getEnv()

type DocSeo = { titulo?: string; nombre?: string; resumen?: string; slug?: string }

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · TRES D' },
    dateFormat: 'dd/MM/yyyy HH:mm',
    livePreview: {
      collections: ['paginas', 'tipologias', 'proyectos', 'guias'],
      globals: ['home'],
      url: ({ data, collectionConfig }) =>
        `${env.NEXT_PUBLIC_SITE_URL}${rutaPublica(collectionConfig?.slug, data?.slug)}`,
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 812 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: 'es',
  },
  collections: [
    Paginas,
    Tipologias,
    Proyectos,
    Guias,
    Testimonios,
    Materiales,
    CategoriasMaterial,
    LineasMaterial,
    AcabadosMaterial,
    Consultas,
    AdjuntosConsultas,
    Media,
    Productos,
    Users,
  ],
  globals: [Home, Contacto, Navegacion, Footer, Ajustes],
  editor: lexicalEditor(),
  secret: env.PAYLOAD_SECRET,
  serverURL: env.NEXT_PUBLIC_SITE_URL,
  // Desde dónde /admin acepta la sesión: en desarrollo, también localhost y la red local.
  csrf: origenesDelPanel(env.NEXT_PUBLIC_SITE_URL),
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: { connectionString: env.DATABASE_URL },
  }),
  sharp,
  plugins: [
    seoPlugin({
      collections: ['paginas', 'tipologias', 'proyectos', 'guias'],
      globals: ['home'],
      uploadsCollection: 'media',
      tabbedUI: true,
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'noIndexar',
          type: 'checkbox',
          label: 'Ocultar de los buscadores',
          defaultValue: false,
          admin: {
            description:
              'La página no aparece en Google ni en el sitemap (sus links se siguen). Ej.: política de privacidad.',
          },
        },
      ],
      generateTitle: ({ doc }) => {
        const d = doc as DocSeo
        return d?.titulo ?? d?.nombre ?? 'TRES D Amoblamientos'
      },
      generateDescription: ({ doc }) => (doc as DocSeo)?.resumen ?? '',
      generateURL: ({ doc, collectionSlug }) =>
        `${env.NEXT_PUBLIC_SITE_URL}${rutaPublica(collectionSlug, (doc as DocSeo)?.slug)}`,
    }),
    redirectsPlugin({
      collections: ['paginas', 'tipologias', 'proyectos', 'guias'],
      redirectTypes: ['301', '302'],
      overrides: {
        labels: { singular: 'Redirección', plural: 'Redirecciones' },
        admin: {
          group: 'Configuración',
          description: 'Redirecciones de URLs viejas. Las de cambios de slug se crean solas.',
        },
        access: { read: isEditorOrAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
      },
    }),
  ],
})
