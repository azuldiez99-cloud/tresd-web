# 07 — Animaciones e interacción

> Leer para: cualquier movimiento, scroll, hover o transición.
> Principio rector: **MENOS ES MÁS.** Las animaciones tienen que parecer diseñadas, no una demostración de que se puede animar.
> Librerías: ver **D-011** (CSS primero, Motion para secuencias, GSAP solo justificado).

---

## 1. Para qué se anima (y para qué no)

Se anima solo para:
1. **Guiar la atención** (qué mirar primero).
2. **Explicar una relación** (el proceso se construye paso a paso; la imagen del servicio aparece al elegirlo).
3. **Dar respuesta** a una acción (hover, foco, envío de formulario).
4. **Dar sensación de materia y oficio** (una imagen que "se asienta", una línea de cota que se dibuja).

No se anima: para decorar, para "llenar", texto de cuerpo palabra por palabra, cada elemento de cada sección, ni nada que retrase leer o hacer clic.

**Presupuesto:** como máximo **un gesto de movimiento protagonista por sección**; el resto, reveals discretos o nada.

---

## 2. Tokens de movimiento

| Token | Valor | Uso |
|---|---|---|
| `--dur-fast` | 150 ms | hover, foco, cambios de color |
| `--dur-base` | 240 ms | menús, dialogs, botones |
| `--dur-slow` | 600 ms | reveals de sección |
| `--dur-slower` | 1000–1600 ms | zoom del hero, dibujado de líneas |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | entradas (default) |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | transformaciones de estado |
| `--ease-in` | `cubic-bezier(0.55, 0, 1, 0.45)` | salidas (cortas) |

Distancias de desplazamiento chicas: **8–24 px**. Escalas: **1 → 1.03** en hover, **1.06 → 1** en entradas de imagen. Nada de rebotes (`spring` sin overshoot visible si se usa).

---

## 3. Catálogo de interacciones permitidas

| Interacción | Dónde | Implementación | Detalle |
|---|---|---|---|
| **Reveal** (fade + 16 px arriba) | titulares y bloques al entrar | `Reveal` (CSS + IntersectionObserver compartido, una vez, `umbral: 0.3`; D-030) | escalonado máx. 3 elementos, 80 ms entre sí |
| **Máscara de línea** en titulares | hero, titulares de sección clave | `clip-path: inset()` por línea | solo H1/H2 importantes, no en todos |
| **Imagen que se asienta** | hero, aperturas de proyecto | escala 1.06 → 1 + opacidad | una vez, al cargar/entrar |
| **Reveal con clipping** de imagen | galerías, fabricación | `clip-path: inset(0 0 100% 0)` → `inset(0)` | dirección coherente en toda la página |
| **Parallax sutil** | imágenes grandes (hero, destacado) | `useScroll` + `useTransform` o scroll-driven CSS | desplazamiento ≤ 8 % de la altura; **desactivado en mobile** |
| **Sticky** | Fabricación, Proceso, Servicios (desktop) | `position: sticky` | nunca atrapa al usuario; la sección mide lo que su contenido |
| **Scroll horizontal** | Experiencia/proyectos, capacidades (mobile) | `overflow-x: auto` + `scroll-snap` | nativo; botones prev/next; operable con teclado; **no** scroll-jacking vertical→horizontal en mobile |
| **Progreso por scroll** | Proceso (línea que une pasos) | scroll-driven CSS con fallback Motion | reduced motion: línea completa |
| **Hover de imagen** | mosaicos, muestras | `transform: scale(1.03)` en la imagen dentro de un contenedor con `overflow: hidden` | 400 ms `--ease-out`; mismo efecto con `:focus-visible` |
| **Imagen asociada al ítem** | Servicios (`P-INDEX`) | cambio de imagen con crossfade 240 ms | también con foco de teclado |
| **Desplazamiento de texto** (marquee) | opcional, una sola vez en el sitio | CSS `@keyframes` | pausable, se detiene con hover y con reduced motion. Si no aporta, no se usa |
| **Header compacto** | global | transición de alto/fondo 200 ms | |
| **Menú mobile** | global | panel con fade + 8 px, links escalonados 40 ms | foco atrapado; Esc cierra |
| **Dialog / visor** | catálogo, galerías | Radix Dialog + fade/scale 0.98 → 1 | |
| **Transiciones entre páginas** | opcional | View Transitions API (`@view-transition`) solo si el soporte y el resultado lo justifican | nunca bloquear la navegación |

---

## 4. Reglas técnicas

- Animar **solo `transform`, `opacity` y `clip-path`** (y `filter` muy puntualmente). Nunca `top/left/width/height/margin`.
- `will-change` solo mientras la animación corre (Motion lo maneja); nunca global.
- Nada de animaciones que muevan el layout (CLS = 0 por animación).
- Contenido visible **sin JS**: el estado inicial oculto de un reveal se aplica solo cuando JS está activo (clase en `<html>` o Motion `initial` en componentes cliente), para no esconder contenido a buscadores ni si JS falla.
- El LCP (imagen/titular del hero) **no espera** a ninguna animación para pintarse: la animación del hero parte de un estado ya visible (escala 1.06 con opacidad 1).
- Un único `IntersectionObserver`/`useInView` compartido por patrón; no uno por palabra.
- Nada de librerías de smooth-scroll que reemplacen el scroll nativo.
- 60 fps en un celular de gama media (probar con CPU throttling 4× en DevTools).

---

## 5. Accesibilidad del movimiento

- `prefers-reduced-motion: reduce` →
  - sin parallax, sin zoom, sin desplazamientos; reveals pasan a fade de ≤ 150 ms o aparecen directo;
  - sticky del Proceso desactivado (lista estática, todo visible);
  - marquee detenido; videos ambientales no se reproducen solos (poster).
- Centralizar en `useReducedMotion()` y en CSS con `@media (prefers-reduced-motion: reduce)`.
- Todo lo que responde a hover responde igual a `:focus-visible`.
- Ningún contenido o acción depende de una animación para ser accesible.
- Nada parpadea más de 3 veces por segundo.

---

## 6. Mobile

- Menos movimiento que en desktop: sin parallax, reveals más cortos, sin sticky complejos.
- Gestos nativos (swipe con `scroll-snap`), nunca interceptar el scroll vertical.
- Hover no existe: la información que en desktop aparece al hover debe estar visible o a un tap.

---

## 7. Implementación (Paso 1.8, D-030)

| Pieza | Dónde | Uso |
|---|---|---|
| Tokens | `src/styles/tokens.css` (+ espejo `src/lib/motion/tokens.ts`) | `--dur-*`, `--ease-*`, `--motion-desplazamiento`, `--motion-escalonado`, `--motion-escala-entrada`, `--motion-escala-hover`, `--parallax-recorrido` |
| `Reveal` | `src/components/motion` | `<Reveal>` (subir), `tipo="fundido" \| "recorte" \| "asentar"`, `escalonado` (hijos directos), `orden` (0–2), `umbral`, `as` |
| `ParallaxMedia` | `src/components/motion` | mismas props que `Media` + `ratio` obligatorio + `intensidad` (0–1). Sin ancestros con `overflow: hidden` (usar `clip`) |
| Hover de imagen | clase `.media-hover` | en la caja de `Media`; responde al hover y al foco del link que la contiene |
| Preferencias | `src/lib/motion/preferencias.ts`, `useReducedMotion.ts` | `CONSULTA`, `prefiereMovimientoReducido()`, `useReducedMotion()`, `useMediaQuery()` |
| Scroll | `src/lib/motion/scroll.ts`, `observador.ts` | `alScrollear()` (un listener para todo el sitio), `observarEntrada()`, `progresoDeCruce()`, `desplazarCarril()`, `comportamientoScroll()` |

Lo que está a la vista al cargar la página no hace reveal (queda quieto): la apertura del hero se diseña aparte. Ejemplos vivos en `/dev/estilos#movimiento`.

---

## 8. Revisión (Pasos 2.8, 2.11, 4.5)

Usar la skill `review-animations`. Para cada animación preguntarse:
1. ¿Qué entiende el usuario gracias a esto? Si la respuesta es "nada", se elimina.
2. ¿Se sigue viendo bien a la tercera visita?
3. ¿Retrasa leer o hacer clic?
4. ¿Funciona con reduced motion y con teclado?
5. ¿Rinde a 60 fps en mobile?
