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
Estado: Reemplazada por D-020 · Fecha: 2026-09-23 · Paso: 0.4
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
Nota 2026-09-25 (Paso 1.8): la infraestructura base se resolvió sin Motion; se instala cuando una sección lo necesite. Ver D-030.

### D-012 — Titular del hero (preliminar)
Estado: Reemplazada por D-016 · Paso: 0.2
Decisión preliminar: **"Fabricamos el mobiliario de tu proyecto."** + bajada con qué/para quién/dónde (p. ej. "Muebles a medida en melamina para casas, departamentos y obras. Diseño, fabricación propia e instalación en [PH-ZONA]").
Motivo: tiene objeto concreto (mobiliario), pone la fabricación propia en el verbo y "tu proyecto" le habla igual a un particular que a una constructora. "Diseñamos, fabricamos e instalamos" queda como línea de apoyo (no tiene objeto). "Del diseño al espacio terminado" queda como titular de la sección Proceso.

### D-014 — Materiales: familia + tono como facetas separadas
Estado: Reemplazada por D-048 (familia y tono quedan como datos de la ficha, no como filtros) · Fecha: 2026-09-23 · Paso: 1.3
Contexto: el brief propone como categorías Maderas, Lisos, Texturados, Oscuros, Claros, Especiales; "Oscuros/Claros" se superponen con las demás (una madera puede ser oscura).
Decisión: dos filtros combinables: **familia** (Maderas · Lisos · Texturados · Especiales, editable) y **tono** (Claro · Medio · Oscuro, fijo).

### D-015 — Estructura de URLs de tipologías
Estado: Vigente · Fecha: 2026-09-23 · Paso: 0.4
Decisión: tipologías bajo **`/muebles-a-medida/<tipología>`** (p. ej. `/muebles-a-medida/cocinas`). Páginas por tipo de cliente en la raíz: `/constructoras`, `/arquitectos`.
Motivo: la carpeta contiene la búsqueda principal del rubro ("muebles a medida") y deja libre `/servicios` si en el futuro hiciera falta.

### D-016 — Titular y bajada del hero
Estado: Propuesta · Fecha: 2026-09-23 · Paso: 0.2 · Reemplaza: D-012
Contexto: el titular tiene que entenderse en 5 s sin contexto, hablarle a B2B y a B2C, y no usar datos sin confirmar. La idea central de marca es "se hacen cargo" (docs/01 §3.1).
Decisión: **"Diseñamos, fabricamos e instalamos muebles a medida."** Bajada: "Cocinas, placares y dormitorios para casas, departamentos y edificios en {PH-005 zona}. Taller propio y un solo responsable de principio a fin."
Por qué: dice qué hace (muebles a medida) y la cadena completa de responsabilidad en tres verbos. "Fabricamos" es la prueba de taller propio e "instalamos" marca la diferencia con el mueble en caja (R-19). Tiene 7 palabras y contiene la búsqueda principal del rubro. La bajada suma la escala ("edificios"), la zona y el diferencial "un solo responsable", todo confirmado.
Alternativas evaluadas:
- "Fabricamos el mobiliario de tu proyecto." (D-012): no dice "a medida" ni "instalamos". "Mobiliario" y "proyecto" son abstractos para un particular y la prueba de 5 s queda a medias.
- "Nos hacemos cargo del mobiliario de tu obra.": es la mejor frase de posicionamiento, pero "obra" deja afuera al particular. Pasa a ser el mensaje clave de `/constructoras`.
- "Muebles a medida, del taller a tu obra.": tiene carácter, pero tiene el mismo problema con "obra" y no nombra el diseño.
- "Del plano al mueble instalado.": abstracta sin contexto y no nombra el producto.
Riesgo: "diseñamos, fabricamos e instalamos" es una fórmula que usan otros talleres. Lo distintivo tiene que venir de la imagen del hero y de la prueba de las secciones siguientes (taller, caso multi-unidad), no del titular. Se acepta a cambio de claridad (docs/09 §1, etapa "Entender").
Consecuencias: la zona se muestra desde el CMS (PH-005). "Diseñamos, fabricamos e instalamos" deja de usarse como frase de apoyo en otras secciones para no repetirla.

### D-017 — Acceso B2B desde el hero en lugar de "Conocé TRES D"
Estado: Propuesta · Fecha: 2026-09-23 · Paso: 0.2
Contexto: B2B es la prioridad comercial 1, pero el home habla a todos. El CTA secundario previsto ("Conocé TRES D") es de exploración y no deriva a nadie: el scroll ya lleva a Quiénes somos.
Decisión: debajo del CTA primario, una línea de texto con link (no un segundo botón): "¿Sos constructora o desarrolladora? **Cotizá tu obra**" → `/constructoras`. "Conocé TRES D" pasa a la sección Quiénes somos.
Alternativas descartadas: dos botones (rompe "un primario por pantalla"); nada B2B en el hero (la constructora tendría que adivinar que hay una landing para ella).
Consecuencias: la landing `/constructoras` tiene que mostrar prueba antes del formulario, porque el link promete cotizar y lleva al inicio de la landing, no al `#cotizar`.

### D-018 — Textos de CTA en imperativo con voseo
Estado: Propuesta · Fecha: 2026-09-23 · Paso: 0.2
Contexto: los docs mezclaban infinitivos ("Solicitar presupuesto", "Ver proyectos") con voseo ("Conocé TRES D"). La marca es cercana y no corporativa (regla de oro 9).
Decisión: todos los CTA en imperativo con voseo, verbo + objeto, ≤ 4 palabras. Primario: **"Pedí tu presupuesto"** (header mobile: "Presupuesto"). B2B: **"Cotizá tu obra"**. Contextual por tipología: **"Cotizá tu {tipología}"**. Lista completa en docs/09 §2.
Alternativas descartadas: "Solicitar presupuesto" (formal y en infinitivo); "Solicitá tu presupuesto" (voseo, pero "solicitar" suena a trámite; "pedí presupuesto" es como se dice en el habla cotidiana argentina).
Consecuencias: el botón de envío de formularios queda como "Enviar consulta" (acción del sistema, no invitación). Los textos son editables en el CMS; esto fija los valores del seed.

### D-019 — Criterio de lanzamiento con placeholders
Estado: Propuesta · Fecha: 2026-09-24 · Paso: 0.3
Contexto: TRES D todavía no tiene fotos profesionales ni varios datos. Hay que definir de antemano qué frena el lanzamiento y qué no, para no publicar datos de ejemplo en producción ni frenar el sitio por detalles.
Decisión: cada placeholder tiene prioridad en `docs/PLACEHOLDERS.md`. **P1** bloquea el deploy de producción (Paso 4.7). **P2** no bloquea: la sección que depende del dato se oculta (`oculto: true`) o sale con imágenes ilustrativas y su aviso, **nunca** con datos de ejemplo presentados como reales. **P3** va al backlog (Paso 5.1). Casos concretos: sin catálogo real (PH-016), `/materiales` no se publica y el home oculta el adelanto; sin fotos reales del taller (PH-015), Fabricación no usa imágenes generadas de maquinaria.
Alternativas descartadas: esperar a tener todo (el lanzamiento depende de terceros sin fecha); publicar con placeholders visibles (resta confianza, justo lo que el sitio tiene que construir).
Consecuencias: el Paso 4.6 verifica que no quede ningún P1 abierto y que las secciones P2 sin dato estén ocultas o con aviso.

### D-020 — Tipologías finales y unificación de obras en `/constructoras`
Estado: Vigente · Fecha: 2026-09-24 · Paso: 0.4 · Reemplaza: D-007
Contexto: D-007 separaba Servicios (por cliente) de Qué fabricamos (por tipología) e incluía "Mobiliario para obras" como tipología. Esa página y `/constructoras` apuntaban a la misma búsqueda ("mobiliario para obras", "amoblamiento de departamentos"), y docs/08 §3 no permite dos páginas por intención. Además, la usuaria pidió que Baños y vanitorys tenga página propia (2026-09-24): es parte del caso de 85 departamentos.
Decisión: se mantiene el criterio de D-007 (Servicios = por cliente, Qué fabricamos = por tipología). **Tipologías con página propia (7):** Cocinas · Placares · Baños y vanitorys (`/muebles-a-medida/banos`) · Dormitorios · Living · Oficinas y locales · Proyectos personalizados. **"Mobiliario para obras" deja de ser tipología:** su búsqueda la toma `/constructoras`, y en "Qué fabricamos" y en el submenú aparece como tarjeta/acceso que lleva ahí. `/arquitectos` queda para la Fase 5.
Alternativas descartadas: mantener las dos páginas de obras (se canibalizan y dividen los links); fusionar `/constructoras` dentro de la tipología (se pierde la landing B2B con formulario propio, que es la prioridad 1); slug `vanitorys` o `banos-y-vanitorys` (`banos` es más corto y coincide con la etiqueta del menú; la palabra "vanitory" va en el H1 y el title).
Consecuencias: la colección `tipologias` tiene 7 documentos; el bloque `queFabricamos` suma una tarjeta opcional hacia `/constructoras` (docs/05). Orden por prioridad comercial y de búsqueda: cocinas, placares y baños primero (son el alcance del caso de 85 departamentos).

### D-021 — Navegación principal
Estado: Propuesta · Fecha: 2026-09-24 · Paso: 0.4
Contexto: B2B es la prioridad 1 y el header no tenía acceso a `/constructoras` (R-12). Para un negocio local, "Contacto" es donde se buscan la dirección y el teléfono.
Decisión: header con 6 ítems + CTA: **Muebles a medida ▾ · Constructoras · Proyectos · Materiales · Fabricación · Contacto** · [Pedí tu presupuesto]. "Nosotros" pasa al footer y al menú mobile. Migas de pan visibles en las páginas de 2.º nivel (tipologías y proyectos); en mobile, solo el tramo padre.
Alternativas descartadas: 7 ítems con Nosotros (no entra bien a 1024 px con el CTA); sacar Fabricación (contradice R-06: el taller es el diferencial); "Obras" como etiqueta en vez de "Constructoras" (menos claro sobre para quién es).
Consecuencias: el home y `/fabricacion` tienen que enlazar a `/nosotros` para que no pierda visibilidad.

### D-022 — Un solo formulario general
Estado: Propuesta · Fecha: 2026-09-24 · Paso: 0.4
Contexto: el plan tenía formularios en `/presupuesto`, en `/contacto` y en el home: tres puntos con la misma intención, más mantenimiento y consultas duplicadas.
Decisión: **dos formularios en todo el sitio**: el general en `/presupuesto` (con la opción "Otra consulta") y el B2B en `/constructoras#cotizar`. `/contacto` y la sección Contacto del home muestran datos, mapa y canales, y llevan a `/presupuesto`.
Alternativas descartadas: formulario corto en `/contacto` (compite con `/presupuesto` y parte las métricas de conversión).
Consecuencias: `/contacto` se optimiza para SEO local y NAP (docs/08 §5). En los formularios, `consultas.tipo` suma el valor `otra`.
Nota 2026-10-01: D-050 suma un tercer formulario, el del servicio de taller (`/servicio-de-taller#pedir`).

### D-023 — Entorno de desarrollo y dependencias del scaffold
Estado: Vigente · Fecha: 2026-09-24 · Paso: 1.1
Contexto: la PC de desarrollo no tenía Node ni pnpm, sí un PostgreSQL 16.2 instalado en 2024 (servicio en el puerto 5432, clave de `postgres` desconocida). Tiene 3,8 GB de RAM y un i3 de 2 núcleos.
Decisión:
- **Node 24 LTS** (elegido por la usuaria: soporte hasta 2028; Node 22 termina en abril de 2027) y **pnpm 11** (el rango que declara Payload 3.90; la 12 queda fuera).
- **Base local:** se usa el PostgreSQL 16 existente con **usuario y base propios `tresd`**, creados con un acceso temporal que después se revirtió (`pg_hba.conf` restaurado y verificado por hash). La clave de `postgres` no se tocó. La clave de `tresd` está solo en `.env`.
- **Scaffold:** template `blank` de `create-payload-app` 3.90.2, sin la ruta de ejemplo, Docker ni `.yarnrc`. Variable de base `DATABASE_URL` (la del template).
- **Dependencias sumadas** (todas previstas en docs/03 §3): `tailwindcss` + `@tailwindcss/postcss` + `postcss` (estilos, D-001) · `zod` (validación de env; después formularios) · `clsx` + `tailwind-merge` (helper `cn()`, ~10 KB) · dev: `prettier-plugin-tailwindcss`, `@axe-core/playwright` (accesibilidad en e2e), `@types/node@24`.
- **`agentRules: false`** en `next.config.ts`: `next dev` agregaba un bloque de reglas propio a CLAUDE.md en cada arranque. CLAUDE.md lo mantiene el proyecto. Práctica que sí se adopta: ante dudas de API de Next 16, consultar `node_modules/next/dist/docs/`.
- Build con `--max-old-space-size=3072` (el template traía 8000, más que la RAM total).
Alternativas descartadas: instalar PostgreSQL 17 (falló por el puerto 5432 ocupado y sumaba un servicio en una PC con poca RAM); resetear la clave de `postgres` (podía romper otra cosa que la use).
Consecuencias: en esta PC `next dev` compila `/admin` la primera vez en ~3 min y `pnpm build` tarda ~5 min; los timeouts de Playwright son holgados en local y normales en CI. Si el desarrollo se vuelve inviable, la alternativa es base en Neon y builds en la nube.

### D-024 — Implementación de tokens y temas por sección
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.2
Contexto: docs/02 define la paleta y los contrastes sobre crema, pero no cómo se comportan botones, links y bordes en los fondos lino, carbón, nogal y cobre. Al calcularlos aparecieron pares que no llegan a AA.
Decisión:
- **Temas por `data-theme`** con los mismos valores que el campo `tema` del CMS (`crema`, `lino`, `carbon`, `nogal`, `cobre`). Reasignaciones: en lino, texto secundario → `texto`, links → `tinta` y bordes de controles → `texto-suave`; en carbón y nogal, botón primario `cobre-claro` con texto `carbon` y hover `sobre-oscuro`; en nogal, links en `sobre-oscuro` subrayado; en el bloque cobre, botón crema con texto cobre-oscuro. Tabla en docs/02 §2.5. No se agregó ningún color a la paleta.
- **Contraste verificado por test** (`tests/unit/contrast.test.ts`) leyendo `tokens.css`: la documentación no puede quedar desactualizada respecto del código.
- **Escalas por defecto de Tailwind desactivadas** (colores, fuentes, tamaños de texto, radios, sombras, contenedores): solo existen las utilidades de marca (`bg-bg`, `text-fg-muted`, `text-h1`, `rounded-control`, `shadow-float`, `py-section`, `px-margin`, `gap-gutter`…). Sin `#000` ni `#fff` disponibles.
- **Itálica de Fraunces en una carga aparte, sin precarga**: se usa para una palabra por titular y no debe pesar en el LCP.
- **Tokens de movimiento de docs/07** (`--ease-*`, `--dur-*`) creados ahora porque los usan los botones; el Paso 1.8 suma el resto.
- Clases de control (`.btn`, `.btn-primary`, `.btn-secondary`, `.link`, `.input`) en `globals.css`; los primitivos del Paso 1.5 las usan. `:active` con `scale(0.97)`, hover solo con puntero fino, sin movimiento con `prefers-reduced-motion`.
Alternativas descartadas: un color nuevo para CTA sobre oscuros (sumaba un acento sin decisión); dejar el botón cobre sobre carbón (el fondo del botón casi no se distingue del fondo: 2,7).
Consecuencias: los formularios no se ubican directamente sobre lino sin `bg-surface`; los eyebrows usan `text-fg-muted`, no el acento (el acento es para índices grandes y líneas de cota).

### D-025 — Ajustes al modelo de contenido al implementarlo
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.3
Contexto: al construir el modelo de docs/05 aparecieron puntos que el plan no resolvía bien en Payload 3.90.
Decisión:
- **Slug propio** en lugar del `slugField` de Payload (experimental): este no generaba el slug al crear desde la API local y, además, lo regeneraba en cada guardado, con lo que renombrar una tipología publicada le cambiaba la URL. El propio se genera una sola vez desde el título (sin tildes, ñ → n) y después solo cambia a mano; si cambia en algo publicado, un hook crea la redirección 301.
- **Acabados de placa como colección** (`acabadosMaterial`) y no como lista dentro de Ajustes: en el admin queda como un selector real y se amplía sin código.
- **Colección de usuarios con slug `users`**: ya había un admin creado; renombrarla lo borraba. El campo `rol` nuevo dejó ese usuario como editor por defecto y se corrigió a `admin`.
- **Bloque "Preguntas frecuentes" con `dbName: 'faq'`**: sus tablas de versiones superaban el límite de 63 caracteres de Postgres.
- **Dependencias** (previstas en docs/03 y docs/05): `@payloadcms/plugin-seo`, `@payloadcms/plugin-redirects` y `@payloadcms/translations` (panel en español), en la misma versión exacta que Payload.
Alternativas descartadas: validar el acabado contra una lista de Ajustes (en el admin sería texto libre); dejar el `slugField` y parchearlo (sigue siendo experimental y su comportamiento en updates no es el que queremos).
Consecuencias: cuando un cambio de colección obliga a renombrar tablas con datos, la sincronización en desarrollo pregunta en la terminal (y se cuelga en entornos no interactivos): conviene migrar a propósito en esos casos.

### D-026 — Seed idempotente por clave estable
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.4
Contexto: docs/05 §8 planteaba un seed que "borra y recrea" los documentos de ejemplo. Eso cambia los IDs en cada corrida y rompe las referencias desde los globals (Home, Navegación, Footer) y desde el contenido real que TRES D vaya cargando.
Decisión: el seed busca cada documento por slug o nombre de archivo; crea lo que falta, actualiza solo lo que tiene `esPlaceholder: true` y nunca toca contenido real. Los globals se cargan solo si están vacíos (`pnpm seed globales` fuerza). `pnpm seed limpiar` borra todo lo de ejemplo antes de lanzar. Las imágenes son placeholders técnicos generados con sharp a partir de la paleta de tokens.css: nadie las puede confundir con fotos de obra.
Alternativas descartadas: borrar y recrear (rompe referencias); sembrar los globals siempre (pisaría lo que TRES D edite).
Consecuencias: si se cambia un texto del seed y se quiere ver aplicado en un global, hay que correr `pnpm seed globales`.

### D-027 — Primitivos de UI: diálogos nativos, adaptador de media y acento en texto chico
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.5
Contexto: al construir `src/components/ui` aparecieron tres problemas que el plan no cubría.
Decisión:
- **Dialog y Sheet sobre `<dialog>` nativo con `showModal()`**, sin librería: el navegador atrapa el foco, deja inerte la página, cierra con Esc y pone el panel por encima de todo. Entrada con `@starting-style`; salida animada donde hay `allow-discrete` (en el resto, cierra sin animación). Al final del recorrido con Tab el foco puede pasar a la interfaz del navegador, nunca a la página de atrás (comportamiento nativo, correcto según el patrón de diálogo de WAI-ARIA).
- **Adaptador `mediaDesdeCMS()`** (`src/lib/media.ts`): los componentes reciben `MediaData`, no el documento de Payload. Convierte el alt "decorativa" en `alt=""` y pide los archivos propios por **ruta relativa**: Payload devuelve URLs absolutas con el `serverURL` y next/image las rechazaba (rompía la página).
- **Token `--accent-text`**: el acento para texto chico (eyebrows e índices en mono), con AA en cada tema (cobre en crema, cobre-oscuro en lino, cobre-claro en carbón, sobre-oscuro en nogal, crema en cobre). Modifica la consecuencia de D-024: los eyebrows siguen en `fg-muted` por defecto, pero pueden usar el acento con `tono="acento"`.
- **`cn()` con tailwind-merge extendido**: sin eso, `cn('text-h1', 'text-fg-heading')` descartaba `text-h1` (los estilos tipográficos propios parecían colores).
Alternativas descartadas: Radix / Headless UI para los diálogos (dependencia y JS extra para lo que el navegador ya resuelve); `remotePatterns` con el dominio del sitio (ata la configuración al dominio y hace que el optimizador pida la imagen por HTTP a sí mismo).
Consecuencias: Safari < 17.4 y Firefox sin `allow-discrete` cierran los paneles sin animación. Si más adelante los archivos se guardan en un almacenamiento externo, hay que sumar su dominio a `images.remotePatterns`.

### D-028 — Layout global: header, datos sin confirmar y logo
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.6
Contexto: docs/06 §3 y §12 definen header, menú y footer, pero no resuelven cómo compactar sin mover el layout, en qué ancho entra la navegación completa, qué hacer con los datos de contacto sin confirmar ni de dónde sale el logo.
Decisión:
- **Header fijo, compactado solo con `transform`** (el header sube lo que sobra y su contenido baja la mitad): de 88 a 64 px sin animar alturas ni mover el contenido. Se oculta al bajar y vuelve al subir desde 768 px, salvo con movimiento reducido, con el submenú abierto o con el foco adentro.
- **La navegación completa entra desde 1280 px (`xl`)**, no desde 1024: seis ítems + WhatsApp + CTA no entran en 1024 con los márgenes de la grilla. Por debajo, botón "Menú" con el panel a pantalla completa (tablets y laptops chicas incluidas). El WhatsApp flotante existe hasta ese mismo corte.
- **Header transparente sobre foto**: una página lo pide marcando su hero con `data-header-sobre-imagen` (Paso 2.1); el header pasa al tema carbón sin fondo hasta compactarse.
- **Datos de contacto sin confirmar**: se muestran solo con `mostrarAvisosPlaceholder` activo y con la marca "Ejemplo"; con el ajuste apagado no se publican (ni el WhatsApp ni el botón flotante). Aplica D-019: un P1 sin confirmar no llega a producción como dato real.
- **Logo desde el CMS** (Ajustes → Logo, dos versiones). El seed lo arma a partir de los SVG del manual: toma la forma de la máscara incrustada y el color que usa cada versión del manual (#3D3D3D y #F1EADB, medidos del archivo, no elegidos), recorta y deja fondo transparente. Nuevo `tipoOrigen: grafica`. Cuando llegue el vector (PH-021), se reemplaza desde /admin sin código.
- **Caché**: los globals del layout se cachean con `unstable_cache` y los tags que ya invalidan los hooks (también los de lo que enlazan: tipologías, páginas, media). En desarrollo se leen directo de la base, porque el seed escribe fuera de Next y no puede invalidar.
Alternativas descartadas: header sticky con cambio de altura (mueve el contenido 24 px al scrollear); navegación completa desde 1024 con textos más chicos (queda apretada y rompe con cualquier ítem más largo); mostrar los datos sin confirmar siempre, con marca (en producción seguiría siendo un dato de ejemplo publicado); logo en /public (quedaría fuera del CMS, contra la regla de contenido separado).
Consecuencias: antes de lanzar hay que apagar "Mostrar avisos de contenido de ejemplo" en Ajustes (Paso 4.6) y confirmar WhatsApp y email (PH-002, PH-003), o el sitio sale sin esos canales. El link `tel:` asume Argentina (+54) y el número tal como está cargado: si es un celular, hay que confirmar que funcione (ver PH-001).

### D-029 — Infraestructura SEO: indexación explícita, sitemap por registro y metadata en el head
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.7
Contexto: docs/08 pide `noindex` fuera de producción, un sitemap con lo publicado, OG por defecto y schemas sin placeholders. Faltaba definir cómo se sabe que un entorno es producción, cómo evitar que el sitemap liste URLs de páginas todavía no construidas y qué pasa con la metadata "en streaming" de Next 16.
Decisión:
- **`INDEXAR_SITIO`** (variable de entorno, por defecto `false`): sin ella, `robots.txt` bloquea todo y cada página va `noindex, nofollow`. Solo el deploy de producción con el dominio final la pone en `true`. Olvidarse de activarla deja el sitio fuera de Google (visible y reversible); lo contrario —indexar un preview— no se puede deshacer rápido.
- **Sitemap por registro**: entran las rutas de `RUTAS_ESTATICAS` y las colecciones de `COLECCIONES_EN_SITEMAP`, que cada paso completa al construir su página; así un documento publicado antes de que exista su plantilla no genera una URL 404. Campo nuevo `meta.noIndexar` ("Ocultar de los buscadores") en el plugin SEO.
- **Metadata en el `<head>` para todos** (`htmlLimitedBots: /.*/`): Next 16 manda la metadata al final del `<body>` a cualquier agente que no esté en su lista de bots limitados (incluido Googlebot, que ejecuta JS). Buscadores de IA y previsualizadores que no ejecutan JS la perderían. Sale de consultas cacheadas: no demora la respuesta.
- **Imagen para compartir generada** (`/og?titulo=`) con `ImageResponse` de Next (sin dependencias nuevas): crema, logo del CMS, título en Fraunces, línea de cota con el dominio. Se genera al pedirla porque el logo vive en la biblioteca (en el build no hay servidor para leerlo) y se cachea un día en el CDN. Las fuentes se bajan de Google Fonts; sin red, cae a la fuente por defecto.
- **Schemas**: `Organization` en todas las páginas; `WebSite` y `HomeAndConstructionBusiness` (con `parentOrganization` a la organización) en el home. Solo datos confirmados.
Alternativas descartadas: detectar producción por `NODE_ENV` o `VERCEL_ENV` (un preview también es un build de producción y depende del hosting, todavía abierto en D-013); sitemap con todas las rutas de docs/06 desde ya (listaría páginas 404); `opengraph-image.tsx` como archivo de convención (pisaría siempre la imagen propia de cada documento: en Next, la metadata por archivo tiene prioridad sobre la de `generateMetadata`).
Consecuencias: el Paso 4.7 tiene que setear `INDEXAR_SITIO=true` y el dominio real. Los pasos de la Fase 3 suman su ruta al registro del sitemap. Favicon y `apple-touch-icon` quedan pendientes de un isotipo (PH-021): el wordmark no se lee a 32 px y no corresponde inventar una marca.

### D-030 — Infraestructura de movimiento: CSS + un observer compartido, Motion recién cuando haga falta
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 1.8 · Ajusta: D-011
Contexto: D-011 prevé Motion (`motion/react`) para los reveals. En el Paso 1.8 los patrones de base (reveal, parallax, hover de imagen, scroll suave) resultaron chicos y resolubles con CSS y ~150 líneas propias, y Motion sumaría JS a cada página para eso (unos 5 kB con `LazyMotion`, más de 30 kB con el componente completo), además de una dependencia.
Decisión:
- **`Reveal` sin librería**: un `IntersectionObserver` compartido por combinación de opciones y transiciones CSS (opacity, transform, clip-path). El HTML del servidor es siempre visible; al hidratar se ocultan solo los bloques que están *debajo* de la pantalla. Lo que ya se ve no se anima: no parpadea, no demora el LCP y sin JS todo se lee. Variantes `subir`, `fundido`, `recorte` (de arriba hacia abajo en todo el sitio) y `asentar` (1.06 → 1); `escalonado` para hijos directos (máx. 3 pasos de 80 ms).
- **`ParallaxMedia`**: `animation-timeline: view()` en CSS (corre fuera del hilo principal) y, donde no hay soporte, un respaldo en JS que escribe el transform por frame solo mientras la imagen está a la vista. La capa es 8 % más alta que el marco; recorrido máximo ±4 %. Solo desde 1024 px y sin movimiento reducido; solo imágenes (un video se muestra quieto).
- **Preferencias centralizadas**: consultas en `lib/motion/preferencias.ts`, `useReducedMotion()`/`useMediaQuery()` con `useSyncExternalStore`, un único listener de scroll/resize (`alScrollear`, también lo usa el header). En CSS, cada patrón trae su bloque `prefers-reduced-motion`: reveals como fundido de 150 ms, sin parallax, sin zoom de hover, anclas sin scroll suave.
- **Tokens**: duraciones, curvas, desplazamiento, escalonado, escalas y recorrido del parallax en `tokens.css`, con espejo en `lib/motion/tokens.ts` verificado por test. Otro test audita `globals.css` y los componentes: ninguna transición ni keyframe toca propiedades de layout.
- Motion se instala (con su justificación acá) cuando una sección necesite secuencias o gestos que el CSS no resuelve bien: candidatos, el Proceso (2.8) y los carriles con arrastre.
Alternativas descartadas: Motion `whileInView` (JS extra por un fade; y su estado inicial `initial` esconde el contenido del HTML hasta hidratar, o obliga a un script previo); ocultar todos los reveals con una clase en `<html>` antes de pintar (lo que está a la vista queda invisible hasta que hidrata, que en un celular de gama media son segundos); `scroll-timeline` puro para los reveals (el efecto queda atado a la posición del scroll y se deshace al subir, no es una entrada "una vez").
Consecuencias: en Firefox sin scroll-driven animations el parallax lo mueve el respaldo en JS (hilo principal). Un ancestro con `overflow: hidden` rompe el parallax en CSS: las secciones usan `overflow: clip`. Lo que está a la vista al cargar no hace reveal: el movimiento de apertura del hero (Paso 2.1) se diseña aparte, partiendo de un estado visible.

### D-031 — Hero: placa de texto, titular en escala H2 y header transparente resuelto en CSS
Estado: Propuesta · Fecha: 2026-09-25 · Paso: 2.1 · Ajusta: docs/06 §3 y §4.1
Contexto: la ficha pide foto a pantalla completa con el texto abajo a la izquierda ("scrim solo si hace falta"), CTA visible sin scroll en 360×640 y header transparente con texto claro sobre el hero. Con el scrim máximo de docs/02 (carbón al 55 %) sobre una foto clara, el texto crema llega a ~3:1: no cumple AA, y no se sabe de antemano cómo va a ser cada foto. Además, el header decidía la transparencia en JS después de hidratar (un parpadeo de fondo sobre la foto al cargar).
Decisión:
- **Placa**: desde tablet, el titular, la bajada y los CTAs van en una placa del color de la sección (crema), abajo a la izquierda (10 columnas en tablet, 7 desde 1024 px), que sigue hasta el borde izquierdo de la pantalla y empalma con la sección siguiente. Es legible con cualquier foto, sin scrim, y remite al rótulo de un plano. En mobile, la foto va arriba y ocupa el alto que deja el texto (mínimo 160 px): el CTA siempre entra en la primera pantalla.
- **Titular en la escala H2** (32 → 60 px), no H1 (40 → 88 px): con siete palabras, la escala H1 da 5 líneas en 360 px (el CTA queda debajo del pliegue) y una placa que tapa media foto en desktop; la H2 las deja en 3. Sigue siendo el `<h1>` de la página.
- **Header transparente en CSS** (`body:has([data-header-sobre-imagen])`): correcto desde el primer pintado, sin esperar a JS; solo desde tablet (en mobile la foto va debajo del header). Campo nuevo `tonoHeader` en el bloque: "texto claro" (con una sombra suave arriba, la excepción de gradiente de docs/02) o "texto oscuro" para fotos claras arriba. Quien carga la foto elige el que se lee.
- **Carga**: la foto del hero se precarga con prioridad alta (`preload` + `fetchPriority`, la API de Next 16; `priority` quedó obsoleto y ya no pedía prioridad alta). El logo del pie y el de fondo oscuro del header se cargan diferidos para no competir con ella.
- **Movimiento**: la foto se asienta (1.06 → 1, parte visible); cada palabra del titular sube desde su máscara, todas juntas, así se lee como líneas que suben. La copia animada es `aria-hidden` y el `<h1>` lleva el texto completo. Con movimiento reducido, nada.
Alternativas descartadas: texto sobre la foto con scrim (no garantiza AA); calcular la luminancia de cada foto al subirla para decidir (más complejo que dejar elegir el tono a quien la ve); escala H1 con la foto más chica en mobile (la foto quedaba en una franja); máscara por línea medida con JS (la animación arrancaría recién al hidratar).
Consecuencias: con la imagen de ejemplo (clara) el seed pone el menú en tono oscuro. Al cargar la foto real hay que revisar el tono del menú (Paso 4.6). En 360×640 la foto queda en 160 px: es el costo de tener el CTA a la vista en el viewport más chico; desde 390×844 ronda los 360 px.

### D-032 — Ritmo del home: fondos validados en el CMS y un solo cierre
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 2.11 · Ajusta: docs/06 §2 y §12
Contexto: docs/06 §2 pide no repetir fondo ni patrón en secciones seguidas, pero el orden y el fondo de cada sección son editables en /admin: la regla se podía romper sin darse cuenta. Además, el home terminaba con tres llamados seguidos: la sección CTA (cobre), Contacto y la banda del footer, que en el seed repite la misma frase y los mismos botones.
Decisión:
- **Validación en el global Home** (`lib/ritmo.ts`): no se puede publicar un orden con dos secciones visibles seguidas del mismo fondo; el mensaje dice qué posiciones chocan. El hero cuenta como "imagen" y las secciones ocultas no cuentan. El patrón no se valida: lo fija cada bloque en el código, no el CMS.
- **Un solo cierre**: si la página tiene su sección de llamado a presupuesto, el footer omite su banda de frase + CTA + WhatsApp (CSS con `:has()`, como el header transparente de D-031). En las páginas sin llamado propio la banda sigue.
- **Largo de secciones**: Fabricación pasa a dos columnas desfasadas en desktop (de 4,6 a 2,8 pantallas) y un e2e controla que ninguna sección pase de 3,6 pantallas en 1440 × 900, salvo la escena fija del Proceso.
Alternativas descartadas: solo un aviso (no bloquea) en /admin, porque Payload no tiene advertencias no bloqueantes por campo; sacar la banda del footer en todo el sitio (en las páginas internas es el único cierre).
Consecuencias: un editor que quiera dos secciones seguidas del mismo color tiene que cambiar el fondo de una. En mobile el texto del hero (crema) empalma con Quiénes somos (crema): se acepta porque el hero es "imagen" en docs/06 §2 y la sección siguiente abre con su eyebrow.

### D-033 — Páginas de tipología: una plantilla que reusa las secciones del home
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 3.1 · Ajusta: docs/05 (paginas, ajustes), docs/06 §5
Contexto: las 7 páginas de tipología comparten estructura (docs/06 §5) y su contenido ya estaba modelado en la colección Tipologías. Faltaban tres cosas: de dónde salen los títulos de las secciones comunes (no pueden quedar en el código, regla 3), qué es el hub `/muebles-a-medida` en el CMS, y cómo evitar duplicar componentes que ya existían en el home.
Decisión:
- **Una plantilla, una página por documento**: `/muebles-a-medida/[slug]` se genera desde la colección (sin código nuevo por tipología) y reusa las secciones del home: mosaico de fotos (extraído de Proyecto destacado), muestrario de placas con ficha, tira de proyectos con el aviso de honestidad, llamado final en cobre. Proceso resumido: los pasos del bloque Proceso del home, con link a `/#proceso`.
- **Títulos de sección en Ajustes → Páginas de tipología** (con valores por defecto): se editan una vez para las 7.
- **El hub es una Página del CMS** con slug `muebles-a-medida` (título = H1, bajada, secciones, SEO). Las páginas suman los bloques Qué fabricamos y Llamado a presupuesto.
- **Fondos repartidos por código** (`alternarFondos`): si a una tipología le falta una sección (sin proyectos, sin preguntas), las vecinas no quedan del mismo color.
- **Schema honesto**: `Service` y `FAQPage` solo en tipologías que no son de ejemplo; las migas, siempre.
- El presupuesto se precarga con `?tipologia=` (`resolverCta` con parámetros; `hrefPresupuesto` suma el origen sin pisarlos) y WhatsApp usa el mensaje de la tipología.
Alternativas descartadas: un global propio para el hub (una página del CMS ya tiene título, SEO y bloques); títulos en `ui-strings` (son copy, no texto de sistema); un bloque por sección de la plantilla (7 páginas × 8 bloques para editar lo mismo).
Consecuencias: los bloques de contenido adicional de cada tipología (`contenido`, bloques genéricos) todavía no tienen componentes: se construyen con las páginas institucionales (3.5/3.7). Dentro de páginas, Qué fabricamos usa `dbName: que_fab` por el límite de 63 caracteres de Postgres en los nombres de enum.

### D-034 — Proyectos: filtro en el servidor, plantilla de caso y honestidad en el schema
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 3.3 · Ajusta: docs/05 (ajustes), docs/06 §7, docs/08 §4
Contexto: `/proyectos` necesita un filtro por tipo con el estado en la URL (docs/06 §1.2) que funcione sin JS, y cada proyecto una página con ficha, relato, galería con visor y cierre. El relato vive en `contenido` (bloques genéricos), que todavía no tenían componentes.
Decisión:
- **Filtro con links `?tipo=` resuelto en el servidor**: `/proyectos` se renderiza por pedido (lee `searchParams`) sobre consultas cacheadas por tag. Funciona sin JS, se comparte, el canonical sigue en `/proyectos` y solo se ofrecen los tipos con proyectos (ningún filtro vacío). La navegación con JS no mueve el scroll y la cantidad se anuncia (`role="status"`).
- **Plantilla de proyecto** (una página por documento, pre-renderizada): H1 + apertura a pantalla completa + ficha (con links a las tipologías y a las placas del catálogo) → relato con los bloques del CMS → galería por ambiente con visor (`<dialog>` nativo, flechas del teclado) → proyecto siguiente (orden de /admin) → cierre. Un proyecto de múltiples unidades cierra en `/constructoras#cotizar`; los demás, en presupuesto. Títulos y botones en Ajustes → Páginas de proyecto.
- **Bloques genéricos con componente** (texto, frase, imagen completa, galería, texto + imagen, preguntas): se adelantan del 3.5 porque el relato los necesita; sirven también a páginas y tipologías. Los que no tienen titular son secciones sin nombre (`Section` acepta `tituloId` vacío de forma explícita).
- **Honestidad**: el aviso "Imágenes ilustrativas" también va en proyectos de ejemplo (`esPlaceholder`), no solo en los conceptuales. `CreativeWork` solo en proyectos reales y, si sus imágenes son ilustrativas, sin imágenes en el schema.
Alternativas descartadas: filtrar en el cliente sobre una página estática (sin JS los links no filtrarían); una página por tipo (`/proyectos/multi-unidad`: duplica contenido, docs/06 §1.2); un visor con librería (el `<dialog>` del sitio ya resuelve foco, Esc e inercia).
- **Caché de datos versionada por el modelo del CMS**: las claves de `unstable_cache` incluyen un hash de `payload-types.ts` calculado en el build (`next.config.ts` → `VERSION_ESQUEMA_CMS`). La caché sobrevive a builds y deploys: sin esto, el build del 3.3 leyó un Ajustes cacheado antes de que existiera `plantillaProyecto` y pre-renderizó los proyectos como 404. Cambiar el modelo invalida la caché sola; sin cambios de modelo, se sigue aprovechando.
Consecuencias: `/proyectos` no es estática (cada pedido arma el HTML con datos cacheados). El video del caso (docs/11 §3) todavía no se muestra: el campo existe y se conecta con el material real.

### D-035 — Catálogo de materiales: estado en la URL sin librería y grilla por tandas
Estado: Reemplazada por D-048 (se mantiene `?placa=` sin librería) · Fecha: 2026-09-26 · Paso: 3.4 · Ajusta: docs/03 §3.1 (`nuqs`), docs/04 §9, docs/05 (ajustes), docs/06 §8
Contexto: el catálogo necesita búsqueda y filtros combinables con el estado en la URL (compartible, con el botón atrás funcionando), una vista ampliada por `?placa=` y seguir fluido con 200+ placas. docs/03 y docs/04 preveían `nuqs` para el estado en la URL; no estaba instalado.
Decisión:
- **Sin `nuqs`**: Next 16 sincroniza `history.pushState/replaceState` con `useSearchParams`, así que la URL es el estado sin dependencia nueva. Filtros, orden y ficha abierta suman una entrada al historial (atrás deshace); lo que se escribe en la búsqueda y el paso entre placas la reemplazan. Parseo y escritura de la URL son funciones puras (`src/lib/catalogo.ts`) que usan el servidor y el navegador.
- **Filtrado en el cliente sobre la lista completa, primer HTML resuelto en el servidor**: la página se arma por pedido y el componente filtra con la URL real, así el HTML ya viene filtrado. Sin JS, la barra es un formulario GET (botón "Aplicar" visible solo con `@media (scripting: none)`).
- **Grilla por tandas de 48** con "Mostrar más" (un link `?ver=96` que con JS no recarga). Medido con 244 placas en el build de producción, en la PC de desarrollo: 24 KB de HTML comprimido, 25 imágenes al cargar, 150–430 ms por cambio de filtro (sin tandas, el HTML sin comprimir pesaba 699 KB y cada cambio re-pintaba todo). Las tarjetas fuera de pantalla no se pintan (`content-visibility`) y el color de referencia de cada placa es el fondo mientras carga su textura (sin blur embebido).
- **Vista ampliada** en el `<dialog>` del sitio (no Radix, como el resto de los diálogos): textura con lupa (clic o Enter acerca; el puntero o el arrastre eligen la zona), ficha solo con lo cargado, "Usala en" con las tipologías que la sugieren, WhatsApp con el nombre precargado (plantilla del global Contacto) y anterior/siguiente con flechas sobre lo filtrado.
- Textos del botón de consulta y de "Usala en" en Ajustes → Catálogo de materiales.
Alternativas descartadas: instalar `nuqs` (resuelve lo mismo con una dependencia); filtrar en el servidor en cada cambio como `/proyectos` (con búsqueda mientras se escribe, cada tecla sería un pedido); virtualizar la grilla (una librería más y peor para buscar con Ctrl+F; con tandas alcanza).
Consecuencias: `/materiales` no es estática. Los datos de todas las placas viajan en la página (comprimidos, ~24 KB con 244): con miles habría que paginar en el servidor. En mobile el orden se elige desde "Filtros", para que la barra fija ocupe dos líneas.

### D-036 — Páginas institucionales: ruta genérica del CMS y zona de trabajo desde Contacto
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 3.5 · Ajusta: docs/05 §5 (bloques), docs/06 §9–10
Contexto: `/nosotros` y `/fabricacion` ya existían como páginas del CMS (seed del 1.4) pero sin ruta. docs/06 §9 pide la zona de trabajo en Nosotros, y §10 el recorrido del taller en etapas "como el del home, extendido".
Decisión:
- **Ruta genérica `/[slug]`** para las páginas del CMS: encabezado (título = H1, bajada) y sus bloques. Una página nueva en /admin se publica sin código. Los slugs con ruta propia (hub, constructoras, proyectos, materiales) y la política de privacidad (legales, Paso 3.7) quedan fuera; cualquier otro slug inexistente da 404.
- **Bloque `zonaTrabajo`**: titular, texto y link; las localidades salen del global Contacto (la misma lista que va al schema `areaServed`), agrupadas por provincia y con el taller marcado. Nada se carga dos veces.
- Las páginas suman el bloque **Fabricación** (el recorrido del home, con hasta 8 etapas) y la zona de trabajo.
- Contenido solo con lo confirmado: la maquinaria de PH-015; "embalaje" (listado en docs/06 §10) queda afuera hasta que TRES D lo confirme. El texto enriquecido del seed admite links internos `[texto](/ruta)`.
Alternativas descartadas: rutas fijas `/nosotros` y `/fabricacion` en el código (cada página nueva pediría código); cargar las localidades en el bloque (duplica el global y se desincroniza del schema).
Consecuencias: el sitemap lista `/nosotros` y `/fabricacion` como rutas fijas; una página nueva creada en /admin todavía no entra sola al sitemap (se resuelve con las legales en 3.7).

### D-037 — Formularios: un recorrido común, Turnstile que no pierde pedidos y emails listos para el proveedor
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 3.6 · Ajusta: docs/05 §6, docs/09 §4
Contexto: el Paso 3.6 pide guardar, notificar por email, proteger contra spam y funcionar sin JS. Las cuentas de email transaccional y de Turnstile se crean con el dominio definido (PH-041, Paso 4.7), así que hoy no hay claves.
Decisión:
- **Un solo recorrido** para `/presupuesto` y el formulario de obra: trampa → validación (el mismo esquema zod que en el navegador) → Turnstile → límite de envíos → guardado. Piezas de UI compartidas (campo, consentimiento, éxito, alerta con WhatsApp, campos ocultos con origen y UTM).
- **Turnstile se activa solo con las claves** (`TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`), sin dependencia: el widget oficial de Cloudflare ("interaction-only", casi siempre invisible) y la verificación por `fetch`. Un token **rechazado** no se guarda; **sin token** (envío sin JavaScript) o con Cloudflare caído, la consulta **se guarda con una nota interna** para revisarla: perder un pedido real es peor que revisar uno dudoso, y el sitio tiene que funcionar sin JS.
- **Emails desde un hook de Consultas** (`afterChange` al crear), independientes del proveedor: notificación a `CONTACT_NOTIFY_EMAIL` con todos los datos, reply-to del cliente y link a /admin; acuse al cliente solo si se activa en Ajustes y tiene texto (asunto y cuerpo editables, WhatsApp confirmado). HTML simple y accesible + texto plano, todo lo escrito por la persona escapado. Un envío que falla no deshace la consulta. Hasta el 4.7 Payload los escribe en la consola; conectar Resend (docs/05) es instalar el adaptador y una línea de configuración.
- **UTM** leídos en el navegador (`useSyncExternalStore`): funcionan también en páginas estáticas como /constructoras.
- `/presupuesto`: "Otra consulta" guarda tipo `otra` y vuelve obligatorio el mensaje; "Otro mueble" queda como casilla en la consulta. `/contacto` es una página del CMS con las secciones Contacto y Zona de trabajo, y el negocio local en el schema.
Alternativas descartadas: exigir Turnstile siempre (rompe el envío sin JS); instalar ya el adaptador de Resend sin cuenta ni dominio (no se puede probar y es una dependencia más sin uso); un plugin de formularios de Payload (el formulario es del sitio, no del editor, y ya tenía su esquema compartido).
Consecuencias: hasta el Paso 4.7 no llega ningún email (las consultas se ven en /admin → Consultas). Con Turnstile activo, los envíos sin JS pasan como "sin verificar": si aparece spam por ahí, se puede endurecer.

### D-038 — 404 global desde el CMS, páginas del CMS en el sitemap y privacidad por la ruta genérica
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 3.7 · Ajusta: docs/06 §12–13, docs/08 §1
Contexto: el sitio tiene dos layouts raíz (frontend y Payload), así que una URL que no coincide con ninguna ruta mostraba la 404 por defecto de Next, no la del sitio. Además, una página nueva de /admin no entraba al sitemap (pendiente de D-036), y la política de privacidad no tenía ruta.
Decisión:
- **404 única del sitio** (`(frontend)/not-found.tsx`), con textos en Ajustes → Página no encontrada: titular humano, texto, botón a presupuesto (el origen del pedido es el link roto), link al inicio y "Por dónde seguir" armado solo con las tipologías y las páginas de proyectos, materiales y contacto. Para las URL que no coinciden con ninguna ruta se usa `experimental.globalNotFound` (`app/global-not-found.tsx`, que envuelve la misma 404 en el layout del frontend). Los segmentos dinámicos la reexportan, así que los tres caminos muestran lo mismo con status 404 y `noindex`.
- **Error de servidor** (`(frontend)/error.tsx`): texto del sistema en `ui-strings`, botón para reintentar y link a contacto; al log solo va el `digest`.
- **Sitemap**: la colección `paginas` entra entera (sin borradores, de ejemplo ni "Ocultar de los buscadores") y se deduplica contra las rutas fijas.
- **Política de privacidad** por la ruta genérica `/[slug]`, con `noindex` y fuera del sitemap. Borrador conforme a la Ley 25.326 con el titular (nombre y CUIT, solo acá) y la leyenda de la AAIP, marcado como ejemplo hasta que TRES D lo valide (PH-042).
Alternativas descartadas: una ruta fija `/politica-de-privacidad` (la ruta genérica ya resuelve encabezado, SEO y aviso de ejemplo); un `[...resto]` catch-all para forzar la 404 (pisa las rutas de Payload y devuelve 200 si no se cuida).
Consecuencias: `globalNotFound` es experimental en Next 16; si cambia su API, alcanza con volver al catch-all. **Sin JavaScript**, un `notFound()` desde una ruta dinámica devuelve 404 con el cuerpo vacío (la 404 llega por streaming); con JS y en URL que no coinciden se ve completa. `pnpm seed limpiar` borra la política mientras siga marcada como ejemplo.

### D-039 — SEO on-page: títulos con modificador local, sitemap coherente con noindex, H1 sin copia oculta y /llms.txt
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 4.1 · Ajusta: docs/08 §1, §2 y §8
Contexto: la auditoría del Paso 4.1 (21 rutas en el build de producción) dio 0 links rotos, 0 títulos duplicados, un H1 por página y ningún salto de encabezado, pero encontró títulos de más de 60 caracteres, descripciones de 64 a 200, los proyectos compartidos como `website`, el titular del home dos veces en el HTML (una copia para lectores y otra animada) y rutas fijas con página de ejemplo (`noindex`) listadas en el sitemap.
Decisión:
- **Títulos y descripciones en la pestaña SEO de cada documento** (no en el código): el seed completa solo los vacíos, con un test que controla los largos (título ≤ 60 con la plantilla, descripción de 140 a 160, sin repetidos). Las tipologías principales llevan el modificador local donde entra ("Cocinas a medida en Neuquén"), porque la búsqueda real es local; docs/08 sugería "en melamina", que queda en la descripción.
- **Sitemap coherente con `noindex`**: una ruta fija que muestra una página del CMS sigue las reglas de esa página (fuera si es de ejemplo o está oculta) y toma su fecha de modificación.
- **Proyectos con `og:type` `article`** (docs/08 §2).
- **H1 del home con `aria-label`** en vez de una copia `sr-only`: el texto queda una sola vez en el HTML para los buscadores; los lectores de pantalla leen el nombre completo y no palabra por palabra.
- **`/llms.txt`** generado desde el CMS con las reglas del sitemap y solo datos confirmados. Sin dependencias.
- **Escena fija del Proceso decidida por CSS** (`@media … and (scripting: enabled)`), no por el atributo que pone la isla: en producción la hidratación agregaba ~1700 px después de que el navegador saltaba a un ancla, y `/#contacto` quedaba lejos de la sección.
Alternativas descartadas: títulos armados en código a partir del nombre (contenido en el código, CLAUDE.md §5.3); dejar las rutas fijas siempre en el sitemap (Google recibe una URL `noindex` como candidata, señal contradictoria); sacar las máscaras del titular (se pierde la entrada del hero).
Consecuencias: **mientras todo el contenido sea de ejemplo, el sitemap tiene solo el home y `/llms.txt` solo los datos de la empresa**: al validar cada página con TRES D (quitar "Contenido de ejemplo"), entra sola. Los 3 proyectos de ejemplo comparten descripción (son `noindex` y se reemplazan, PH-034). Después de `pnpm seed` hay que borrar `.next/cache` antes del build local: el seed escribe fuera de Next y la caché de datos no se entera (en producción los cambios pasan por /admin y sus hooks). El Rich Results Test necesita una URL pública: queda para el 4.7. Favicon y `apple-touch-icon` siguen esperando un isotipo (D-029, PH-021).

### D-040 — Zonas de toque de 44 px sin mover el layout y auditoría de accesibilidad permanente
Estado: Propuesta · Fecha: 2026-09-26 · Paso: 4.2 · Ajusta: docs/10 §1.3 y §1.6
Contexto: la auditoría del Paso 4.2 (axe con WCAG 2.2 AA y best-practice en 16 rutas × 2 anchos y en los estados abiertos, Tab por cada página, reflow a 320, texto al 200 %, árbol de accesibilidad) dio 0 violaciones de axe. Lo que no cumplía docs/10 eran las zonas de toque: links del footer de 26 px, migas de 21, teléfono/WhatsApp/email/redes y links sueltos ("Volvé al inicio", "Limpiar filtros", la ficha del proyecto) por debajo de 44 px. WCAG 2.2 AA pide 24; docs/10, 44.
Decisión:
- **Listas apiladas** (columnas del footer, contactos del menú): el link mide 44 px de alto (`min-h-11`), sin separación extra entre ítems.
- **Links sueltos de una línea** (migas, contacto, redes, links de sección, ficha del proyecto): clase **`.area-tactil`**, una capa invisible centrada que lleva la zona a 44 × 44 sin cambiar el diseño; si el link ya mide eso, no crece.
- **Links dentro de un párrafo** quedan como están: es la excepción de WCAG 2.5.8 para texto corrido.
- El email del formulario comparte la ayuda y el error de "teléfono o email" (`aria-describedby`).
- **`tests/e2e/a11y.e2e.spec.ts`**: axe en todas las rutas (1440 y 360), estados abiertos, primer Tab al skip link, zonas de toque y reflow a 320. Una ruta nueva se suma a su lista.
Alternativas descartadas: subir todos los links a 44 px de alto (el footer y las migas crecían sin necesidad visual); padding en links inline (el área crece pero se pisa entre líneas).
Consecuencias: la prueba con lector de pantalla real (NVDA o VoiceOver) no se puede automatizar: queda como verificación manual (checklist en PROGRESO). Los specs que usan /dev/estilos solo corren contra dev.

### D-041 — Performance: fuentes livianas, validación diferida, srcset recortado y presupuesto de JS a revisar
Estado: Propuesta (el presupuesto de JS espera confirmación de la usuaria) · Fecha: 2026-09-27 · Paso: 4.3 · Ajusta: docs/10 §3.2
Contexto: Lighthouse mobile en el build de producción dio Performance 49 en el home, A11y 100, CLS 0. Se encontró: 4 archivos de fuentes precargados (~257 KB, `latin` + `latin-ext` y la mono), **zod y el código de los formularios en todas las páginas** (96 KB gzip, 88 sin usar: Turbopack junta en un grupo todas las islas que la página referencia, y RenderBlocks referencia el formulario de obra), `srcset` con 8 anchos hasta 3840 en 60 imágenes. El JS de base de Next 16 + React 19 (react-dom, router, runtime) ya son ~118 KB gzip. Esta PC (benchmark de CPU 590–914, 3,8 GB de RAM) da resultados que varían ±50 % entre corridas (una misma página: 39 y 90).
Decisión:
- **Fuentes solo con el subset `latin`** (cubre el español) y la mono **sin precarga**: se precargan solo la del H1 y la del cuerpo (docs/10 §3.2), 112 KB en total.
- **Validación de los formularios diferida**: las opciones que usa la UI pasan a `lib/forms/opciones.ts` (sin zod) y la validación (`lib/forms/validar.ts`, con zod) llega con `import()` al primer foco, puntero o toque sobre el formulario (`useValidador`). Si alguien envía antes de que llegue, valida el servidor, igual que sin JS. `next/dynamic` desde el servidor no alcanzaba: Turbopack igual lo agrupaba.
- **`images.deviceSizes` [640, 828, 1080, 1440, 1920, 2560] e `imageSizes` [64, 128, 256, 384]**: srcset más cortos y menos variantes que generar y cachear.
- **Medición calibrada**: en esta PC, Lighthouse con `--throttling.cpuSlowdownMultiplier=2` (la calibración que Lighthouse indica para un benchmark de ~800); la medición que vale es **PageSpeed Insights sobre la URL publicada** (Paso 4.7).
- **Propuesta: presupuesto de JS del home en "código propio ≤ 60 KB gzip" más la base del framework**, en lugar de 130 KB totales: la base de Next 16 + React 19 ya ocupa ~118 KB y no se puede recortar sin cambiar de stack. Hoy el código propio del home suma ~55 KB.
Alternativas descartadas: `content-visibility: auto` en las secciones bajo el pliegue (la ganancia no se pudo medir en esta PC y complica las anclas y la escena fija del Proceso; queda como candidata si PSI da < 90); quitar el eje `opsz` de Fraunces (docs/02 lo usa en los titulares grandes); sacar animaciones o islas (identidad > performance mientras se cumplan los mínimos).
Consecuencias: JS del home de 173 KB gzip transferidos (antes ~270 con zod); fuentes 131 KB (antes ~257); A11y 100 y CLS 0 en todas las rutas medidas; BP 96 solo por el `favicon.ico` que falta (va con las imágenes, al final) y SEO 69 solo por el `noindex` local. Performance calibrada 57–90 según la corrida y la página: **el criterio "≥ 90" queda sin verificar hasta medir con PSI en el 4.7**. Si ahí no llega, los siguientes candidatos son `content-visibility`, reducir el DOM duplicado del menú y el placeholder blur solo en imágenes grandes.

### D-042 — Primero un MVP local; imágenes y configuraciones después
Estado: Vigente · Fecha: 2026-09-27 · Paso: 4.7a · Ajusta: el orden de la Fase 4
Contexto: la usuaria pidió priorizar un MVP que pueda levantar y probar, y dejar para después todo lo de imágenes y configuraciones, sin correr tests ni builds.
Decisión: el 4.7 se divide en **4.7a MVP local** (hecho: `docs/MVP.md`) y **4.7b Deploy y configuraciones** (diferido). Quedan diferidos con él la medición PSI del 4.3, las imágenes (4.6b), los datos de TRES D (4.6a) y las pruebas manuales (4.6c). El MVP corre solo con `DATABASE_URL` y `PAYLOAD_SECRET`: email, Turnstile, Blob y analytics ya eran opcionales en el código (docs/03 §6), así que no hizo falta tocarlo.
Alternativas descartadas: un deploy de preview (necesita hosting y cuentas: justo lo que se difiere).
Consecuencias: en el MVP no salen emails (las consultas quedan en /admin), el anti-spam es el campo trampa más el límite de envíos, se ven las imágenes y marcas de "Ejemplo" y no hay favicon. Con `pnpm start` sobre una base nueva faltan las tablas hasta crear las migraciones en el 4.7b: el esquema se crea con `pnpm dev`.

### D-043 — Guías: colección propia, cuerpo de lectura con bloques propios y contenido de referencia marcado como ejemplo
Estado: Propuesta · Fecha: 2026-09-27 · Paso: 5.4 · Ajusta: docs/05 §3, docs/06 §1, docs/08 §3–4
Contexto: el Paso 5.4 pide contenido SEO de largo plazo ("cómo elegir melamina", "medidas de placares"). docs/06 reservaba `/guias/[slug]` sin definir modelo ni diseño. Las guías hablan de medidas y materiales: es fácil afirmar cosas que TRES D no confirmó.
Decisión:
- **Colección `guias`** (drafts, orderable, SEO, redirecciones) con plantilla `/guias/[slug]` pre-renderizada y listado `/guias` sobre una página del CMS (slug `guias`, como `/proyectos`). Entran al sitemap, a `/llms.txt` y a los links internos del CMS con las reglas de siempre (nada de ejemplo).
- **Cuerpo con bloques propios** (`guiaTexto`, `guiaMedidas`, `guiaImagen`) que viven en **una sola columna de lectura**, sin fondo ni sección propia: los bloques genéricos son secciones con tema y partían el artículo en franjas. Los H2 del texto arman el índice "En esta guía" (fijo al costado desde 1024 px) con anclas calculadas una sola vez (`titulosDeGuia` / `crearAnclas`) y van en una escala intermedia entre H2 y H3.
- **Tabla de medidas como ficha P-SHEET** (concepto a la izquierda, medida en mono a la derecha, hairlines): responde la búsqueda de un vistazo y usa el lenguaje técnico de la marca (R-05).
- **Enlazado**: cada guía elige hasta 3 tipologías; aparecen al pie de la guía (tarjetas con foto, el componente de "tipologías afines") y la guía aparece en la página de la tipología ("Para leer antes de decidir", lista compacta). El footer suma "Guías" en la columna Empresa (seed).
- **Schema `Article`** (autora y editora: la organización), `BreadcrumbList` siempre y `FAQPage` solo con preguntas reales; nada de eso en guías de ejemplo. Fecha "Revisada el" solo si TRES D la carga: sin revisión no se muestra una fecha.
- **Contenido**: tres guías con medidas y criterios de referencia del rubro (no datos de TRES D), de lo confirmado solo muestras de material y medición sin costo. Van como **Contenido de ejemplo** (noindex, fuera del sitemap) hasta que TRES D las revise (PH-046).
Alternativas descartadas: guías como Páginas del CMS en `/[slug]` (URL fuera de `/guias`, sin tipologías relacionadas ni índice); reusar los bloques genéricos (el artículo quedaba en franjas de colores); una tabla HTML con encabezados (necesita rótulos de columna que serían copy fijo; la ficha no los necesita); resaltar en el índice la sección actual con JS (una isla más para algo que el índice fijo ya resuelve).
Consecuencias: la base suma las tablas de `guias` y una columna `guias_id` en las relaciones de links (se crean con `pnpm dev`; en producción, con las migraciones del 4.7b). En una base ya cargada, el link del footer hay que sumarlo desde /admin (el seed no pisa globals). Una guía nueva no necesita código.

### D-044 — `/arquitectos`: landing del CMS con plantilla compartida y consultas marcadas como profesionales
Estado: Propuesta · Fecha: 2026-09-27 · Paso: 5.6 · Ajusta: D-020, D-022, docs/06 §1, docs/09 §2
Contexto: D-020 dejó `/arquitectos` para la Fase 5. El mensaje y los apoyos para estudios ya estaban confirmados (docs/01 §3.3, PH-043) y la usuaria confirmó el 2026-09-27 que se pueden nombrar Faplac, Häfele y Grupo Euro. D-022 limita el sitio a dos formularios.
Decisión:
- **Página del CMS con slug `arquitectos`**, armada solo con secciones existentes y en el orden de lo que decide a un estudio (docs/01 §2): el detalle resuelto en taller (render, Faplac, Häfele y Grupo Euro, fabricación propia) → terminaciones de cerca (galería) → cómo trabajamos con estudios (proceso) → placas con muestras → lo que fabricamos → cierre "Consultá tu proyecto". Sin formulario propio (D-022): el cierre abre `/presupuesto?origen=/arquitectos`.
- **Consultas profesionales por origen**: lo que llega desde `/arquitectos` se guarda con tipo `profesional` (`ORIGENES_PROFESIONALES` en `lib/forms/presupuesto.ts`); "Otra consulta" sigue siendo `otra`. En /admin se filtran sin preguntarle nada extra a quien consulta.
- **Plantilla compartida `LandingServicio`** para `/constructoras` y `/arquitectos` (encabezado, secciones del CMS y `Service` solo con contenido real). De paso, `/constructoras` muestra la marca "Ejemplo" en el encabezado como el resto de las páginas de ejemplo.
- **Enlazado**: el ítem "Arquitectos y estudios" de Servicios del home apunta a la landing (el seed lo corrige en bases ya cargadas solo si sigue con el valor anterior del seed) y el footer suma "Arquitectos" en Empresa (bases nuevas). El header no cambia (D-021: seis ítems).
- H1 "Muebles a medida para arquitectos" (3 líneas en 360 px); "y estudios" queda en la bajada y el cierre.
Alternativas descartadas: un formulario para estudios (tercer formulario, contra D-022; el general alcanza); un campo "¿Sos arquitecto?" en `/presupuesto` (suma una pregunta para todos por un dato que el origen ya da); ruta genérica `/[slug]` sin plantilla (sin schema `Service`).
Consecuencias: si se crea otra página para profesionales, hay que sumar su ruta a `ORIGENES_PROFESIONALES`. Con la página de ejemplo, `/arquitectos` va con `noindex` y fuera del sitemap hasta validarla en /admin.

### D-045 — Migraciones: una inicial commiteada y `pnpm migrate` explícito, sin `prodMigrations`
Estado: Propuesta · Fecha: 2026-09-27 · Paso: 4.7b (parcial) · Ajusta: D-042, docs/03 §7, docs/05 §8
Contexto: D-042 dejó anotado que `pnpm start` sobre una base nueva no tiene tablas: el esquema solo lo creaba `pnpm dev` (push). docs/03 pide migraciones en producción. Es lo único del 4.7b que no depende del hosting ni de cuentas.
Decisión: migración inicial generada con `payload migrate:create` (`src/migrations/`), scripts `pnpm migrate` y `pnpm migrate:create`, y el build de producción como `pnpm migrate && pnpm build`. Verificado: aplicada sobre una base vacía da el mismo esquema que la de desarrollo (2243 columnas, sin diferencias) y el build de producción arranca y lee sobre ella. Los archivos generados quedan fuera de ESLint y Prettier.
Alternativas descartadas: `prodMigrations` en el adaptador (corre las migraciones al iniciar en producción; contra la base local de `pnpm dev` pide confirmación en la terminal y deja `pnpm build`/`pnpm start` colgados); seguir con `push` en producción (docs/03 lo prohíbe: un cambio de modelo puede borrar datos sin aviso).
Consecuencias: cada cambio de colecciones o globals suma su migración en el mismo commit. La base local sigue con `push` (`pnpm dev`) y no se le corre `pnpm migrate`.

### D-046 — Tienda B2C: se mantiene D-008; una línea estándar sin pago online como primer paso posible
Estado: Propuesta · Fecha: 2026-09-27 · Paso: 5.3 · Mantiene: D-008
Contexto: el Paso 5.3 pide evaluar productos y tienda B2C. TRES D fabrica a medida, prioriza B2B, no se posiciona por precio y hoy no tiene productos estándar definidos (PH-035). "Tienda online" está en "Futuro: no afirmar" (docs/01 §3.6).
Decisión: **no se activa la tienda**. Si TRES D define piezas estándar, el primer paso es una **línea estándar sin pago online** (listado + ficha sobre la colección `productos`, precio "desde" y consulta con el producto precargado), que mide la demanda sin sumar logística, pagos ni obligaciones de venta online. La tienda con pago se evalúa solo si esa línea demuestra demanda. Criterios para reabrir y comparación completa en `docs/EVALUACION-TIENDA.md`.
Alternativas descartadas: construir ya el carrito con Mercado Pago (sin productos ni operación que lo sostenga, y con riesgo de posicionar a TRES D como mueblería online); borrar la colección `productos` (cuesta poco mantenerla oculta y acorta el paso B).
Consecuencias: el flag `mostrarProductos` sigue apagado. Si se avanza con la venta online, antes hay que revisar con el contador las obligaciones (botón de arrepentimiento, Data Fiscal, términos) y mostrar los datos del titular donde corresponda (docs/06 §12).

### D-047 — Catálogo real Faplac: familias de Faplac, línea y RH, carga por seed
Estado: Propuesta · Fecha: 2026-09-27 · Paso: 5.2 · Ajusta: D-014 (nombres de las familias)
Contexto: la usuaria entregó `faplac-web/` (57 placas del Catálogo Faplac 2026 con foto, línea, código, categoría, acabado, RH y una ficha descriptiva) y pidió poblar `/materiales` con esas imágenes.
Decisión:
- **Familias = categorías de Faplac** (Maderados · Unicolores · Piedras · Hilados) y **acabados = los de Faplac** (Supermate, Nature, Bark…). Las familias y acabados de ejemplo que ya no usa ninguna placa se borran para no dejar filtros vacíos. El tono sigue siendo faceta aparte (D-014).
- **Campos nuevos** en Placas: `linea` y `resistenteHumedad` ("También en RH"), visibles en la ficha del catálogo y del home. Migración `20260927_235913_catalogo_faplac`. Filtros por línea y RH quedan para después.
- **Carga por seed** (`src/seed/faplac.ts`): clave `id` del JSON (slug `imperial-castano`, nunca `codigo_faplac`, que se repite). Nombre = modelo (no hay repetidos). Descripción = primera oración de la ficha (≤ 140). Tono: el que nombra la ficha ("roble claro", "tono medio"); si no lo nombra, por la luminosidad L* de la foto. Color de referencia = promedio de la foto.
- **Contenido real** (`esPlaceholder: false`): se crea si falta y después se edita en /admin; el seed solo refresca la foto si el archivo de `faplac-web/imagenes/` cambió (mismo nombre, LEEME del catálogo). Fotos como `stock`; los 7 unicolores sin foto en el PDF, como `generada`, con nota interna para reemplazarlos.
- **Blanco Nature** (sin foto) no se publica. Las 24 placas de ejemplo se borran. Destacadas del home y sugeridas por tipología: elección editorial por slug en `src/seed/datos.ts`.
Alternativas descartadas: mapear las categorías de Faplac a las familias de ejemplo (Maderas/Lisos/Texturados/Especiales: "Piedras" e "Hilados" no encajan y el cliente busca con los nombres del fabricante); texto largo de la ficha en la descripción (el campo es una línea, R-02); un script de importación aparte (el seed ya es el camino de carga y es idempotente).
Consecuencias: PH-037 (permiso para usar las fotos de Faplac) sigue abierto y bloquea producción. Las fotos son chicas (≈ 400 × 200 px): alcanzan para tarjetas; para la vista ampliada conviene reemplazarlas por las oficiales de 1200 × 1200 con el mismo nombre. Estilos recomendados y la muestra extra de Imperial no se cargan (no hay campos).
Nota 2026-09-27 (Paso 5.2b): **"Combina con…"** en la ficha. Relación `combinaciones` (Placas → Placas, hasta 6, en orden) y rótulo en Ajustes → Catálogo de materiales (migración `20260928_004946_combina_con`). Miniaturas con nombre debajo del botón de WhatsApp (la consulta sigue primero); cada una abre esa placa en la misma vista (`?placa=`, suma entrada al historial: atrás vuelve). El catálogo manda solo los slugs y la ficha los resuelve con las placas ya cargadas: sin consultas extra, y una placa no disponible no aparece. El seed las completa desde `combinaciones_sugeridas` solo si el campo está vacío. No se distingue en pantalla si la combinación es oficial de Faplac (Imperial) o propuesta del taller: el rótulo es neutral y no se atribuye a Faplac.

### D-048 — Catálogo por línea: acordeón horizontal de texturas, líneas en el CMS
Estado: Vigente (confirmada por la usuaria) · Fecha: 2026-09-27 · Paso: 5.2c · Reemplaza: D-035, D-014
Contexto: la usuaria pidió `/materiales` como un "acordeón horizontal de texturas" por línea (patrón de interacción de un catálogo de referencia, sin su código ni estética), con los datos de `faplac-web/`. Se le propusieron tres cambios y los aceptó, junto con reemplazar la grilla con filtros (opción A).
Decisión:
- **Datos en Payload**, no en `public/placas/` ni en un JSON: colección **Líneas de placas** (`lineasMaterial`: nombre, bajada, orden) cargada por el seed con los textos de la usuaria; en Placas, `linea` pasa de texto a relación, se suman `estilos` (texto múltiple) y la descripción completa (máx. 300); la textura deja de ser obligatoria (Blanco Nature se publica con "Imagen próximamente").
- **Acordeón horizontal desde 1024 px** (y no desde 768): en tablet, los 10 paneles de Mesopotamia quedaban en ~45 px. Debajo, **acordeón vertical** (nota 2026-09-30, a pedido de la usuaria, que quería ver el mismo efecto en el teléfono; reemplaza al carrusel): bandas de 56 px a todo el ancho que se abren a 320 px. Un toque abre la banda y otro la ficha; el foco que da el toque (Android lo da antes del clic) no abre la banda, el del teclado sí. Una sola lista de `<button>` para los dos layouts; el cambio es de CSS. El panel abierto crece por `flex-grow` (calculado según cuántas placas tiene la línea para llegar a ≈ 42 %) con transición de 450 ms; con movimiento reducido, sin transición.
- **Ficha existente extendida** (lupa, `?placa=`, atrás, foco): línea y familia arriba, estilos en los datos, "Combina con" en chips con el color de cada placa, WhatsApp "Hola, quiero consultar por la placa {nombre} – Línea {linea}" (editable en Contacto) y botón "Consultar por esta placa" (Ajustes).
- **Columna de puntos** con IntersectionObserver (franja en el centro de la pantalla) y anclas nativas (el scroll suave y su versión reducida ya los da el CSS global). El área de toque es solo el punto: el nombre flota sin tapar la franja.
- **Velo** liso (sin gradiente) detrás del texto del panel abierto, con contraste AA también sobre texturas claras.
- Migración `20260928_010841_lineas_de_placas` (une el cambio de `linea` y los nuevos valores por defecto; se generó en dos pasos para evitar la pregunta interactiva de drizzle).
Alternativas descartadas: copiar las fotos a `public/` y leer un JSON (dos fuentes de verdad, sin optimización de imágenes, contra la regla 3 de CLAUDE.md); una ficha nueva (duplicaba lupa, URL y foco); mantener la grilla con filtros como segunda vista (opción B, descartada por la usuaria).
Consecuencias: sin búsqueda ni filtros por familia, tono, línea o RH. Las fotos de ~400 × 200 px se ven blandas en el panel abierto (≈ 600 × 620): se resuelve reemplazándolas por las de 1200 px con el mismo nombre (`pnpm seed`). Los paneles de la primera línea cargan con prioridad y el resto en diferido.

### D-049 — Muestrario animado de placas en el home
Estado: Vigente (plan aprobado por la usuaria) · Fecha: 2026-09-28 · Paso: 5.2d · Ajusta: docs/06 §4.6
Contexto: la usuaria pidió reemplazar "Placas para elegir con nosotros." del home por un resumen del catálogo como "muestrario de taller" animado, con el orden de las filas dado en `muestrario.json`.
Decisión:
- **Bloque nuevo `muestrario`**, no una variante de `materialesAdelanto`: el viejo queda para las tipologías (4 placas sugeridas no alcanzan para un loop). El seed lo pone en el home (si la sección seguía con el titular del seed), Constructoras y Arquitectos (páginas de ejemplo, con sus textos). Migración `20260928_025534_muestrario_animado`.
- **Datos del CMS, no del JSON en tiempo de ejecución** (regla 3, D-048): `faplac-web/muestrario.json` carga por seed los campos **Fila 1 / Fila 2** (relaciones ordenadas, editables). Una placa inexistente, no disponible o sin foto se saltea. Los números salen de las placas publicadas (hoy 57 · 10 · 12; titular "Más de 50") y se escriben en el CMS como plantillas `{total}`, `{decena}`, `{lineas}`, `{rh}`.
- **Movimiento sin librería**: un solo `requestAnimationFrame` para las dos filas; la velocidad se acerca al objetivo (20 px/s) con una interpolación exponencial (τ = 150 ms, ≈ 95 % a los 450 ms) que no depende de la tasa de refresco; solo `transform`. Tres copias de la lista (más si una no cubre la fila, tope 8); la del medio es la real (enfocable, anunciada) y las otras llevan `aria-hidden` y `tabindex=-1`. Mouse: quieto hasta entrar en la sección; hover o foco en una ficha frena su fila. Touch: se mueve solo a la vista, arrastre con `touch-action: pan-y`, retoma a los 2 s. Se apaga fuera de pantalla, con la pestaña oculta y cuando todo está quieto. Movimiento reducido o sin JS: carril con scroll manual y una sola copia.
- **`?placa=` acepta también el `id` de Faplac** (`imperial_bordeaux` → `imperial-bordeaux`); los links del sitio siguen usando el slug.
- **La sombra de las fichas es exclusiva de esta sección** (`--muestra-sombra` en tokens.css), pedida por la usuaria para que parezcan muestras físicas. No es una regla general: el resto del sitio sigue docs/02.
Alternativas descartadas: leer `muestrario.json` desde el componente (dos fuentes de verdad, sin optimización de imágenes); animación CSS con `@keyframes` (no permite la rampa de velocidad ni el arrastre); reemplazar también la sección de las tipologías.
Consecuencias: la fila con `overflow: clip` no es contenedor de scroll y necesita `min-width: 0` en la grilla (sin eso, cada copia ensanchaba la fila y pedía otra: un bucle que congelaba la página). Unas 168 fichas en el DOM (56 × 3), con imágenes diferidas.

### D-050 — Servicio de taller: landing para carpinteros y profesionales, con formulario propio
Estado: Vigente (plan aprobado por la usuaria) · Fecha: 2026-10-01 · Paso: 5.7 · Ajusta: D-020, D-021 (submenú), D-022 (tercer formulario), D-044 (plantilla compartida)
Contexto: la usuaria pidió abrir el taller (CNC y perforadora múltiple, confirmadas) a quienes tienen su despiece y no tienen maquinaria, con el mensaje "Nuestro taller, a disposición de tu proyecto". Tiene que reforzar la fabricación propia sin que TRES D parezca una maderera ni un corralón. La modalidad para particulares (mueble sin instalación) quedó afuera a pedido de la usuaria: un particular sigue yendo a `/presupuesto`.
Decisión:
- **Página del CMS `servicio-de-taller`** con la plantilla `LandingServicio` (schema `Service` solo con contenido real; `noindex` mientras sea de ejemplo). H1 "Corte de placas a medida, pegado de canto y perforado". Orden: encabezado con "Enviá tu despiece" (`#pedir`) y WhatsApp → qué hacemos (bloque Fabricación propia con 4 capacidades: corte, pegado de canto, mecanizado CNC, perforado múltiple) → cómo funciona (Proceso, 4 pasos) → qué necesitamos de vos (bloque nuevo **Despiece**: la lista de lo que hay que mandar y un despiece de ejemplo en una tabla) → el muestrario con link a `/materiales` → formulario.
- **Vocabulario**: "pegado de canto" (y "pegadora de cantos" para la máquina) en todo el texto visible. "Canteado" queda solo en la descripción para Google, porque es como se busca (usuaria, 2026-10-01).
- **Tercer formulario** (bloque `formularioTaller`, ancla `#pedir`), contra D-022: el general pregunta por tipologías y promete medición, y nada de eso aplica a un despiece. Consultas suma el tipo `taller` y el grupo "Pedido de taller": placas del catálogo (una o varias), cantidad estimada de placas, pegado de canto, perforado, mecanizado CNC, retiro o envío y plazo. El despiece va como adjunto; los adjuntos de todos los formularios aceptan además DXF, Excel y CSV. El texto de "qué sigue" es del bloque (el general habla de la medición sin costo).
- **Material del catálogo y sin pedido mínimo**: confirmados por la usuaria (2026-10-01). El selector sale de las placas publicadas. "Pedir corte en este material", en la ficha de cada placa, abre el formulario con esa placa elegida (`/servicio-de-taller?placa=<slug>#pedir`).
- **Accesos**: 5.º ítem de Servicios del home ("Carpinteros y profesionales"), una línea "¿Sos carpintero? Usá nuestro taller" en el bloque Fabricación propia (campo nuevo opcional, como el acceso B2B del hero), el submenú de "Muebles a medida" (también en el menú mobile), la columna Empresa del footer y la ficha de cada placa. El header no suma ítems (D-021). En esta página, "Pedí tu presupuesto" del header lleva a `#pedir`, como en `/constructoras` lleva a `#cotizar`.
- **Botones en el encabezado de las páginas**: campos opcionales (un botón y WhatsApp) en Páginas. En las landings, WhatsApp usa el mensaje propio de la página (Contacto → "Servicio de taller").
- **Imágenes**: los placeholders técnicos del taller, marcados "Imagen de ejemplo", hasta tener fotos (PH-015). Nada generado que simule la maquinaria (D-019).
Alternativas descartadas: un modo taller dentro de `/presupuesto` (mezcla dos recorridos en un formulario pensado para completarse en un minuto); dos modalidades en la página (la usuaria sacó la de particulares); un 7.º ítem en el header (no entra a 1024 px, D-021); la ruta genérica `/[slug]` (sin schema `Service`).
Consecuencias: precios, plazos, espesores de canto, formatos de archivo y retiro o envío quedan como PH-047 a PH-051, y el texto de la página no los afirma hasta tenerlos. Si TRES D trabaja con un formato de despiece en particular, se ajusta la lista de adjuntos. La política de privacidad nombra el formulario nuevo.

### D-013 — Hosting
Estado: Propuesta (abierta: la usuaria decide más adelante, ver nota) · Paso: 4.7
Decisión: **Vercel** (compatibilidad nativa con Next.js y Payload) con base Postgres gestionada. Alternativa: VPS con Node 20+ y PM2 si se busca costo fijo.
Nota 2026-09-23 (Paso 0.1): el plan gratuito de Vercel (Hobby) es solo para uso personal no comercial; el sitio de TRES D es comercial, así que requiere **Vercel Pro** (costo mensual por miembro). Pendiente que la usuaria confirme si acepta ese costo fijo o si se evalúa VPS / otro PaaS. No bloquea nada hasta el Paso 4.7.
