# 03 — Arquitectura y stack

> Leer para: setup, dependencias, estructura de carpetas, estrategia de renderizado, entornos y deploy.
> Decisiones de base: D-001 (stack), D-002 (CMS), D-003 (DB), D-004 (media), D-011 (animación), D-013 (hosting).

---

## 1. Visión general

Una sola aplicación **Next.js** que contiene:

- el **sitio público** (`src/app/(frontend)`), y
- el **CMS Payload** (`src/app/(payload)` → `/admin` y `/api`).

```
Navegador ──> Next.js (Vercel)
               ├─ (frontend)  Server Components ──Local API──> Payload ──> PostgreSQL
               ├─ (payload)   /admin (panel de edición), /api (REST)
               └─ Media ──> Blob/S3 ──> next/image
Payload afterChange ──> revalidatePath/revalidateTag ──> páginas estáticas actualizadas
```

El frontend **nunca** hace `fetch` HTTP a su propio `/api`: usa la Local API de Payload (`getPayload({ config })`) desde Server Components.

---

## 2. Versiones

Antes de instalar o actualizar, **verificá la matriz de compatibilidad vigente** en la documentación de Payload (instalación). Referencia a septiembre 2026:

| Paquete | Versión | Nota |
|---|---|---|
| Node.js | **24 LTS** (instalado 24.19.0; Payload pide ≥ 20.9) | D-023 |
| pnpm | **11** (fijado en `packageManager`) | Payload 3.90 declara soporte hasta pnpm 11. Scripts de instalación permitidos en `pnpm-workspace.yaml` (`allowBuilds`) |
| Next.js | **16.3.3** (rango de Payload: 16.2.6+) | Payload no soporta cualquier minor de Next: revisar antes de subir |
| React | 19.2.6 | |
| Payload | **3.90.2** | No usar Payload 4 (pre-release) |
| TypeScript | 5.7.3 (la del template de Payload) | `strict: true` |
| Tailwind CSS | 4.3 | configuración CSS-first (`@theme`) |

Versiones instaladas en el Paso 1.1 (2026-09-24).

Fijar versiones exactas en `package.json` (sin `^` para `next`, `payload` y `@payloadcms/*`, que deben ir todos en la misma versión).

---

## 3. Dependencias

### 3.1 Base
| Paquete | Para qué |
|---|---|
| `next`, `react`, `react-dom` | framework |
| `payload`, `@payloadcms/next`, `@payloadcms/ui` | CMS |
| `@payloadcms/db-postgres` | base de datos |
| `@payloadcms/richtext-lexical` | texto enriquecido editable |
| `@payloadcms/storage-vercel-blob` **o** `@payloadcms/storage-s3` | media (D-004) |
| `@payloadcms/plugin-seo` | campos SEO por documento |
| `@payloadcms/plugin-redirects` | redirecciones editables |
| `@payloadcms/email-resend` (o nodemailer) | notificaciones de consultas |
| `sharp` | procesamiento de imágenes en Payload |
| `tailwindcss`, `@tailwindcss/postcss` | estilos |
| `motion` | animaciones (`motion/react`) |
| `zod` | validación (formularios, env) |
| ~~`nuqs`~~ | no se usa: el estado del catálogo va en la URL con la API de historial nativa (D-035) |
| `@radix-ui/react-dialog` | dialog/sheet accesibles (sin tema: estilos propios) |
| `clsx`, `tailwind-merge` | helper `cn()` |

### 3.2 Desarrollo y calidad
`typescript`, `eslint` + `eslint-config-next`, `prettier` + `prettier-plugin-tailwindcss`, `vitest` + `@testing-library/react` + `jsdom`, `@playwright/test` + `@axe-core/playwright`.

### 3.3 Política de dependencias
- Agregar una dependencia requiere una línea en `docs/DECISIONES.md` (qué resuelve, por qué no alcanza con lo existente, peso aproximado).
- **Prohibido:** kits de UI con estética propia completa (MUI, Chakra, Ant, temas de shadcn sin reestilar), librerías de íconos completas importadas enteras, jQuery, librerías de carrusel pesadas, smooth-scroll que reemplaza el scroll nativo, page builders.
- Preferir APIs nativas (CSS, `<dialog>`, `IntersectionObserver`, scroll-driven animations) cuando alcanzan.

---

## 4. Estructura de carpetas

```
.
├─ CLAUDE.md · PROGRESO.md
├─ docs/                          convenciones (este set)
├─ public/                        favicons, manifest, fallback estáticos
├─ src/
│  ├─ app/
│  │  ├─ (frontend)/
│  │  │  ├─ layout.tsx            fuentes, header, footer, providers mínimos
│  │  │  ├─ page.tsx              home (renderiza bloques del global Home)
│  │  │  ├─ nosotros/page.tsx
│  │  │  ├─ muebles-a-medida/page.tsx · muebles-a-medida/[slug]/page.tsx
│  │  │  ├─ constructoras/page.tsx · arquitectos/page.tsx
│  │  │  ├─ proyectos/page.tsx · proyectos/[slug]/page.tsx
│  │  │  ├─ materiales/page.tsx
│  │  │  ├─ fabricacion/page.tsx
│  │  │  ├─ presupuesto/page.tsx · contacto/page.tsx
│  │  │  ├─ politica-de-privacidad/page.tsx  (terminos: Fase 5, con la tienda)
│  │  │  ├─ dev/estilos/page.tsx  solo en desarrollo (noindex)
│  │  │  ├─ not-found.tsx · error.tsx
│  │  │  ├─ sitemap.ts · robots.ts · opengraph-image.tsx
│  │  └─ (payload)/               generado por Payload (admin + api) — no editar a mano
│  ├─ payload.config.ts
│  ├─ collections/                un archivo por colección (PascalCase)
│  ├─ globals/                    un archivo por global
│  ├─ blocks/                     config de bloques de Payload (secciones)
│  ├─ fields/                     campos reutilizables (link, cta, media, esPlaceholder…)
│  ├─ hooks/                      hooks de Payload (revalidación, slugs)
│  ├─ access/                     reglas de acceso
│  ├─ components/
│  │  ├─ ui/                      primitivos (Button, Heading, Media…)
│  │  ├─ layout/                  Header, MobileMenu, Footer, WhatsAppLink
│  │  ├─ sections/                una carpeta por sección (Hero/, Proceso/…)
│  │  ├─ catalog/                 catálogo de materiales
│  │  ├─ motion/                  Reveal, ParallaxMedia, utilidades
│  │  └─ seo/                     JsonLd, Breadcrumbs
│  ├─ lib/
│  │  ├─ payload.ts               getPayload cacheado
│  │  ├─ queries/                 una función por consulta (getHome, getServicio…)
│  │  ├─ seo/                     buildMetadata, schemas
│  │  ├─ whatsapp.ts · env.ts · cn.ts · format.ts
│  ├─ styles/ tokens.css · globals.css
│  ├─ seed/                       script y datos placeholder
│  └─ payload-types.ts            generado — no editar
└─ tests/ unit/ · e2e/
```

Reglas: un componente por archivo; carpetas de sección con `index.tsx` (Server) y, si hace falta, `*.client.tsx`. Nada de lógica de datos dentro de `components/` salvo en `sections/*/index.tsx` que reciben datos ya consultados por la página.

---

## 5. Renderizado y caché

- Páginas **estáticas** (SSG) por defecto; rutas dinámicas con `generateStaticParams` desde Payload.
- **Revalidación bajo demanda:** hooks `afterChange`/`afterDelete` de cada colección/global llaman a `revalidatePath` / `revalidateTag` de las rutas afectadas. Editar en `/admin` → el sitio se actualiza en segundos, sin redeploy.
- Borradores y **Live Preview** de Payload habilitados para Home, Páginas, Servicios y Proyectos (`draftMode`).
- No activar `cacheComponents`/PPR experimental hasta confirmar soporte en Payload (registrar en DECISIONES si se activa).
- El catálogo de materiales se entrega completo en el HTML (lista liviana) y se filtra en el cliente; si supera ~500 ítems, paginar/filtrar en servidor.

---

## 6. Entornos y variables

`.env.example` (nunca commitear `.env`):

```
DATABASE_URL=postgres://...      # nombre que usa el template de Payload 3.90
PAYLOAD_SECRET=                   # string largo aleatorio
NEXT_PUBLIC_SITE_URL=http://localhost:3000
INDEXAR_SITIO=false            # true SOLO en producción con el dominio final (docs/08 §1, D-029)
BLOB_READ_WRITE_TOKEN=            # o S3_BUCKET / S3_REGION / S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY / S3_ENDPOINT
RESEND_API_KEY=
CONTACT_NOTIFY_EMAIL=             # a quién llegan las consultas
TURNSTILE_SITE_KEY=               # anti-spam (Cloudflare Turnstile)
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_GA_ID=                # opcional, con consentimiento
```

- Validar variables al arrancar con `zod` en `src/lib/env.ts`; fallar temprano con mensaje claro.
- Solo las variables `NEXT_PUBLIC_*` llegan al cliente. Nunca exponer secretos.
- Entornos: `development` (local), `preview` (por rama/PR), `production`.

---

## 7. Deploy (Paso 4.7)

1. Proyecto en Vercel conectado al repo; rama `main` = producción.
2. Postgres gestionado (Neon/Supabase) con backups automáticos.
3. Storage de media configurado (D-004).
4. Variables de entorno cargadas por entorno.
5. Migraciones de Payload en el build de producción: comando de build `pnpm migrate && pnpm build`; nunca `push` automático de esquema en producción. La migración inicial ya existe (`src/migrations/`, D-045).
6. Dominio + HTTPS + redirección `www` ↔ apex según canonical elegido.
7. Crear el primer usuario admin y un usuario **editor** para TRES D (ver `docs/05` §2).
