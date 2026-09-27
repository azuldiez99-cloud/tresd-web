# 10 — Accesibilidad, performance y mobile

> Leer **siempre antes de cerrar un paso**. Son mínimos, no aspiraciones.

---

## 1. Accesibilidad (WCAG 2.2 AA)

### 1.1 Estructura
- Landmarks: `header`, `nav` (con `aria-label` si hay más de uno), `main#contenido`, `footer`.
- **Skip link** "Saltar al contenido" como primer elemento enfocable.
- Un H1 por página, jerarquía sin saltos, cada `section` con `aria-labelledby` apuntando a su H2.
- Listas como `ul/ol`; datos de contacto en `address`; ficha técnica en `dl`.

### 1.2 Teclado y foco
- Todo operable con teclado, en orden lógico. Sin trampas de foco (salvo dialogs/menú, que atrapan y liberan al cerrar, devolviendo el foco al disparador).
- `:focus-visible` con el estilo de `docs/02` §6 en **todo** elemento interactivo. Nunca `outline: none` sin reemplazo.
- `Esc` cierra menú y dialogs. Flechas navegan el visor de imágenes y el catálogo ampliado.
- Tiras horizontales: enfocables, scrolleables con flechas, con botones anterior/siguiente accesibles.

### 1.3 Controles
- Botón = acción (`<button>`), link = navegación (`<a>`). Nada de `div` clickeable.
- Área táctil mínima **44×44 px** (objetivo 48).
- Botones de solo ícono con `aria-label` (p. ej. "Cerrar", "Escribir por WhatsApp").
- Menú: botón con `aria-expanded` y `aria-controls`.
- Filtros del catálogo: `fieldset` + `legend`; checkboxes/radios reales o `aria-pressed` en toggles; el contador de resultados anuncia cambios con `aria-live="polite"`.
- Acordeones (FAQ): `<details>/<summary>` o botón con `aria-expanded`.

### 1.4 Contenido
- Contraste según la tabla de `docs/02` §2.3 (texto ≥ 4.5:1; grande y UI ≥ 3:1). Texto sobre foto verificado en el peor punto.
- `alt` descriptivo (qué muestra y por qué importa: "Cocina en melamina color roble con isla y alacenas hasta el techo"); decorativas `alt=""`.
- Videos: sin audio o con subtítulos; controles visibles; nunca autoplay con sonido.
- No transmitir información solo con color (filtros activos también con marca/texto).
- Texto redimensionable al 200 % sin pérdida; layout usable a 320 px de ancho.
- `lang="es-AR"`; extranjerismos marcados si hace falta.

### 1.5 Movimiento
Ver `docs/07` §5 (`prefers-reduced-motion`).

### 1.6 Verificación
- `@axe-core/playwright` en todas las rutas en CI (0 violaciones serias/críticas).
- Recorrido manual con teclado en cada paso de UI.
- Prueba con lector de pantalla (VoiceOver o NVDA) en el Paso 4.2: header, menú, hero, catálogo, formulario.
- **Implementado (Paso 4.2, D-040):** `tests/e2e/a11y.e2e.spec.ts` corre axe (WCAG 2.2 AA) en todas las rutas en 1440 y 360 y en los estados abiertos, el skip link como primer Tab, zonas de toque de 44 px y reflow a 320. Links sueltos: clase `.area-tactil`; listas apiladas: `min-h-11`. El lector de pantalla real queda como prueba manual.

---

## 2. Mobile-first

- Diseñar y construir primero a **360 px**; luego 768 (tablet), 1024, 1440. Revisar también 390/430 (iPhone) y 820/1180 (iPad).
- **No es el desktop achicado:** cada sección define su composición mobile en `docs/06`. Si algo no funciona en mobile, se rediseña (cambiar orden, patrón, cantidad de imágenes), no se esconde información importante.
- Verificar en cada sección:
  - **Navegación:** menú a pantalla completa, CTA y WhatsApp accesibles con el pulgar.
  - **Imágenes:** recortes pensados para vertical (usar `focalPoint` del CMS), sin texto ilegible sobre foto.
  - **Botones:** ancho completo o casi en mobile cuando son primarios; 48 px de alto.
  - **Tipografía:** H1 no más de ~4 líneas; cuerpo ≥ 16 px; sin cortes feos (`text-wrap: balance`).
  - **Espaciado:** `--section-y` fluido; márgenes laterales de 20 px.
  - **Animaciones:** reducidas (ver `docs/07` §6).
  - **Velocidad:** probar en 4G simulado con CPU 4×.
  - **Legibilidad:** contraste bajo luz solar (no usar `texto-suave` para información clave).
- `100svh`/`100dvh` en vez de `100vh` para alturas de pantalla completa.
- Inputs con `font-size ≥ 16px` (evita zoom en iOS).

---

## 3. Performance

### 3.1 Objetivos (mobile, percentil 75)
| Métrica | Objetivo |
|---|---|
| LCP | < 2,5 s (ideal < 2,0 s) |
| INP | < 200 ms |
| CLS | < 0,1 (ideal 0) |
| Lighthouse mobile | Performance ≥ 90 · A11y ≥ 95 · Best Practices ≥ 95 · SEO 100 |

### 3.2 Presupuestos
| Recurso | Límite |
|---|---|
| JS del cliente en el home (gzip) | ≤ 130 KB en la carga inicial |
| CSS (gzip) | ≤ 30 KB |
| Fuentes | ≤ 3 familias; variables; `preload` solo de la del H1 y el cuerpo |
| Imagen LCP | ≤ 200 KB (AVIF/WebP) en mobile |
| Peso total del home en la primera vista | ≤ 1 MB |

### 3.3 Prácticas
- Server Components por defecto; hidratar solo islas interactivas. Importación dinámica (`next/dynamic`) para el visor de imágenes, dialog del catálogo y cualquier cosa bajo el pliegue que requiera JS pesado.
- `next/image` con `sizes` correctos; `priority` solo en la imagen LCP; resto `loading="lazy"`.
- Fuentes con `next/font` (autohospedadas, `display: swap`, subset); evitar FOIT/CLS con `adjustFontFallback`.
- Video: nunca en el LCP; `preload="none"` + poster; embeds de terceros con fachada.
- Mapas: imagen estática o link; nada de iframe de Google Maps en el home.
- Sin scripts de terceros en la carga inicial; analytics con `strategy="afterInteractive"` o `lazyOnload`.
- Revisar el bundle con `@next/bundle-analyzer` en el Paso 4.3.
- **Medido en el Paso 4.3 (D-041):** Lighthouse 12 con npx (sin dependencia nueva) y perfiles de Chrome en lugar del bundle-analyzer. Fuentes solo `latin` con 2 precargadas; la validación de formularios (zod) llega con `import()`; `deviceSizes`/`imageSizes` recortados. En una PC lenta, calibrar Lighthouse con `--throttling.cpuSlowdownMultiplier` según su benchmark; la medición válida es PageSpeed Insights sobre la URL publicada. El presupuesto de JS de 130 KB no deja lugar a la base de Next 16 + React 19 (~118 KB): propuesta de medir el código propio (≤ 60 KB).

---

## 4. Navegadores soportados
Últimas 2 versiones de Chrome, Safari (iOS y macOS), Firefox, Edge; Safari iOS 16+. Funcionalidades nuevas (scroll-driven animations, View Transitions, `@starting-style`) siempre con fallback funcional.
