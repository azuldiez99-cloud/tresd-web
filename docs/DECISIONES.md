# DECISIONES — Registro de decisiones

> Decisiones vigentes del proyecto. **No se reabren sin un motivo nuevo.**
> Para cambiar una: agregá una decisión nueva que la reemplace (`Reemplaza: D-0XX`) y marcá la anterior como `Reemplazada`.

**Estados:** `Vigente` · `Propuesta` (se implementa así salvo objeción de la usuaria) · `Reemplazada por D-0XX`

## Plantilla

```
### D-0XX — Título
Estado: … · Fecha: AAAA-MM-DD · Paso: X.Y
Contexto: por qué hubo que decidir.
Decisión: qué se eligió.
Alternativas descartadas: cuáles y por qué (1 línea c/u).
Consecuencias: qué implica / qué hay que cuidar.
```

---

### D-001 — Stack de aplicación
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.1
Contexto: se necesita diseño a medida, animaciones cuidadas, SEO técnico, velocidad y contenido editable por alguien no técnico, sin WordPress.
Decisión: **Next.js (App Router) + React + TypeScript strict + Tailwind CSS v4**, desplegado como una sola aplicación junto al CMS (ver D-002). Server Components por defecto; Client Components solo donde haya interacción.
Alternativas descartadas:
- HTML/CSS/JS estático: rápido pero sin editabilidad ni componentes reutilizables.
- React SPA (Vite): SEO y primera carga peores; hay que resolver rutas, metadata y SSR a mano.
- Angular: más pesado para un sitio de contenido; ecosistema de CMS/animación menos directo.
- Astro: excelente para contenido, pero el CMS embebido elegido (Payload) y las interacciones React encajan mejor en Next.
Consecuencias: respetar la matriz de versiones compatibles con Payload (ver `docs/03` §2) antes de actualizar Next.

### D-002 — CMS: Payload 3 embebido (reemplaza todo lo relacionado a WordPress)
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.3
Contexto: requisito crítico de editabilidad (textos, imágenes, videos, proyectos, placas, contacto, CTAs, SEO, navegación) sin depender del programador.
Decisión: **Payload CMS 3.x** instalado dentro de la misma app Next.js (`/admin`). Contenido modelado como colecciones + globals + bloques. El frontend lee con la Local API (sin HTTP intermedio).
Alternativas descartadas: WordPress headless (fuera de alcance por decisión de la usuaria); Sanity/Contentful (SaaS con costo y datos fuera del proyecto); archivos MDX/JSON (no editables por alguien no técnico).
Consecuencias: se necesita base de datos (D-003) y almacenamiento de media (D-004). Mantenerse en Payload 3.x estable (Payload 4 está en desarrollo; no migrar hasta que sea estable y haya un motivo).

### D-003 — Base de datos
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.1
Decisión: **PostgreSQL** (Neon o Supabase, plan gratuito para empezar) vía `@payloadcms/db-postgres`. En desarrollo local puede usarse Postgres en Docker.
Alternativas descartadas: MongoDB (sin ventaja para este modelo); SQLite (limita el hosting serverless).

### D-004 — Almacenamiento de imágenes y video
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.3
Decisión: adaptador de storage de Payload hacia **Vercel Blob** o **Cloudflare R2 / S3**. Imágenes servidas con `next/image`. Videos largos (recorrido del caso de estudio) en **Mux, Cloudflare Stream o YouTube no listado**; nunca como MP4 pesado en el repo.
Consecuencias: definir el proveedor final en el paso 4.7 según hosting.

### D-005 — Paleta de color
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.2
Contexto: la identidad existente de TRES D es carbón + crema (del logo) con linos cálidos (~#D4CDC3). El logo no se recolorea. Se pidió evitar que todo termine en beige + blanco + negro.
Decisión: base carbón/crema/lino del manual de marca + **nogal** (marrón madera oscuro) como segundo fondo oscuro + **cobre tostado** como acento único para CTA y detalles. Tabla completa con HEX y contrastes en `docs/02` §2.
Consecuencias: el cobre es color de interfaz, **no** del logo. No se agregan más acentos sin nueva decisión.

### D-006 — Tipografía
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.2
Contexto: el manual de marca usa Fraunces + IBM Plex Mono; en un pedido de rediseño se mencionó DM Sans o Inter Tight para títulos.
Decisión: **Fraunces** (display editorial: H1, H2, citas) + **Inter Tight** (H3, cuerpo, UI, navegación, botones) + **IBM Plex Mono** (medidas, códigos, numeración del proceso, captions técnicos). Todas en Google Fonts, cargadas con `next/font`.
Alternativa: si se prefiere un tono más arquitectónico que editorial, H1/H2 en Inter Tight 500–600 con tracking negativo y Fraunces solo para citas. Cambiar es un token (`--font-display`).

### D-007 — "Servicios" vs. "Qué fabricamos"
Estado: Vigente · Fecha: 2026-09-23 · Paso: 0.4
Contexto: el brief lista Cocinas/Placares/Dormitorios/Living/Oficinas/Obras/Personalizados como "Servicios" y además pide una sección "Qué fabricamos": contenido duplicado.
Decisión: **Servicios = cómo trabajamos según el cliente** (Particulares · Arquitectos y estudios · Constructoras y desarrolladoras · Empresas y oficinas). **Qué fabricamos = tipologías** (Cocinas, Placares, Dormitorios, Living, Oficinas, Mobiliario para obras, Proyectos personalizados), cada una con imagen potente y página propia.
Consecuencias: mejor para SEO (páginas por tipología) y para B2B (prioridad comercial 1).

### D-008 — Sin e-commerce en la v1
Estado: Vigente · Fecha: 2026-09-23 · Paso: 0.4
Decisión: la colección `productos` queda modelada, pero la sección "Productos" y la tienda se activan después (Fase 5), con un flag en el global `Ajustes`. La v1 convierte por presupuesto/WhatsApp.
Motivo: B2B es prioridad 1; una tienda a medias transmite "e-commerce barato", justo lo que se quiere evitar.

### D-009 — Catálogo de materiales sin páginas indexables por placa
Estado: Vigente · Fecha: 2026-09-23 · Paso: 3.4
Decisión: `/materiales` es una sola página indexable; cada placa se abre en vista ampliada con URL compartible (`/materiales?placa=<slug>`) y canonical a `/materiales`.
Motivo: fichas individuales tendrían contenido pobre y duplicado. Se revisa si el catálogo real incluye información técnica suficiente.

### D-010 — Canal de conversión principal
Estado: Vigente · Fecha: 2026-09-23 · Paso: 0.2
Decisión: **dos caminos equivalentes**: WhatsApp (mensaje precargado según la página de origen) y formulario de presupuesto corto (`/presupuesto`). B2B tiene formulario propio con campos de obra. Ver `docs/09`.

### D-011 — Librerías de animación
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.8
Decisión: **CSS primero** (transiciones, `@starting-style`, scroll-driven animations donde haya soporte con fallback) + **Motion** (`motion/react`) para reveals, secuencias y gestos. **GSAP + ScrollTrigger solo** si una sección concreta (p. ej. el Proceso) no se resuelve bien con lo anterior, justificándolo acá. Sin librerías de smooth-scroll que secuestran el scroll nativo.

### D-012 — Titular del hero (preliminar)
Estado: Propuesta · Paso: 0.2 (se valida ahí)
Decisión preliminar: **"Fabricamos el mobiliario de tu proyecto."** + bajada con qué/para quién/dónde (p. ej. "Muebles a medida en melamina para casas, departamentos y obras. Diseño, fabricación propia e instalación en [PH-ZONA]").
Motivo: tiene objeto concreto (mobiliario), pone la fabricación propia en el verbo y "tu proyecto" le habla igual a un particular que a una constructora. "Diseñamos, fabricamos e instalamos" queda como línea de apoyo (no tiene objeto). "Del diseño al espacio terminado" queda como titular de la sección Proceso.

### D-014 — Materiales: familia + tono como facetas separadas
Estado: Vigente · Fecha: 2026-09-23 · Paso: 1.3
Contexto: el brief propone como categorías Maderas, Lisos, Texturados, Oscuros, Claros, Especiales; "Oscuros/Claros" se superponen con las demás (una madera puede ser oscura).
Decisión: dos filtros combinables: **familia** (Maderas · Lisos · Texturados · Especiales, editable) y **tono** (Claro · Medio · Oscuro, fijo).

### D-015 — Estructura de URLs de tipologías
Estado: Vigente · Fecha: 2026-09-23 · Paso: 0.4
Decisión: tipologías bajo **`/muebles-a-medida/<tipología>`** (p. ej. `/muebles-a-medida/cocinas`). Páginas por tipo de cliente en la raíz: `/constructoras`, `/arquitectos`.
Motivo: la carpeta contiene la búsqueda principal del rubro ("muebles a medida") y deja libre `/servicios` si en el futuro hiciera falta.

### D-013 — Hosting
Estado: Propuesta (abierta: la usuaria decide más adelante, ver nota) · Paso: 4.7
Decisión: **Vercel** (compatibilidad nativa con Next.js y Payload) con base Postgres gestionada. Alternativa: VPS con Node 20+ y PM2 si se busca costo fijo.
Nota 2026-09-23 (Paso 0.1): el plan gratuito de Vercel (Hobby) es solo para uso personal no comercial; el sitio de TRES D es comercial, así que requiere **Vercel Pro** (costo mensual por miembro). Pendiente que la usuaria confirme si acepta ese costo fijo o si se evalúa VPS / otro PaaS. No bloquea nada hasta el Paso 4.7.
