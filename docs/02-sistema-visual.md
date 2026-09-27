# 02 — Sistema visual

> Leer para: cualquier decisión visual. Los valores de este documento son **la única fuente** de color, tipografía, espaciado y forma. En código viven en `src/styles/tokens.css` (ver `docs/04` §4).

---

## 1. Dirección artística

**Contemporánea · cálida · arquitectónica · editorial · premium · con ritmo.**

- **La fotografía manda.** La interfaz es el marco: tipografía precisa, mucho aire, líneas finas, pocos colores.
- **Referencia mental:** una revista de arquitectura que además es la ficha técnica de un taller. Editorial (escala, aire, tipografía serif con carácter) + técnico (numeración, medidas en mono, líneas de cota).
- **Ritmo:** alternar escala (pantalla completa ↔ bloque contenido), densidad (aire ↔ galería), fondo (claro ↔ oscuro ↔ acento) y composición (centrada ↔ asimétrica ↔ horizontal). Ninguna sección repite la composición de la anterior.
- **Firma de marca:** dibujos técnicos en línea (SVG, trazo 1 px) de muebles y cortes, y líneas de cota con medidas en IBM Plex Mono. Se usan con moderación: como detalle, nunca como decoración de relleno.

---

## 2. Color

Base del manual de marca (carbón + crema + linos, logo sin recolorear) ampliada con un marrón madera oscuro y un único acento cobre. Ver **D-005**.

### 2.1 Paleta

| Token | HEX | Rol |
|---|---|---|
| `crema` | `#F1ECE3` | **Fondo principal** |
| `lino` | `#D4CDC3` | **Fondo secundario** (secciones alternas, catálogo) |
| `superficie` | `#F8F5EF` | Cards, paneles, inputs, overlays sobre crema (usar poco: no es "blanco") |
| `carbon` | `#23211F` | **Fondo oscuro** principal, footer |
| `nogal` | `#4A3226` | Fondo oscuro cálido (Fabricación, bloques de madera) |
| `tinta` | `#1E1C1A` | **Títulos** sobre fondos claros |
| `texto` | `#3F3A34` | **Texto** de cuerpo sobre fondos claros |
| `texto-suave` | `#6A6259` | Captions, metadatos, texto secundario |
| `cobre` | `#9A4F2C` | **Acento · CTA principal · links** |
| `cobre-oscuro` | `#7E3E21` | **CTA hover / active**, link hover |
| `cobre-claro` | `#D08A5E` | Acento sobre fondos oscuros |
| `sobre-oscuro` | `#F1ECE3` | Texto sobre carbón/nogal |
| `sobre-oscuro-suave` | `#B9B0A4` | Texto secundario sobre carbón/nogal |
| `linea` | `#BFB6A9` | **Bordes decorativos**, divisores, hairlines (no transmiten información) |
| `linea-ui` | `#857C71` | **Bordes de inputs** y controles (≥ 3:1 sobre crema) |

### 2.2 Tokens semánticos (usar estos en componentes, no los de paleta)

| Semántico | → Paleta | Semántico | → Paleta |
|---|---|---|---|
| `--bg` | crema | `--fg-heading` | tinta |
| `--bg-alt` | lino | `--fg` | texto |
| `--bg-surface` | superficie | `--fg-muted` | texto-suave |
| `--bg-dark` | carbon | `--accent` / `--cta` | cobre |
| `--bg-deep` | nogal | `--accent-hover` / `--cta-hover` | cobre-oscuro |
| `--card` | superficie | `--link` / `--link-hover` | cobre / cobre-oscuro |
| `--border` | linea | `--border-ui` | linea-ui |
| `--on-dark` | sobre-oscuro | `--on-dark-muted` | sobre-oscuro-suave |
| `--accent-on-dark` | cobre-claro | `--focus` | cobre (claro: `cobre-claro` sobre oscuros) |

### 2.3 Contrastes verificados (WCAG 2.2)

| Par | Ratio | Uso permitido |
|---|---|---|
| tinta / crema | 14.4 | todo |
| texto / crema | 9.6 | todo |
| texto-suave / crema | 5.1 | texto normal |
| texto / lino | 7.1 | todo |
| texto-suave / lino | 3.8 | **solo** texto ≥ 24 px o ≥ 18,7 px bold |
| cobre / crema | 5.1 | links y texto normal |
| crema / cobre (botón) | 5.1 | texto de botón |
| crema / cobre-oscuro (hover) | 6.9 | texto de botón |
| cobre / lino | 3.8 | **solo** texto grande o íconos; links sobre lino → usar `tinta` subrayado |
| sobre-oscuro / carbon | 13.6 | todo |
| sobre-oscuro-suave / carbon | 7.5 | todo |
| sobre-oscuro / nogal | 10.1 | todo |
| sobre-oscuro-suave / nogal | 5.5 | texto normal |
| cobre-claro / carbon | 5.7 | links y acentos |
| cobre-claro / nogal | 4.2 | **solo** texto grande / UI |
| linea-ui / crema | 3.5 | bordes de controles |
| linea / crema | 1.7 | solo decorativo |
| linea-ui / lino | 2.6 | **no usar**: en lino los bordes de controles van en `texto-suave` |
| texto-suave / lino | 3.8 | bordes de controles sobre lino (UI) |
| texto / superficie | 10.3 | todo |
| texto-suave / superficie | 5.5 | texto normal |
| cobre / superficie | 5.5 | links y texto normal |
| linea-ui / superficie | 3.8 | bordes de controles |
| carbon / cobre-claro | 5.7 | texto del botón primario en temas oscuros |
| carbon / sobre-oscuro | 13.6 | botón primario en hover, temas oscuros |
| cobre-oscuro / crema | 6.9 | botón del bloque CTA (tema cobre) |

**Verificación automática (Paso 1.2):** `tests/unit/contrast.test.ts` lee `src/styles/tokens.css` y comprueba las 16 combinaciones de uso en cada tema (incluido `--accent-text`, el acento para eyebrows e índices en mono, D-027) (texto ≥ 4,5; UI y foco ≥ 3). Si alguien cambia un color o un tema y rompe AA, el test falla. La tabla completa y actualizada se ve en `/dev/estilos` (solo en desarrollo). Todo par nuevo se agrega a `REGLAS` en `src/lib/design/contrast.ts` antes de usarse.

### 2.5 Temas por sección (D-024)

Una sección aplica `data-theme` con el mismo valor que el campo `tema` del CMS; los componentes usan siempre los tokens semánticos y el tema los reasigna.

| Tema | Fondo | Texto / títulos | Secundario | Link | Botón primario (fondo / texto → hover) | Foco |
|---|---|---|---|---|---|---|
| `crema` (base) | crema | texto / tinta | texto-suave | cobre | cobre / crema → cobre-oscuro | cobre |
| `lino` | lino | texto / tinta | **texto** (texto-suave no llega a AA) | **tinta** subrayado | cobre / crema → cobre-oscuro | cobre |
| `carbon` | carbón | sobre-oscuro | sobre-oscuro-suave | cobre-claro | **cobre-claro / carbón** → sobre-oscuro | cobre-claro |
| `nogal` | nogal | sobre-oscuro | sobre-oscuro-suave | **sobre-oscuro** subrayado | cobre-claro / carbón → sobre-oscuro | cobre-claro |
| `cobre` (solo CTA de presupuesto) | cobre | crema | crema | crema subrayado | **crema / cobre-oscuro** → cobre-oscuro / crema | crema |

En los temas lino y nogal, el hover de los links se marca con el grosor del subrayado, no con otro color, porque los colores alternativos no llegan a 4,5 sobre esos fondos.

### 2.4 Reglas de uso

- Proporción orientativa en una página: **~60 % claros** (crema/lino), **~25 % imagen**, **~10 % oscuros** (carbón/nogal), **≤ 5 % cobre**.
- **Cobre es escaso:** CTA primario, links, un detalle por sección (índice, línea de cota). Nunca fondos grandes salvo el bloque CTA de presupuesto.
- Nada de negro puro `#000` ni blanco puro `#FFF` en la interfaz.
- Sin gradientes decorativos. Única excepción: **scrim** para legibilidad de texto sobre foto (`linear-gradient` de carbón con alfa 0 → 0,55), y solo si la foto no tiene una zona naturalmente oscura.
- Los overlays de texto sobre imagen se verifican con contraste ≥ 4.5:1 en el peor punto de la foto.

---

## 3. Tipografía

Ver **D-006**. Todas desde Google Fonts vía `next/font` (autohospedadas, `display: swap`, subset `latin` + `latin-ext`).

| Familia | Token | Uso |
|---|---|---|
| **Fraunces** (variable, eje `opsz`) | `--font-display` | H1, H2, citas destacadas, números grandes |
| **Inter Tight** (variable) | `--font-sans` | H3–H6, cuerpo, UI, navegación, botones, formularios |
| **IBM Plex Mono** (400, 500) | `--font-mono` | Eyebrows, numeración (01–05), medidas, códigos de placa, captions técnicos |

### 3.1 Escala (fluida, mobile → desktop 1440)

| Estilo | Familia / peso | Tamaño | Interlineado | Tracking |
|---|---|---|---|---|
| **H1 / Display** | Fraunces 400 | `clamp(2.5rem, 1.6rem + 4.5vw, 5.5rem)` | 1.02 | −0.02em |
| **H2** | Fraunces 400 | `clamp(2rem, 1.4rem + 2.8vw, 3.75rem)` | 1.08 | −0.015em |
| **H3** | Inter Tight 500 | `clamp(1.25rem, 1.1rem + 0.6vw, 1.625rem)` | 1.25 | −0.01em |
| **H4** | Inter Tight 600 | `1.125rem` | 1.35 | 0 |
| **Lead** | Inter Tight 400 | `clamp(1.125rem, 1.05rem + 0.3vw, 1.3125rem)` | 1.55 | 0 |
| **Body** | Inter Tight 400 | `1rem` → `1.0625rem` (≥1024) | 1.6 | 0 |
| **Small** | Inter Tight 400 | `0.875rem` | 1.5 | 0.005em |
| **Navegación** | Inter Tight 500 | `0.9375rem` | 1 | 0.01em |
| **Botón** | Inter Tight 500 | `0.9375rem` (mobile `1rem`) | 1 | 0.01em |
| **Eyebrow / índice** | IBM Plex Mono 500, MAYÚSCULAS | `0.75rem` → `0.8125rem` | 1.4 | 0.08em |
| **Caption descriptivo** | Inter Tight 400 | `0.8125rem` | 1.45 | 0 |
| **Caption técnico / medidas** | IBM Plex Mono 400, `tabular-nums` | `0.75rem` | 1.45 | 0.02em |

### 3.2 Reglas

- **Un solo H1 por página.** H2 por sección; H3 dentro de sección. No saltar niveles para lograr un tamaño: el tamaño es una clase, el nivel es semántica.
- Largo de línea de cuerpo: **60–72 caracteres** (`max-width: 68ch`).
- Titulares en *sentence case*. Mayúsculas solo en eyebrows (mono).
- Fraunces: usar `font-optical-sizing: auto`; itálica de Fraunces permitida para **una palabra de énfasis** por titular, como máximo, y no en todas las secciones.
- Mínimo 16 px para cuerpo en mobile. Nunca texto de cuerpo < 14 px.
- Numeración de proceso y de proyectos: Plex Mono (`01`, `02`…), nunca íconos.
- `text-wrap: balance` en titulares, `text-wrap: pretty` en párrafos.

---

## 4. Espaciado, grilla y layout

### 4.1 Escala de espaciado (base 4 px)
`0 · 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 192` px → tokens `--space-0 … --space-11`.

Espaciado vertical entre secciones (fluido): `--section-y: clamp(4rem, 2rem + 8vw, 10rem)`. Secciones "respiro" pueden duplicarlo; secciones "galería" pueden reducirlo a la mitad.

### 4.2 Grilla
| Breakpoint | Ancho | Columnas | Gutter | Margen lateral |
|---|---|---|---|---|
| base (mobile) | < 640 | 4 | 16 | 20 |
| `sm` | ≥ 640 | 6 | 20 | 32 |
| `md` (tablet) | ≥ 768 | 8 | 24 | 40 |
| `lg` | ≥ 1024 | 12 | 24 | 56 |
| `xl` | ≥ 1280 | 12 | 32 | 72 |
| `2xl` | ≥ 1536 | 12 | 32 | contenido máx. 1440 centrado |

- Imágenes full-bleed ignoran la grilla (de borde a borde).
- **Asimetría deliberada:** preferir divisiones 7/5, 8/4, 5/7 con desplazamientos verticales, antes que 6/6.
- Se permite que imágenes "rompan" el contenedor hacia un borde (sangrado de un solo lado).

### 4.3 Patrones de composición disponibles
Usar para variar el ritmo (detalle de uso por sección en `docs/06`):

| Código | Patrón |
|---|---|
| `P-FULL` | Imagen/video a pantalla completa con texto superpuesto mínimo |
| `P-SPLIT` | Asimétrico 7/5 o 5/7 con desfase vertical entre texto e imagen |
| `P-MOSAIC` | Grilla editorial de imágenes de distintos tamaños (no una grilla uniforme) |
| `P-STRIP` | Tira horizontal desplazable (scroll horizontal o swipe) |
| `P-STICKY` | Columna de texto fija + columna de imágenes que se desplaza |
| `P-INDEX` | Lista numerada a gran escala (números en mono, textos en display) |
| `P-SHEET` | Ficha técnica: dibujo en línea + medidas + datos en mono |
| `P-QUOTE` | Frase grande en Fraunces con mucho espacio negativo |

---

## 5. Forma

- **Radios:** `0` por defecto. `2px` en inputs y botones (`rounded-control`). `4px` máximo (chips de filtro, miniaturas de placa: `rounded-chip`). **Nada de pills** ni radios grandes.
- **Bordes:** hairlines de 1 px (`--border`). Divisores de sección con línea fina, opcionalmente con "corte de sierra" (muesca) como firma de marca.
- **Sombras:** ninguna por defecto. Única permitida: `0 1px 2px rgb(30 28 26 / 0.06)` para elementos flotantes (header compacto, menú, dialog) — y solo si el fondo no alcanza para separarlos.
- **Íconos:** solo funcionales (flecha, cerrar, menú, buscar, WhatsApp, teléfono, email, ampliar, filtros). Trazo 1,5 px, tamaño 20–24 px. **Prohibido** usar íconos para representar conceptos ("calidad", "confianza", "diseño") — eso lo hace una foto o un dibujo técnico.

---

## 6. Componentes visuales base

- **Botón primario:** fondo `--cta`, texto `crema`, radio 2 px, alto mínimo 48 px, padding horizontal 24 px, flecha → opcional que se desplaza 4 px en hover. Hover: `--cta-hover`.
- **Botón secundario:** texto `--fg-heading` con subrayado de 1 px que crece en hover (o borde 1 px `--fg-heading`). Sobre oscuro: `--on-dark`.
- **Link de texto:** `--link`, subrayado 1 px con `text-underline-offset: 0.2em`; hover: `--link-hover` y subrayado de 2 px.
- **Card** (solo cuando la agrupación lo exige: ficha de placa, item de proyecto): fondo `--card` o solo imagen + texto sin caja. **Por defecto, no usar card.**
- **Inputs:** fondo `--bg-surface`, borde 1 px `--border-ui`, radio 2 px, alto 48 px, label siempre visible arriba (no placeholder como label).
- **Foco:** `outline: 2px solid var(--focus); outline-offset: 3px;` en todo elemento interactivo, visible siempre con `:focus-visible`.
- **PlaceholderBadge:** etiqueta pequeña en mono sobre imágenes/datos placeholder, visible solo en entornos no productivos o mientras `esPlaceholder` sea `true` en datos sensibles (ver `docs/11`).

---

## 7. Anti-patrones (rechazar en revisión)

- Hero genérico + tres cards con íconos + fila de estadísticas + testimonios + CTA + footer.
- Todas las secciones imagen-izquierda/texto-derecha (o su espejo) en sucesión.
- Todo encerrado en cards con sombra y bordes redondeados.
- Íconos de Lucide/Heroicons representando conceptos.
- Gradientes decorativos, glassmorphism, blur de fondo, neón, colores saturados.
- Botones pill; exceso de radios; sombras grandes.
- Títulos gigantes que no dicen nada; texto largo sobre imágenes.
- Web toda beige; exceso de negro; exceso de blanco.
- Grillas uniformes de 3×N con el mismo tamaño de imagen para todo.
- Badges tipo "¡Nuevo!", precios tachados, contadores regresivos, pop-ups de entrada.
- Microcopy de plantilla: "Lorem ipsum", "Tu título aquí", "Somos líderes en…".
