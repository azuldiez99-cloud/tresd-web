# 04 — Convenciones de frontend

> Leer para: escribir componentes, estilos, rutas, formularios y cualquier código del sitio público.

---

## 1. Principios

1. **Server Components por defecto.** `"use client"` solo en hojas interactivas (menú mobile, filtros, dialog, animaciones que lo requieran). Nunca en un layout o página completa.
2. **Los componentes no conocen el CMS.** Reciben props tipadas y ya resueltas. Las consultas viven en `src/lib/queries/` y se llaman desde `page.tsx` o `sections/*/index.tsx`.
3. **Cero contenido hardcodeado.** Textos, imágenes, links, CTAs y datos de contacto llegan por props desde Payload. Excepción: textos de accesibilidad genéricos del sistema ("Cerrar", "Abrir menú") que viven en `src/lib/ui-strings.ts`.
4. **Cero valores visuales sueltos.** Colores, tipografías, espaciados y radios salen de tokens (`docs/02`). Nada de `#hex`, `px` arbitrarios o `text-[37px]` salvo justificación en comentario.
5. **HTML semántico primero**, ARIA solo cuando el HTML no alcanza.

---

## 2. TypeScript

- `strict: true`, `noUncheckedIndexedAccess: true`. Prohibido `any` (usar `unknown` y estrechar). `// @ts-expect-error` solo con comentario del motivo.
- Tipos del CMS desde `src/payload-types.ts` (generado). Para props de componentes, definir tipos propios mínimos (no pasar el documento entero de Payload si el componente usa 3 campos).
- `type` para props y uniones; `interface` solo si se extiende.
- Validación de entrada externa (formularios, query params, env) con `zod`.

---

## 3. Nombres y archivos

| Qué | Convención | Ejemplo |
|---|---|---|
| Componentes | PascalCase, archivo = nombre | `HeroSection.tsx` |
| Componentes cliente separados | sufijo `.client.tsx` | `MaterialFilters.client.tsx` |
| Hooks | `useAlgo` camelCase | `useHeaderCompact.ts` |
| Utilidades | camelCase | `buildWhatsAppUrl.ts` |
| Consultas | `getAlgo` | `getProyectoBySlug.ts` |
| Colecciones Payload | PascalCase plural, slug kebab-case | `Proyectos.ts` → `proyectos` |
| Rutas | español, kebab-case, sin tildes | `/politica-de-privacidad` |
| Identificadores de código | **inglés o español, pero consistente por dominio**: dominio de negocio en español (`proyectos`, `materiales`, `esPlaceholder`), infraestructura en inglés (`buildMetadata`, `cn`) | |

Imports con alias `@/` (→ `src/`). Orden: externos → `@/` → relativos → estilos.

---

## 4. Estilos (Tailwind v4)

- Tokens definidos en `src/styles/tokens.css` con `@theme` (colores semánticos, familias, escala tipográfica, espaciado, radios, breakpoints, easing/duraciones de `docs/07`).
- Clases de Tailwind **usando los tokens** (`bg-bg`, `text-fg-heading`, `font-display`, `py-section`). No usar la paleta por defecto de Tailwind (`bg-stone-200`): desactivarla o no usarla.
- Estilos tipográficos como utilidades compuestas en `globals.css` (`@utility text-h1 { … }`) para no repetir combinaciones.
- `cn()` para combinar clases condicionales. Variantes de componentes con un objeto de variantes simple; no hace falta una librería extra.
- Mobile-first: estilos base = mobile; `md:`, `lg:` agregan. Nunca diseñar en desktop y "achicar".
- Temas por sección: una sección oscura aplica `data-theme="dark"` (o `deep`) en su raíz y los tokens semánticos se reasignan dentro (`--fg` → `--on-dark`, etc.). Los componentes no preguntan de qué color es el fondo.
- `prettier-plugin-tailwindcss` ordena las clases; si una lista pasa de ~12 clases, extraer variante o subcomponente.

---

## 5. Componentes

### 5.1 Estructura de una sección
```
components/sections/Proceso/
├─ index.tsx              Server: recibe el bloque del CMS, mapea a props, renderiza
├─ ProcesoSteps.client.tsx   solo si hay interacción/animación de scroll
└─ types.ts               props de la sección
```
- Cada sección recibe `id` (ancla) y `theme` desde el CMS.
- Cada sección se diseña **tres veces** (mobile, tablet, desktop) cuando la composición cambia; no es solo reflow.
- Una sección = un `<section aria-labelledby>` con su H2.

### 5.2 Primitivos (`components/ui`)
`Container`, `Section`, `Heading` (prop `as` + `size` separados), `Text`, `Eyebrow`, `Index` (numeración mono), `Button` (renderiza `<a>` o `<button>` según `href`), `TextLink`, `Media` (imagen o video con `next/image`/`<video>`, `sizes` obligatorio), `RichText` (renderer de Lexical con mapeo a primitivos), `Dialog`, `Sheet`, `VisuallyHidden`, `PlaceholderBadge`.

### 5.3 Reglas
- Props explícitas y pocas. Si un componente recibe más de ~8 props, dividirlo.
- Sin `useEffect` para derivar estado o para datos. Datos en el servidor.
- `key` estable (id del CMS), nunca índice en listas que se filtran.
- Nada de `dangerouslySetInnerHTML` salvo JSON-LD (`components/seo/JsonLd`).
- Links internos con `next/link`; externos con `rel="noopener noreferrer"` y, si abren en otra pestaña, aviso accesible.

---

## 6. Imágenes y video

- Siempre `next/image` (o `Media`). **`sizes` obligatorio** y realista por breakpoint. `priority`/`fetchPriority="high"` solo para la imagen LCP (hero).
- Alt text desde el CMS (campo obligatorio en `Media`). Imágenes decorativas: `alt=""`.
- Relación de aspecto fija por contenedor para evitar CLS.
- `placeholder="blur"` con `blurDataURL` generado en el upload.
- Video: `muted playsInline loop` solo si es ambiental y corto; poster obligatorio; no autoplay con `prefers-reduced-motion` ni con `saveData`. Videos largos embebidos desde el proveedor (D-004), con carga diferida (fachada con poster + botón play).
- Detalle completo en `docs/11`.

---

## 7. Formularios

- Server Actions con `useActionState`; **funcionan sin JS** (mejora progresiva).
- Validación con el mismo esquema `zod` en cliente (feedback inmediato) y servidor (fuente de verdad).
- Label visible siempre; error asociado con `aria-describedby`; foco al primer error al enviar.
- Tipos de input correctos (`tel`, `email`), `autocomplete` apropiado, teclado numérico para teléfono.
- Anti-spam: Turnstile + honeypot. Rate limit en el action.
- Estados: inicial · enviando (botón deshabilitado con texto "Enviando…") · éxito (mensaje claro + siguiente paso + WhatsApp) · error (qué pasó y cómo seguir).
- Detalle de campos en `docs/09` §4.

---

## 8. Rutas y navegación

- Rutas en español, kebab-case (ver `docs/06` §1). Slugs generados desde el título en Payload y editables.
- Cada página exporta `generateMetadata` usando `buildMetadata()` (`docs/08`).
- Breadcrumbs en páginas de segundo nivel o más.
- `not-found.tsx` con salida útil (links a servicios, proyectos, contacto).
- Anclas del home (`/#proceso`) con `scroll-margin-top` igual al alto del header.

---

## 9. Estado del cliente

- Mínimo. Filtros y búsqueda del catálogo en la **URL** (API de historial nativa, que Next sincroniza con `useSearchParams`; D-035), para que se puedan compartir y el botón atrás funcione.
- Nada de store global (Zustand/Redux) en la v1. Si aparece el carrito (Fase 5), se evalúa en DECISIONES.

---

## 10. Errores y bordes

- Toda consulta a Payload maneja "no encontrado" → `notFound()`.
- Secciones con contenido vacío en el CMS **no se renderizan** (no dejan huecos ni títulos solos).
- `error.tsx` con mensaje humano y link a contacto.
- Logs de servidor sin datos personales de las consultas.
