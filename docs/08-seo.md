# 08 — SEO técnico, on-page y local

> Leer para: metadata, schema, sitemap, estructura de encabezados, textos orientados a búsqueda y SEO local.
> Regla: **SEO al servicio de una web que se lee bien.** Nada de keywords metidas de forma artificial.

---

## 1. Base técnica (Paso 1.7)

- `<html lang="es-AR">`.
- HTML semántico: `header`, `nav`, `main`, `section[aria-labelledby]`, `article` (proyectos), `footer`, `address` (datos de contacto).
- **Un H1 por página.** Jerarquía H2/H3 sin saltos (ver `docs/02` §3.2).
- URLs en español, cortas, kebab-case, sin tildes ni `ñ` (`/muebles-a-medida/placares`). Sin barra final. Cambios de slug → redirección 301 automática (plugin redirects + hook).
- **Canonical** absoluto en todas las páginas (`NEXT_PUBLIC_SITE_URL`). Parámetros de filtros del catálogo (`?familia=`, `?placa=`) → canonical a `/materiales`.
- `sitemap.ts`: rutas estáticas + documentos publicados de `paginas`, `tipologias`, `proyectos`; `lastModified` = `updatedAt`. Excluir borradores, `/dev`, `/admin`, legales opcionalmente.
- `robots.ts`: permitir todo salvo `/admin`, `/api`, `/dev`; `noindex` total en entornos `preview`.
- Página 404 real (status 404). Sin soft-404.
- Sin contenido importante renderizado solo en cliente.
- Imágenes con `alt` descriptivo y nombres de archivo descriptivos al subir (`cocina-melamina-roble-isla.jpg`).

---

## 2. Metadata

Helper único `buildMetadata({ title, description, path, image, noindex })` en `src/lib/seo/`. Prioridad de datos: campo `seo` del documento → generador por defecto → `ajustes.seoPorDefecto`.

| Elemento | Regla |
|---|---|
| `title` | ≤ 60 caracteres. Plantilla: `%s · TRES D Amoblamientos`. Home: título propio sin plantilla. |
| `description` | 140–160 caracteres, con beneficio + acción. Única por página. |
| Open Graph | `og:title`, `og:description`, `og:image` 1200×630 (imagen del documento o generada con `opengraph-image.tsx` usando tipografía y paleta de marca), `og:locale=es_AR`, `og:type` (`website` / `article` en proyectos). |
| Twitter | `summary_large_image`. |
| Íconos | favicon SVG + PNG 32, `apple-touch-icon` 180, `manifest.webmanifest` con colores de marca. |

### Patrones de title (punto de partida, validar en 0.2/4.1)
- Home: `TRES D Amoblamientos · Muebles a medida en [PH-ZONA]`
- Tipología: `Cocinas a medida en melamina` · `Placares a medida` · `Vanitorys y muebles de baño a medida`
- Constructoras (absorbe la búsqueda de obras, D-020): `Mobiliario para obras y departamentos · Constructoras`
- Constructoras: `Amoblamientos para constructoras y desarrolladoras`
- Proyecto: `<Nombre del proyecto> · Proyecto de <tipo>`
- Materiales: `Catálogo de placas y melaminas`
- Contacto: `Contacto · TRES D Amoblamientos, [PH-LOCALIDAD]`

---

## 3. Mapa de intención de búsqueda

| Búsqueda (familia) | Página objetivo | Apoyo |
|---|---|---|
| marca + muebles a medida con modificador local | `/` | `/nosotros`, `/contacto` |
| amoblamientos a medida, tipos de muebles a medida | `/muebles-a-medida` | `/fabricacion` |
| muebles de cocina (a medida), bajo mesadas, alacenas | `/muebles-a-medida/cocinas` | proyectos con cocina |
| placares (a medida) | `/muebles-a-medida/placares` | proyectos con placares |
| vanitory, muebles de baño (a medida) | `/muebles-a-medida/banos` | caso 85 departamentos |
| muebles de dormitorio | `/muebles-a-medida/dormitorios` | |
| rack de TV, muebles de living | `/muebles-a-medida/living` | |
| muebles de oficina, mobiliario para locales | `/muebles-a-medida/oficinas` | |
| colores de melamina, melaminas Faplac | `/materiales` | tipologías |
| mobiliario para obras, amoblamiento de departamentos, amoblamientos para constructoras | `/constructoras` | caso 85 departamentos, `/fabricacion` |

Mapa completo de rutas e intención (con duplicados resueltos): `docs/06` §1.2.
| + modificador local ("en Neuquén", etc.) | todas, vía SEO local (§5) | `/contacto` |

Reglas de redacción:
- La keyword principal aparece de forma **natural** en: title, H1 (o su variante), primer párrafo, un H2, alt de la imagen principal, slug. No más.
- Cada página responde las preguntas reales de esa búsqueda (materiales, plazos, cómo se mide, cómo se instala, zona) en texto breve + FAQ.
- Una página = una intención. Si dos páginas compiten por la misma búsqueda, se unifican.
- Links internos descriptivos ("ver cocinas a medida"), nunca "click acá".

---

## 4. Datos estructurados (schema.org, JSON-LD)

Componente `JsonLd` + funciones en `src/lib/seo/schemas.ts`. **Nunca** incluir datos con `confirmado: false` ni documentos `esPlaceholder: true`.

| Schema | Dónde | Campos clave |
|---|---|---|
| `Organization` | layout (todas) | `name`, `url`, `logo`, `sameAs` (redes confirmadas), `contactPoint` |
| `HomeAndConstructionBusiness` (subtipo de `LocalBusiness`) | home y `/contacto` | `name`, `image`, `telephone`, `email`, `address` (`PostalAddress`), `geo`, `areaServed`, `openingHoursSpecification`, `url`, `hasMap`, `priceRange` solo si se define |
| `WebSite` | home | `name`, `url` |
| `BreadcrumbList` | páginas de 2.º nivel o más | |
| `Service` | cada tipología, `/constructoras` | `serviceType`, `provider` → Organization, `areaServed` |
| `FAQPage` | páginas con FAQ **reales** | (Google limita el rich result, pero el marcado sigue siendo válido y útil para buscadores de IA) |
| `CreativeWork` / `ImageGallery` | proyectos | `name`, `image`, `dateCreated`, `locationCreated` |
| `Product` | solo cuando existan productos reales (Fase 5) | `name`, `image`, `offers` si hay precio |

Validar con Rich Results Test y validator.schema.org en los Pasos 1.7 y 4.1.

---

## 5. SEO local

- **Datos NAP** (nombre, dirección, teléfono) idénticos en sitio, schema, Google Business Profile y redes. Fuente única: global `contacto`.
- `/contacto` con dirección (si se publica), zona de trabajo explícita, horarios, mapa (link a Google Maps / imagen estática), cómo llegar.
- **Zona de trabajo** (PH-005) mencionada de forma natural en home (bajada del hero), tipologías y contacto. Si se atienden varias localidades, **no** crear páginas por ciudad con texto duplicado; solo si hay proyectos reales en cada una (Fase 5).
- Enlace a Google Business Profile (PH-009) y botón "Cómo llegar".
- Fotos con contexto local cuando sean reales (nunca inventar ubicaciones en captions).

---

## 6. Performance como SEO
Core Web Vitals son requisito (objetivos en `docs/10` §3): LCP < 2,5 s, INP < 200 ms, CLS < 0,1 en mobile.

---

## 7. Lanzamiento (Paso 4.7)
- Google Search Console (propiedad de dominio) + envío de sitemap.
- Bing Webmaster Tools (importando desde GSC).
- Analytics (GA4 o alternativa liviana como Plausible/Umami) **con consentimiento** si usa cookies. Eventos: `cta_presupuesto_click`, `whatsapp_click`, `form_submit_success` (con `tipo` y `origen`), `material_open`, `telefono_click`, `email_click`.
- Verificar que preview/staging tengan `noindex`.

---

## 8. Buscadores de IA
Skill `ai-seo` en el Paso 4.1: respuestas claras y citables en páginas de tipología y FAQ, datos de la empresa consistentes, schema completo. Opcional: `/llms.txt` con resumen de la empresa y páginas clave.
