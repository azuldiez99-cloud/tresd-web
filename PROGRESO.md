# PROGRESO — Sitio TRES D

> Fuente de verdad del avance. Claude lo lee al comenzar y lo actualiza al terminar cada paso.
> Protocolo completo en `CLAUDE.md` §4.

**Leyenda:** `[ ]` pendiente · `[~]` en curso (ver nota) · `[x]` terminado · `[!]` bloqueado (motivo) · `[-]` descartado (motivo)

**Paso actual:** `2.8`
**Última actualización:** 2026-09-25

---

## Cómo leer cada paso

```
- [ ] X.Y  Nombre
  Docs: archivos a leer · Skills: sugeridas · Depende de: pasos
  Entrega: qué tiene que existir al terminar
  Acepta si: criterios verificables
```

Si un paso se divide, se agregan sub-pasos `X.Ya`, `X.Yb` debajo, con el mismo formato.

---

## FASE 0 — Estrategia (sin código de producción)

- [x] 0.1  Análisis de referencias
  Docs: 01 · Skills: competitors, competitor-profiling · Depende de: —
  Entrega: `docs/01` §4 completo con lo que funciona / no funciona de maderaslatini.com.ar y muar.com.ar, y los principios que TRES D adopta (y los que descarta).
  Acepta si: cada principio adoptado dice *en qué sección del sitio se aplica*; no hay recomendaciones de copiar layouts.

- [x] 0.2  Posicionamiento, mensajes y copy base
  Docs: 01, 09 · Skills: product-marketing, copywriting, tres-d-marketing · Depende de: 0.1
  Entrega: `docs/01` §2–3 validado; titular del hero elegido con justificación (D-nuevo); mensaje clave por audiencia; lista de CTAs con destino.
  Acepta si: el titular del hero se entiende en 5 s sin contexto; ningún mensaje usa datos no confirmados.

- [x] 0.3  Inventario de datos reales vs. placeholders
  Docs: 11 · Depende de: 0.2
  Entrega: `docs/PLACEHOLDERS.md` actualizado con todo dato que el sitio necesita, estado (confirmado / placeholder) y responsable.
  Acepta si: cada placeholder tiene ID (`PH-XXX`) y la usuaria puede ver de un vistazo qué falta pedirle a TRES D.

- [x] 0.4  Sitemap y arquitectura de información final
  Docs: 06, 08 · Skills: site-architecture · Depende de: 0.2
  Entrega: `docs/06` §1 confirmado (rutas, jerarquía, navegación, breadcrumbs); decisiones en `DECISIONES.md`.
  Acepta si: cada ruta tiene intención de búsqueda o de conversión asignada; no hay páginas duplicadas en intención.

---

## FASE 1 — Fundaciones

- [x] 1.1  Scaffold del proyecto
  Docs: 03, 12 · Depende de: 0.4
  Entrega: Next.js + Payload 3 + TypeScript strict + Tailwind v4 + ESLint/Prettier + Vitest + Playwright; scripts de `CLAUDE.md` §8 funcionando; `.env.example`; README técnico breve.
  Acepta si: `pnpm dev` levanta sitio y `/admin`; `pnpm lint && pnpm typecheck && pnpm build` pasan en limpio.

- [x] 1.2  Design tokens, tipografías y guía de estilos interna
  Docs: 02, 04 · Skills: emil-design-eng · Depende de: 1.1
  Entrega: tokens de `docs/02` en CSS (`@theme`), fuentes con `next/font`, estilos base, página `/dev/estilos` (noindex, solo en dev) con color, tipografía, espaciado, botones, links, estados de foco.
  Acepta si: cero HEX sueltos fuera de `tokens.css`; contraste de cada par texto/fondo usado ≥ AA (documentado).

- [x] 1.3  Modelo de contenido (CMS)
  Docs: 05 · Depende de: 1.1
  Entrega: colecciones y globals de `docs/05` §3–4, access control, hooks de revalidación, tipos generados.
  Acepta si: se puede crear/editar cada tipo de contenido desde `/admin`; campo `esPlaceholder` presente donde corresponde; `pnpm payload generate:types` sin errores.

- [x] 1.4  Seed de contenido placeholder
  Docs: 05, 11 · Depende de: 1.3
  Entrega: `pnpm seed` carga contenido de ejemplo coherente (servicios, 3–4 proyectos, ~24 placas de ejemplo, globals) + imágenes placeholder.
  Acepta si: todo registro de ejemplo tiene `esPlaceholder: true`; ningún nombre comercial de placa real inventado.

- [x] 1.5  Primitivos de UI
  Docs: 02, 04, 10 · Depende de: 1.2
  Entrega: `Container`, `Section`, `Heading`, `Text`, `Eyebrow`/`Index` (mono), `Button`, `TextLink`, `Media` (imagen/video responsive), `RichText`, `Dialog`, `Sheet`, `VisuallyHidden`, `PlaceholderBadge`.
  Acepta si: cada primitivo documentado en `/dev/estilos`; foco visible; tests unitarios mínimos de `Button` y `Media`.

- [x] 1.6  Layout global: header, navegación, footer
  Docs: 04, 06 §3 y §12, 09, 10 · Depende de: 1.3, 1.5
  Entrega: header (sticky, se compacta al scrollear), menú mobile a pantalla completa, footer completo, skip link, acceso a WhatsApp; todo alimentado por globals `Navegacion`, `Contacto`, `Footer`.
  Acepta si: navegable 100 % con teclado; menú mobile atrapa foco y cierra con Esc; cambiar un link en `/admin` se refleja sin redeploy.

- [x] 1.7  Infraestructura SEO
  Docs: 08 · Skills: schema · Depende de: 1.3
  Entrega: helper `buildMetadata()`, `sitemap.ts`, `robots.ts`, canonical, OG por defecto, componente `JsonLd`, schemas `Organization` + `LocalBusiness` (datos desde global `Contacto`).
  Acepta si: sitemap lista solo rutas publicadas; JSON-LD valida sin errores (Rich Results / validator.schema.org); placeholders excluidos del schema.

- [x] 1.8  Infraestructura de animación
  Docs: 07 · Skills: animate, emil-design-eng · Depende de: 1.5
  Entrega: tokens de motion, `Reveal`, `ParallaxMedia`, `useReducedMotion` centralizado, utilidades de scroll.
  Acepta si: con `prefers-reduced-motion: reduce` no hay movimiento de desplazamiento ni parallax; nada anima propiedades que no sean `transform`/`opacity`/`clip-path`.

---

## FASE 2 — Home (una sección por paso)

> Cada sección: bloque de CMS propio + componente + versión mobile/tablet/desktop pensada por separado. Docs comunes a todos: 02, 04, 06, 07, 10, 11.

- [x] 2.1  Hero · Skills: copywriting, cro · Depende de: 1.6, 1.8
  Acepta si: se entiende qué hace TRES D en 5 s; LCP < 2,5 s en 4G simulado; CTA primario visible sin scroll en mobile 360×640.
- [x] 2.2  Quiénes somos · Skills: copywriting
- [x] 2.3  Servicios por tipo de cliente · Skills: copywriting, cro
- [x] 2.4  Experiencia / proyectos · Skills: copywriting
- [x] 2.5  Qué fabricamos (tipologías)
- [x] 2.6  Materiales (adelanto del catálogo)
- [x] 2.7  Fabricación propia
- [ ] 2.8  Proceso de trabajo (animación de scroll) · Skills: animate, review-animations
- [ ] 2.9  Proyecto destacado (85 departamentos)
- [ ] 2.10 CTA de presupuesto + contacto · Skills: cro
- [ ] 2.11 Revisión de ritmo del home completo · Skills: review-animations, cro
  Acepta si: no hay dos secciones consecutivas con el mismo layout ni el mismo fondo; la secuencia de fondos coincide con `docs/06` §2; el home completo pasa el checklist de `docs/12` §5 (bloque "Diseño").

Criterios comunes a 2.2–2.10: cumple la ficha de la sección en `docs/06`; todo el contenido sale del CMS; funciona en 360, 768, 1024 y 1440 px; sin errores de axe.

---

## FASE 3 — Páginas internas

- [ ] 3.1  Hub `/muebles-a-medida` + template de tipología + 7 páginas
  Docs: 06 §1 y §5, 08, 09 · Skills: copywriting, seo-audit
  Acepta si: cada página tiene intención de búsqueda propia, H1 único, breadcrumbs, CTA contextual y schema `Service`.
- [ ] 3.2  Landing para constructoras y desarrolladoras
  Docs: 01, 06 §6, 09 · Skills: cro, copywriting, tres-d-marketing
  Acepta si: responde capacidad, plazos, proceso para obras y cómo pedir cotización de un proyecto de múltiples unidades; formulario B2B con campos propios.
  - [-] 3.2b `/arquitectos` — movido a la Fase 5 (paso 5.6) por D-020
- [ ] 3.3  Proyectos: listado, detalle y caso de estudio
  Docs: 06 §7, 11 §4
  Acepta si: filtro por tipo de proyecto; el caso de 85 departamentos se muestra con imágenes ilustrativas (aviso visible mientras `esPlaceholder`).
- [ ] 3.4  Catálogo de materiales
  Docs: 06 §8, 05, 07, 10
  Acepta si: búsqueda + filtros combinables, estado en la URL, vista ampliada accesible, carga fluida con 200+ placas, agregar una placa desde `/admin` no requiere tocar código.
- [ ] 3.5  Nosotros y Fabricación propia
  Docs: 06 §9–10 · Skills: copywriting
- [ ] 3.6  Presupuesto y contacto (formularios + envío)
  Docs: 05 §6, 09 · Skills: cro, signup
  Acepta si: envío guarda en CMS, notifica por email, protege contra spam, muestra confirmación clara y ofrece WhatsApp como alternativa; funciona sin JS (server action progresiva).
- [ ] 3.7  Legales, 404 y estados vacíos
  Docs: 06 §12, 08

---

## FASE 4 — Calidad y lanzamiento

- [ ] 4.1  SEO on-page completo · Docs: 08 · Skills: seo-audit, schema, ai-seo
- [ ] 4.2  Auditoría de accesibilidad · Docs: 10 · (axe en todas las rutas + teclado + lector de pantalla)
- [ ] 4.3  Auditoría de performance · Docs: 10 · (Lighthouse mobile ≥ 90 en Performance, ≥ 95 en A11y/SEO/Best Practices)
- [ ] 4.4  QA mobile y tablet en dispositivos reales o emulados · Docs: 10
- [ ] 4.5  Revisión de animaciones · Docs: 07 · Skills: review-animations
- [ ] 4.6  Validación final + autocrítica · Docs: 12 §5
  Acepta si: todas las preguntas del checklist final responden SÍ o tienen un paso de corrección creado.
- [ ] 4.7  Deploy de producción · Docs: 03 §7, 08 §7
  Entrega: dominio, HTTPS, variables de entorno, analytics con consentimiento, Search Console, sitemap enviado.
- [ ] 4.8  Guía de edición para TRES D · Docs: 05
  Entrega: `docs/GUIA-EDICION.md` en lenguaje no técnico (cómo cambiar textos, fotos, proyectos, placas, contacto, SEO).

---

## FASE 5 — Backlog post-lanzamiento

- [ ] 5.1  Reemplazar placeholders por datos y fotos reales (seguir `docs/PLACEHOLDERS.md`)
- [ ] 5.2  Cargar catálogo real de placas
- [ ] 5.3  Productos / tienda B2C (evaluar; ver D-008)
- [ ] 5.4  Contenido SEO de largo plazo (guías: "cómo elegir melamina", "placares a medida: medidas estándar", etc.)
- [ ] 5.5  Video del caso de estudio cuando haya material real
- [ ] 5.6  Landing `/arquitectos` (render, muestras, Faplac, Häfele/Grupo Euro como argumentos; D-020)

---

## Registro

| Fecha | Paso | Resumen | Archivos clave | Pendientes / notas |
|---|---|---|---|---|
| 2026-09-23 | 0.1 | Análisis de Latini (home, catálogo de placas, panel ranurado) y Muar (home, categoría, producto, Casa Muar B2B, contacto, FAQ). 19 principios R-01…R-19 con sección de destino + tablas de descartes + síntesis por sección. Revisión de decisiones: pasan a Vigente todas salvo D-012 (se valida en 0.2) y D-013 (Vercel Hobby no admite uso comercial). Corregido `/servicios/[tipología]` → `/muebles-a-medida/[tipología]` en docs/01 §2. | `docs/01` §4, `docs/DECISIONES.md` | D-013 queda abierta: la usuaria decide el hosting más adelante. Inputs para 0.2 al final de docs/01 §4.4 (Casa Muar como competidor B2B directo; segmento renta temporaria a consultar). Datos a sumar en 0.3: m² de taller, equipo de instalación, optimizador de corte, cómputo por tipología. |
| 2026-09-23 | 0.2 | Hechos de la empresa completados desde el contexto de marketing de TRES D. Audiencias con miedos y criterios B2B. Posicionamiento, titular del hero (D-016, reemplaza D-012), mensaje clave por audiencia, argumentos de valor y matriz "qué se puede afirmar hoy". Lista completa de CTAs con destino en docs/09 §2 (D-017 acceso B2B en hero, D-018 CTAs en voseo). Consistencia en docs/06 (hero, header, caso, footer, CNC). Corregida la §4.3 duplicada en docs/01. | `docs/01` §1–3, `docs/09` §2, `docs/06` §3–4 y §12, `docs/DECISIONES.md` | **Para 0.3:** PH nuevos: plazo de respuesta, instalación con equipo propio, renders, muestras a estudios, m² de taller, optimizador de corte, cómputo por tipología. PH-013 tiene que pedir el número exacto de departamentos y el alcance (cocinas y dormitorios; ¿living?). **A validar con TRES D:** los apoyos marcados en docs/01 §3.3 y si atienden renta temporaria. **Para 0.4/1.3:** docs/05 (`fabricacion.capacidades`) y docs/11 (tomas) todavía mencionan CNC como si estuviera operativa. |
| 2026-09-24 | 0.2 (ajuste) | La usuaria confirmó el caso: **85 departamentos** (no ~20) con cocinas, vanitorys, placares y parte del equipamiento de oficinas, y que la renta temporaria no se ofrece por ahora. Actualizados docs/01, 05, 06, 11, PLACEHOLDERS (PH-013 parcial), CLAUDE.md y PROGRESO. | idem | **Para 0.4:** los vanitorys/baños son parte del caso insignia pero no tienen tipología propia; evaluar si suman una. El contexto de marketing de la skill `tres-d-marketing` todavía dice "~20 departamentos, cocinas y dormitorios": conviene actualizarlo en su origen. |
| 2026-09-24 | 0.3 | Inventario completo en `docs/PLACEHOLDERS.md`: 44 IDs (21 existentes + 23 nuevos), con estado, prioridad P1/P2/P3 y quién lo aporta. Resumen de 20 preguntas para TRES D ordenadas por prioridad, tabla de datos confirmados con fuente y sección N/A. D-019: criterio de lanzamiento con placeholders. IDs nuevos enlazados en docs/01 §3.6 y docs/09 §4.1. | `docs/PLACEHOLDERS.md`, `docs/DECISIONES.md` | 7 P1 dependen de TRES D y 3 de la usuaria (dominio, hosting, cuentas). La política de privacidad (PH-042) conviene que la revise un profesional. |
| 2026-09-24 | 0.3 (respuestas) | Incorporada la primera ronda de respuestas de TRES D: teléfono, dirección (Plottier), zona, titular/CUIT, logos, Faplac, maquinaria **operativa** (seccionadora, CNC…), instalación con equipo propio, medición sin costo, render, pagos, garantía, muestras, herrajes, cómputo por tipología, Instagram. docs/01 actualizado (afirmaciones, apoyos, argumentos de valor) y docs/06 §4.7. Logos SVG commiteados; PDFs de Faplac ignorados en git. | `docs/PLACEHOLDERS.md`, `docs/01`, `.gitignore`, `images/` | Logos: son PNG dentro de SVG, pedir vector (PH-021). La skill `tres-d-marketing` quedó desactualizada en maquinaria, caso y zona. |
| 2026-09-24 | 0.4 | Sitemap final en docs/06 §1: árbol, mapa de URLs con intención/CTA/indexación/migas/schema, chequeo de duplicados, diagrama Mermaid, navegación, enlazado interno, redirecciones. Baños y vanitorys como tipología (`/muebles-a-medida/banos`); obras unificado en `/constructoras` (D-020); header con Constructoras y Contacto (D-021); un solo formulario general (D-022). Sin `/terminos` en la v1. Consistencia en docs/03, 05, 08, 09 y PLACEHOLDERS. | `docs/06` §1, §3, §4.5, §5, §6, §11, §12 · `docs/DECISIONES.md` · `docs/08` §2–3 | Sin datos de volumen de búsqueda: las familias de búsqueda son criterio, conviene validarlas con Search Console después del lanzamiento. Subtemas marcados ** en docs/06 §1.2 (vestidores, respaldos) a confirmar con TRES D antes del Paso 3.1. Confirmar con el contador si el CUIT debe figurar en el sitio. |
| 2026-09-24 | 1.1 | Entorno: Node 24.19, pnpm 11.27, base `tresd` con usuario propio en el PostgreSQL 16 existente. Scaffold Payload 3.90.2 + Next 16.3.3 + TS strict + Tailwind 4.3 + ESLint (flat nativo de Next) + Prettier + Vitest + Playwright/axe. Scripts de CLAUDE.md §8, `.env.example`, validación de env con zod, README técnico. `agentRules: false` (Next escribía en CLAUDE.md). Verificado: lint 0 problemas, typecheck OK, 6 tests unitarios, build OK (5,1 min), `/` y `/admin` 200, 5 e2e OK (admin + home con axe AA), seed y generate:types OK. | `package.json`, `src/payload.config.ts`, `src/lib/env.ts`, `src/app/(frontend)/`, `tests/`, `README.md`, `docs/03` §2 y §6, D-023 | **Temporales registrados:** `src/app/(frontend)/page.tsx` y la metadata del layout tienen texto fijo ("TRES D Amoblamientos", `noindex`) hasta los Pasos 1.7 y 2.1. El admin está en inglés hasta el Paso 1.3. **Rendimiento:** PC con 3,8 GB de RAM; primera compilación de `/admin` ~3 min. |
| 2026-09-25 | 1.2 | `tokens.css` (única fuente de HEX): paleta, 5 temas por `data-theme`, espaciado, grilla, forma, movimiento base; escalas por defecto de Tailwind desactivadas. Fraunces (opsz, itálica aparte sin precarga), Inter Tight y Plex Mono con next/font. Estilos tipográficos como utilidades (`text-h1`…`text-medida`), base y controles (`.btn`, `.link`, `.input`). Verificador de contraste que lee tokens.css + test (75 combinaciones, todas AA). Guía `/dev/estilos` (404 en producción). Verificado: 0 HEX fuera de tokens.css, axe 0 violaciones en la guía, sin scroll horizontal a 360 px, 14 tests unitarios, 5 e2e, build OK. | `src/styles/tokens.css`, `src/styles/globals.css`, `src/styles/fonts.ts`, `src/lib/design/contrast.ts`, `src/app/(frontend)/dev/estilos/page.tsx`, `tests/unit/contrast.test.ts`, `docs/02` §2.3 y §2.5, D-024 | Revisión visual hecha solo en 360 y 1440 px (768 y 1024 quedan para cuando haya secciones reales). |
| 2026-09-25 | 1.3 | Modelo completo en Payload: 12 colecciones (páginas, tipologías, proyectos, testimonios, placas, familias, acabados, consultas, adjuntos privados, media, productos oculta, usuarios con roles) + redirecciones; 5 globals (home, contacto, navegación, footer, ajustes); 17 bloques de sección con fondo/ancla/ocultar; campos reutilizables (slug, link, cta, datoContacto, esPlaceholder); access control por rol y por publicación; revalidación por colección/global; redirección 301 automática al cambiar slugs; blur de imágenes; admin en español; plugins SEO y redirects; live preview configurado. Verificado: 7 chequeos con la API local (slug, 301, accesos), 19 e2e (alta de cada colección y edición de cada global), 14 unitarios, build OK. | `src/payload.config.ts`, `src/collections/`, `src/globals/`, `src/blocks/`, `src/fields/index.ts`, `src/access/index.ts`, `src/hooks/`, `docs/05`, D-025 | Tu usuario pasó a `admin` (el campo `rol` nuevo lo había dejado como editor). Live preview configurado pero el frontend todavía no escucha los cambios (se conecta cuando existan las páginas, Fase 2). Emails de consultas: Paso 3.6. |
| 2026-09-25 | 1.4 | `pnpm seed` idempotente por clave estable (D-026): 17 placeholders técnicos + 24 texturas generados con sharp desde la paleta de tokens.css; 4 familias, 5 acabados, 24 placas genéricas; 7 tipologías con FAQ de respuestas confirmadas; 4 proyectos (caso real de 85 departamentos + 3 ejemplos rotulados); 3 páginas; globals Home (11 secciones), Contacto (confirmados marcados), Navegación (D-021), Footer, Ajustes. `pnpm seed globales` y `pnpm seed limpiar`. Verificado: segunda corrida sin duplicados, todo lo sembrado con `esPlaceholder`, 0 placas con marca comercial, limpiar → 0 y re-siembra completa. | `src/seed/index.ts`, `src/seed/datos.ts`, `src/seed/imagenes.ts`, `src/seed/helpers.ts`, `docs/05` §8, D-026 | Se borró un archivo sobrante de la verificación del 1.3 (Logo_claro.svg). La frase de zona "Neuquén y Río Negro" sigue pendiente de validar (PH-005). |
| 2026-09-25 | 1.5 | 13 primitivos en `src/components/ui` (Container, Section, Heading, Text, Eyebrow/Index, Button, TextLink, Media + video ambiental, RichText de Lexical, Dialog y Sheet sobre `<dialog>` nativo, VisuallyHidden, PlaceholderBadge) + `LinkBase` (next/link o `<a>` según destino). Adaptador `mediaDesdeCMS`, `rutaPublica` compartida con payload.config, textos de sistema en `ui-strings.ts`, token `--accent-text`, espaciados de sección respiro/galería. Corregidos dos errores latentes: `cn()` descartaba los estilos tipográficos y las URLs absolutas de Payload rompían next/image (D-027). Guía `/dev/estilos` con todos los primitivos. Verificado: lint, typecheck, formato, 35 unitarios (8 de Button, 12 de Media), 4 e2e nuevos (axe WCAG 2.2 AA, foco y Esc del dialog, cierre del sheet, sin scroll horizontal a 360 px), build OK; revisión visual en 360 y 1440 px. | `src/components/ui/`, `src/lib/media.ts`, `src/lib/rutas.ts`, `src/lib/ui-strings.ts`, `src/lib/cn.ts`, `src/styles/globals.css`, `src/app/(frontend)/dev/estilos/Primitivos.tsx`, `tests/unit/Button.test.tsx`, `tests/unit/Media.test.tsx`, `tests/e2e/primitivos.e2e.spec.ts`, D-027 | El video ambiental se probó en unitarios pero no con un archivo real (no hay videos en la biblioteca). La salida animada de los paneles no funciona en Safari < 17.4 ni en Firefox (cierran sin animación). |
| 2026-09-25 | 1.6 | Header fijo (compacto 88 → 64 px con transform, se oculta al bajar desde tablet, transparente sobre hero con `data-header-sobre-imagen`), submenú "Muebles a medida" con imagen por tipología, menú mobile a pantalla completa (Sheet carbón), footer carbón (frase + CTA + WhatsApp, columnas del CMS, contacto en `address`, legales), skip link, WhatsApp flotante en mobile/tablet que se esconde sobre el footer. Todo desde Navegación, Contacto, Footer y Ajustes; CTA de presupuesto con `?origen=` y `#cotizar` en /constructoras. Logo en Ajustes → Logo, extraído de los SVG del manual por el seed (D-028). Datos sin confirmar solo con avisos activos y marcados. Globals cacheados con tags. Verificado: lint, typecheck, formato, 46 unitarios, 10 e2e nuevos (skip link, submenú y menú con teclado, axe en 360/1440 con menús abiertos, 360 sin scroll horizontal, WhatsApp flotante, revalidación) + los 6 anteriores; revalidación probada contra `pnpm build && pnpm start`; build OK; revisión visual en 360, 768 y 1440 px. | `src/components/layout/`, `src/lib/queries/globales.ts`, `src/lib/links.ts`, `src/lib/contacto.ts`, `src/lib/navegacion.ts`, `src/lib/whatsapp.ts`, `src/seed/logos.ts`, `src/app/(frontend)/layout.tsx`, `tests/unit/layout.test.ts`, `tests/e2e/layout.e2e.spec.ts`, D-028 | **Antes de lanzar (4.6):** apagar los avisos de ejemplo en Ajustes y confirmar WhatsApp/email (PH-002/003) o el sitio sale sin esos canales. Confirmar si el teléfono es celular (el `tel:` usa +54 sin 9). La frase del footer y el titular del CTA final del home son iguales en el seed: conviene diferenciarlas en la Fase 2. El e2e del admin no se volvió a correr. |
| 2026-09-25 | 1.7 | `buildMetadata()` (título con plantilla de Ajustes, descripción, canonical absoluto, OG/Twitter, `noindex` por página o por entorno); variable `INDEXAR_SITIO` (por defecto false); `robots.ts`; `sitemap.ts` con registro de rutas existentes y exclusión de borradores, ejemplos y `meta.noIndexar` (campo nuevo del plugin SEO); imagen para compartir generada en `/og?titulo=` (crema, logo, Fraunces, línea de cota); `JsonLd` + schemas Organization (layout), WebSite y HomeAndConstructionBusiness (home), BreadcrumbList listo; metadata siempre en el `<head>` (`htmlLimitedBots`). Seed: título SEO del home y privacidad fuera de buscadores. Verificado: validator.schema.org 0 errores / 0 advertencias, 61 unitarios, 5 e2e nuevos de SEO + los 12 de layout y frontend (17 en total), build OK. | `src/lib/seo/`, `src/components/seo/JsonLd.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/(frontend)/og/route.tsx`, `src/app/(frontend)/layout.tsx`, `src/app/(frontend)/page.tsx`, `next.config.ts`, `tests/unit/seo.test.ts`, `tests/e2e/seo.e2e.spec.ts`, D-029 | **Fase 3:** cada página nueva exporta `generateMetadata` con `buildMetadata()` y suma su ruta a `RUTAS_ESTATICAS` / `COLECCIONES_EN_SITEMAP`. **Paso 4.7:** `INDEXAR_SITIO=true` y dominio real (PH-010). **Pendiente:** favicon, apple-touch-icon y manifest esperan un isotipo (PH-021). Rich Results Test necesita URL pública (Paso 4.1). |
| 2026-09-25 | 1.8 | Tokens de movimiento completos en `tokens.css` (duraciones, curvas, desplazamiento 16 px, escalonado 80 ms, escalas 1.06/1.03, recorrido de parallax 0.08) con espejo en `lib/motion/tokens.ts`. `Reveal` (subir, fundido, recorte, asentar, escalonado) con un IntersectionObserver compartido: el HTML es visible sin JS y lo que está a la vista al cargar no se oculta. `ParallaxMedia` con `animation-timeline: view()` y respaldo en JS, solo desde 1024 px y sin movimiento reducido. Clase `.media-hover`, scroll suave de anclas (no con movimiento reducido). Preferencias centralizadas (`CONSULTA`, `useReducedMotion`, `useMediaQuery`) y un único listener de scroll (`alScrollear`, también en el header); `desplazarCarril` para los carriles de la Fase 2. Sin dependencias nuevas: Motion queda para cuando una sección lo necesite (D-030). Sección "Movimiento" en `/dev/estilos`. Verificado: 76 unitarios (15 nuevos, incluida una auditoría de que ninguna transición ni keyframe toca propiedades de layout), 7 e2e nuevos (reveal, parallax con CSS y con respaldo en JS, movimiento reducido, mobile) + 16 anteriores de primitivos, layout y frontend, build OK, revisión visual en 360 y 1440 px. | `src/lib/motion/`, `src/components/motion/`, `src/styles/tokens.css`, `src/styles/globals.css`, `src/components/ui/Media.tsx` (`llenar`), `src/components/layout/useHeaderScroll.ts`, `src/app/(frontend)/dev/estilos/Movimiento.tsx`, `tests/unit/motion.test.tsx`, `tests/e2e/motion.e2e.spec.ts`, `docs/07` §7, D-030 | Lo que está en pantalla al cargar no hace reveal: la apertura del hero se diseña en 2.1. Las secciones con parallax no pueden tener un ancestro con `overflow: hidden` (usar `clip`). No se probó con CPU 4× ni en Safari/Firefox reales (el respaldo en JS se probó simulando un navegador sin soporte). |
| 2026-09-25 | 2.1 | Hero del home desde el bloque `hero` del CMS (D-031). Mobile: foto arriba que ocupa el alto que deja el texto, titular + bajada + CTA sobre crema; el CTA entra sin scroll en 360×640. Tablet/desktop: foto a pantalla completa bajo el header transparente y el texto en una placa crema abajo a la izquierda (10/7 columnas), legible con cualquier foto. Titular en escala H2 (3 líneas en vez de 5). Movimiento: la foto se asienta 1.06 → 1 y el titular sube por máscaras; nada con movimiento reducido. Header transparente pasado a CSS con `:has()` (sin parpadeo al hidratar, solo desde tablet) + campo `tonoHeader` (claro con sombra suave / oscuro). `RenderBlocks` (blockType → sección) y home armado con el global. Carga: foto con `preload` + `fetchPriority="high"` (Next 16 ya no lo hacía con `priority`), logos del pie y de fondo oscuro diferidos. Seed: tono oscuro con la imagen de ejemplo. Verificado: LCP con 4G lento + CPU 4× contra el build de producción 1,7–1,8 s (mobile) y 1,9–2,1 s (desktop); 83 unitarios (7 nuevos), 6 e2e nuevos (CTA a la vista en 360×640, header transparente y al compactar, precarga, axe en 360 y 1440, movimiento reducido) + 17 de layout, frontend y SEO; build OK; revisión visual en 360, 390, 768, 1024 y 1440 px. | `src/components/sections/Hero/index.tsx`, `src/components/sections/RenderBlocks.tsx`, `src/components/sections/types.ts`, `src/app/(frontend)/page.tsx`, `src/components/layout/HeaderShell.client.tsx`, `src/components/layout/sobreImagen.ts`, `src/components/layout/Logo.tsx`, `src/components/ui/Media.tsx`, `src/blocks/Hero/config.ts`, `src/styles/globals.css`, `src/seed/index.ts`, `tests/unit/hero.test.tsx`, `tests/e2e/hero.e2e.spec.ts`, docs/05, docs/06 §3 y §4.1, D-031 | En desktop el LCP medido es el titular: Chrome no cuenta como LCP la imagen de ejemplo (muy poca información). Con la foto real va a ser la foto: medir de nuevo cuando llegue (≤ 200 KB en mobile, docs/10) y elegir el tono del menú. En 360×640 la foto queda en 160 px. La frase de zona de la bajada sigue en PH-005. |
| 2026-09-25 | 2.2 | Sección Quiénes somos desde el bloque `quienesSomos`. `P-SPLIT` desfasado: desde 1024 px, texto en 5 columnas (eyebrow en cobre, H2, texto, 3–4 puntos numerados en mono con H3, sin íconos, link "Conocé TRES D") y fotos en 7: la principal 4:5 a la derecha y el detalle 1:1 superpuesto abajo a la izquierda, separado por un marco del color de la sección (sin sombras); tercera foto opcional arriba a la izquierda. Mobile y tablet: texto y, debajo, principal y detalle en fila alineadas abajo (la tercera, desde tablet). Movimiento: texto con reveal, principal con reveal de recorte (el gesto de la sección), detalle con fundido. Todo del seed, confirmado en docs/01 y PLACEHOLDERS (maquinaria, medición sin costo, render, instalación propia). Verificado: 88 unitarios (5 nuevos), 2 e2e nuevos (composición en 1440 y 360) + 8 de hero y frontend con axe sobre el home, build OK, revisión visual en 360, 768 y 1440 px. | `src/components/sections/QuienesSomos/index.tsx`, `src/components/sections/RenderBlocks.tsx`, `src/styles/globals.css`, `tests/unit/quienes-somos.test.tsx`, `tests/e2e/quienes-somos.e2e.spec.ts` | "Conocé TRES D" apunta a `/nosotros`, que se construye en la Fase 3: hasta entonces da 404. El seed carga 2 fotos (taller + detalle): la tercera (ambiente) queda para cuando haya fotos reales (PH-015). |
| 2026-09-25 | 2.3 | Sección Servicios por tipo de cliente desde el bloque `servicios` (fondo lino). `P-INDEX` a gran escala: número en mono, título en Fraunces (escala H2) como H3, frase y link con el texto del CTA (docs/09: Mirá qué fabricamos · Consultá tu proyecto · Cotizá tu obra · Equipá tu oficina); toda la fila es clickeable. Desde 1024 px, un visor fijo (sticky) a la derecha muestra la imagen del ítem con hover o foco de teclado, con crossfade de 240 ms; al salir de la lista queda el último. Mobile y tablet: cada fila con su miniatura, sin visor. Isla cliente mínima (`IndiceServicios.client.tsx`, solo el índice activo). Verificado: 92 unitarios (4 nuevos), 3 e2e nuevos (hover y foco cambian la imagen, la fila entera es link, miniaturas en 360) + 10 de hero, Quiénes somos y frontend con axe sobre el home, build OK, revisión visual en 360, 768 y 1440 px. | `src/components/sections/Servicios/index.tsx`, `src/components/sections/Servicios/IndiceServicios.client.tsx`, `src/components/sections/RenderBlocks.tsx`, `src/styles/globals.css`, `tests/unit/servicios.test.tsx`, `tests/e2e/servicios.e2e.spec.ts` | Con las imágenes de ejemplo (beige sobre lino) el visor y las miniaturas casi no se distinguen del fondo: revisar con fotos reales. `/constructoras`, `/muebles-a-medida` y `/presupuesto` todavía no existen (Fase 3): los links dan 404 hasta entonces. |
| 2026-09-25 | 2.4 | Sección Experiencia / proyectos desde el bloque `experiencia` (fondo carbón). Cabecera: H2 + texto y cifras solo si están cargadas (seed: 85 departamentos, confirmado) como `dl` en Fraunces. `P-STRIP`: tira horizontal con scroll nativo y scroll-snap, que arranca alineada al contenido y sangra a la derecha; en mobile cada proyecto al 78 % del ancho (asoma el siguiente); desde 1024 px todos del mismo alto y el de múltiples unidades en 3:2, más ancho. Botones anterior/siguiente (avanzan un proyecto con `desplazarCarril`, se deshabilitan en los extremos, se ocultan si no hay scroll); la tira es enfocable y se recorre con las flechas. Tarjeta entera como link al proyecto, datos en mono (tipo · unidades), alcance y el aviso "Imágenes ilustrativas…" siempre en los proyectos conceptuales (docs/11 §4), editable en Ajustes (campo nuevo). Tipos de proyecto en `lib/proyectos.ts` (fuente única para CMS y sitio). Verificado: 98 unitarios (6 nuevos), 4 e2e nuevos (botones y extremos, teclado sin mover la página, aviso, mobile) + 8 de hero y frontend con axe sobre el home, build OK, revisión visual en 360, 768 y 1440 px. | `src/components/sections/Experiencia/index.tsx`, `src/components/sections/Experiencia/CarrilProyectos.client.tsx`, `src/lib/proyectos.ts`, `src/globals/Ajustes.ts`, `src/collections/Proyectos.ts`, `src/lib/ui-strings.ts`, `src/app/(frontend)/page.tsx`, `src/styles/globals.css`, `src/seed/index.ts`, `tests/unit/experiencia.test.tsx`, `tests/e2e/experiencia.e2e.spec.ts` | Sin arrastre con el mouse en desktop (docs/07 pide scroll nativo + botones + teclado; la rueda horizontal y Shift + rueda funcionan). `/proyectos` y las páginas de cada proyecto se construyen en la Fase 3: los links dan 404 hasta entonces. Los 3 proyectos de ejemplo salen con "(ejemplo)" en el título: `pnpm seed limpiar` antes de lanzar. Reinicié el servidor de desarrollo: tenía 1,3 GB paginados y los e2e tardaban 4× más. |
| 2026-09-26 | 2.5 | Sección Qué fabricamos desde el bloque `queFabricamos`. Cabecera con H2 y "Mirá qué fabricamos". Variante `mosaico` (por defecto): mosaico editorial de las tipologías con tamaños distintos en un patrón que se repite (desde 1024 px filas 7/5, 4/4/4, 5/7; en mobile alterna imagen completa y par); cada pieza es un link con foto decorativa, el nombre y "Ver →", que aparece con hover o foco (siempre visible en pantallas táctiles), y la foto se acerca con `.media-hover`. Variante `tira` con el carril de 2.4. Cierra con la banda "Obras de múltiples unidades" (foto en 7 columnas + panel carbón con CTA a `/constructoras`), solo si tiene título. El carril de Experiencia pasó a `components/ui/Carril.client.tsx` para reusarlo. **Corrección en Reveal:** con scroll rápido o un salto a un ancla, los elementos que quedaban por encima de la pantalla sin haber intersectado seguían ocultos al volver a subir; ahora se dan por vistos (un chequeo sobre el listener de scroll compartido, que se apaga cuando no queda nada pendiente), y al imprimir se ve todo. Verificado: 104 unitarios (5 nuevos + 1 de Reveal), 3 e2e nuevos (mosaico y hover en 1440, 7 tipologías y banda de obras, pares y "Ver →" en pantalla táctil a 360 sin scroll horizontal) + 9 de frontend con axe y movimiento, build OK, revisión visual en 360, 768 y 1440 px. | `src/components/sections/QueFabricamos/index.tsx`, `src/components/ui/Carril.client.tsx`, `src/components/sections/Experiencia/index.tsx`, `src/components/sections/RenderBlocks.tsx`, `src/lib/motion/observador.ts`, `src/lib/ui-strings.ts`, `src/styles/globals.css`, `tests/unit/que-fabricamos.test.tsx`, `tests/unit/motion.test.tsx`, `tests/e2e/que-fabricamos.e2e.spec.ts` | Con los avisos activos, la etiqueta "Ejemplo" queda dentro del link y forma parte de su nombre accesible ("Ejemplo Cocinas"): desaparece al apagar los avisos (4.6). `/muebles-a-medida/*` y `/constructoras` se construyen en la Fase 3: los links dan 404 hasta entonces. |
| 2026-09-26 | 2.6 | Sección Materiales (adelanto) desde el bloque `materialesAdelanto` (fondo lino). Placas destacadas y disponibles del catálogo (consulta cacheada con el tag `materiales`) o elegidas a mano, hasta 12. Muestrario tipo muestrario físico: textura cuadrada con borde fino, nombre y familia en mono; 3 columnas en mobile, 4 en tablet, 3 grandes desde 1024 px. Cada muestra lleva a su placa en el catálogo (`/materiales?placa=slug`, la vista ampliada del Paso 3.4; `rutaPublica` ya la conoce). Desde 1024 px, a la izquierda bajo el texto, la muestra ampliada con ficha `P-SHEET` (índice 01 / 10, nombre, carácter y datos en mono, solo los cargados; el formato se dibuja como cota), que cambia con hover o foco de teclado; las texturas grandes se montan recién cuando se piden y mientras cargan se ve el `colorReferencia`. Una sola marca "Ejemplo" sobre el muestrario. Tonos de placa en `lib/materiales.ts` (fuente única para CMS y sitio). `cacheado` pasó a `lib/queries/cache.ts` para compartirlo; la consulta se importa dinámicamente para que las secciones se sigan probando sin Payload. Verificado: 110 unitarios (6 nuevos), 2 e2e nuevos (hover y teclado cambian la ficha en 1440; 3 columnas, sin ficha y sin scroll horizontal en pantalla táctil a 360) + 5 de frontend con axe y Qué fabricamos, build OK, revisión visual en 360, 768, 1024 y 1440 px. | `src/components/sections/MaterialesAdelanto/index.tsx`, `src/components/sections/MaterialesAdelanto/Muestrario.client.tsx`, `src/lib/materiales.ts`, `src/lib/queries/cache.ts`, `src/lib/queries/materiales.ts`, `src/lib/rutas.ts`, `src/collections/Materiales.ts`, `src/lib/ui-strings.ts`, `src/styles/globals.css`, `tests/unit/materiales-adelanto.test.tsx`, `tests/e2e/materiales-adelanto.e2e.spec.ts` | Las placas del seed no tienen formato, espesores ni descripción: la ficha muestra solo familia, tono y acabado y la cota no aparece hasta que TRES D confirme los datos (PH-016). `/materiales` se construye en el 3.4: los links dan 404 hasta entonces. Con 10 placas la última fila queda con una sola muestra; con 9 o 12 cierra pareja. |
| 2026-09-26 | 2.7 | Sección Fabricación propia desde el bloque `fabricacion` (fondo nogal). `P-STICKY` desde 1024 px: titular (la frase de docs/06 §4.7), texto, "Conocé el taller" e índice de capacidades quedan fijos a la izquierda mientras a la derecha se suceden las fotos 3:2 con reveal de recorte, el nombre sobre una línea de cota en mono y la frase técnica numerada. El índice marca la capacidad que cruza el centro de la pantalla (isla `IndiceCapacidades`, un IntersectionObserver con franja central; es aria-hidden porque los nombres ya están junto a cada foto) y se omite en pantallas de menos de 800 px de alto para que la columna fija entre entera. Mobile y tablet: frase arriba, capacidades en tira horizontal 4:5 con el carril compartido y el link al final. Video del taller opcional (ambiental, antes de las capacidades). Capacidades sin imagen no se muestran. Todo del seed con maquinaria confirmada. Verificado: 115 unitarios (5 nuevos), 2 e2e nuevos (columna fija que no se mueve e índice que sigue el recorrido en 1440; tira, link al final y sin scroll horizontal en pantalla táctil a 360) + 2 de frontend con axe, build OK, revisión visual en 360, 768, 1366×768 y 1440 px. | `src/components/sections/Fabricacion/index.tsx`, `src/components/sections/Fabricacion/IndiceCapacidades.client.tsx`, `src/components/sections/RenderBlocks.tsx`, `src/styles/globals.css`, `tests/unit/fabricacion.test.tsx`, `tests/e2e/fabricacion.e2e.spec.ts` | Las imágenes de ejemplo del taller son dibujos del mismo color que el fondo nogal: casi no se ven. Con fotos reales (PH-015) revisar el contraste con el fondo y el recorte 4:5 de la tira. "Conocé el taller" apunta a `/fabricacion` (Fase 3): 404 hasta entonces. Sin video en el seed: el caso con video se probó solo en unitarios. |
