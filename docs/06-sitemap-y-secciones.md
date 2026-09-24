# 06 — Sitemap y fichas de secciones

> Leer para: construir o modificar cualquier página o sección.
> Cada ficha dice **para qué existe** la sección. Si no cumple ese propósito, no va.
> Patrones de composición (`P-FULL`, `P-SPLIT`…) definidos en `docs/02` §4.3.

---

## 1. Sitemap (v1)

| Ruta | Página | Intención principal | Prioridad |
|---|---|---|---|
| `/` | Inicio | Entender qué hace TRES D y consultar | ★★★ |
| `/muebles-a-medida` | Qué fabricamos (hub de tipologías) | "muebles a medida", "amoblamientos" | ★★★ |
| `/muebles-a-medida/cocinas` | Cocinas | "muebles de cocina a medida" | ★★★ |
| `/muebles-a-medida/placares` | Placares | "placares a medida" | ★★★ |
| `/muebles-a-medida/dormitorios` | Dormitorios | "muebles de dormitorio" | ★★ |
| `/muebles-a-medida/living` | Living | "muebles de living / racks" | ★★ |
| `/muebles-a-medida/oficinas` | Oficinas y empresas | "muebles de oficina a medida" | ★★ |
| `/muebles-a-medida/mobiliario-para-obras` | Mobiliario para obras | "mobiliario para obras", "amoblamiento de departamentos" | ★★★ |
| `/muebles-a-medida/proyectos-personalizados` | Proyectos personalizados | "carpintería a medida", "fabricación de muebles" | ★★ |
| `/constructoras` | Constructoras y desarrolladoras | "amoblamientos para constructoras", "mobiliario para proyectos" | ★★★ (B2B) |
| `/arquitectos` | Arquitectos y estudios | "fabricación de muebles para arquitectos" | ★★ (puede ir en Fase 5) |
| `/proyectos` | Proyectos | ver capacidad | ★★★ |
| `/proyectos/[slug]` | Detalle / caso de estudio | confianza | ★★★ |
| `/materiales` | Catálogo de placas | "muebles en melamina", elegir material | ★★★ |
| `/fabricacion` | Fabricación propia / taller | diferenciarse de revendedores | ★★ |
| `/nosotros` | Quiénes somos | confianza | ★★ |
| `/presupuesto` | Solicitar presupuesto | conversión | ★★★ |
| `/contacto` | Contacto y ubicación | conversión + SEO local | ★★★ |
| `/politica-de-privacidad` · `/terminos` | Legales | cumplimiento | — |
| `/productos` | Productos (D-008, oculta) | — | Fase 5 |

Ver **D-007** (Servicios por cliente ≠ Qué fabricamos por tipología).

---

## 2. Home — secuencia y ritmo

| # | Sección | Patrón | Fondo | Escala |
|---|---|---|---|---|
| 1 | Hero | `P-FULL` | imagen | pantalla completa |
| 2 | Quiénes somos | `P-SPLIT` (5/7, desfasado) | crema | media |
| 3 | Servicios (por cliente) | `P-INDEX` con imagen al hover/scroll | lino | media |
| 4 | Experiencia / proyectos | `P-STRIP` horizontal | carbón | grande |
| 5 | Qué fabricamos | `P-MOSAIC` | crema | grande |
| 6 | Materiales (adelanto) | grilla de muestras + ficha | lino | media |
| 7 | Fabricación propia | `P-STICKY` o `P-FULL` con video | nogal | grande |
| 8 | Proceso | `P-INDEX` animado por scroll | crema | media |
| 9 | Proyecto destacado | `P-FULL` + `P-MOSAIC` | carbón | pantalla completa |
| 10 | CTA presupuesto | `P-QUOTE` | cobre | media |
| 11 | Contacto | `P-SPLIT` | crema | chica |
| — | Footer | — | carbón | — |

Reglas: nunca dos secciones seguidas con el mismo patrón o el mismo fondo; cada sección puede reordenarse u ocultarse desde el CMS, pero el orden por defecto es este.

---

## 3. Header

- **Objetivo:** orientar y dar acceso inmediato a consultar.
- Contenido: logo (wordmark, SVG) · Muebles a medida · Proyectos · Materiales · Fabricación · Nosotros · CTA **"Pedí tu presupuesto"** (mobile: "Presupuesto"; textos en docs/09 §2).
- Sobre el hero: transparente con texto `on-dark`; al scrollear > 80 px: fondo `crema`, alto reducido (de 88 a 64 px desktop), transición de 200 ms. Se oculta al bajar y reaparece al subir (solo desktop y tablet; en mobile queda fijo y compacto).
- Mobile: logo + botón "Menú" (texto, no solo ícono hamburguesa) → panel a pantalla completa con links grandes en Fraunces, datos de contacto y CTA + WhatsApp al pie.
- Submenú de "Muebles a medida": panel con las tipologías en texto + una imagen que cambia al pasar (desktop); lista simple en mobile.

---

## 4. Fichas del home

### 4.1 Hero
- **Para qué:** en 5 s: qué hacen (mobiliario a medida), cómo (fabricación propia + instalación), para quién, y cómo consultar.
- **Contenido:** titular y bajada (D-016, texto en docs/01 §3.2), CTA primario "Pedí tu presupuesto", acceso B2B como línea de texto con link "¿Sos constructora o desarrolladora? Cotizá tu obra" (→ `/constructoras`, D-017), imagen de ambiente terminado con el mueble como protagonista.
- **Composición:** mobile: imagen 4:5 arriba ~65 vh, texto abajo sobre crema (no texto sobre foto en pantallas chicas si la foto no lo permite). Tablet/desktop: imagen a pantalla completa, texto abajo a la izquierda en 5–6 columnas, scrim solo si hace falta.
- **Movimiento:** zoom-out lento de la imagen (escala 1.06 → 1 en ~1,6 s al cargar); titular aparece por líneas con máscara. Nada más.
- **No:** carrusel de slides, video pesado como LCP, frase poética, tres CTAs.

### 4.2 Quiénes somos
- **Para qué:** presentar a TRES D como fabricante con oficio, sin historia corporativa.
- **Contenido:** eyebrow `QUIÉNES SOMOS`, titular corto, 2–3 frases, 3–4 puntos breves (Diseño · Fabricación propia · Instalación · Atención directa), 2–3 fotos (taller + detalle + ambiente) en tamaños distintos.
- **Composición:** `P-SPLIT` desfasado: texto 5 col, fotos 7 col superpuestas en distinto plano. Mobile: texto, luego foto principal y detalle en fila.
- **No:** años o números sin confirmar; íconos para los puntos.

### 4.3 Servicios (por tipo de cliente)
- **Para qué:** que cada visitante se reconozca y encuentre su camino (particular, arquitecto, constructora, empresa).
- **Contenido:** 4 ítems: título + frase + link. Cada uno con una imagen asociada.
- **Composición:** `P-INDEX`: lista a gran escala (títulos en Fraunces, número en mono). Desktop: al hacer hover/foco en un ítem, la imagen asociada aparece en una columna fija a la derecha. Mobile: cada ítem con su miniatura; tap lleva a la página.
- **No:** cuatro cards iguales con ícono.

### 4.4 Experiencia / proyectos
- **Para qué:** demostrar capacidad con proyectos, especialmente multi-unidad.
- **Contenido:** titular, frase, 3–6 proyectos (portada, nombre, tipo, unidades si aplica), link "Ver proyectos". Cifras solo si están confirmadas (PH-011, PH-012).
- **Composición:** `P-STRIP`: tira horizontal de imágenes grandes con scroll horizontal (arrastre/rueda/teclado + botones). Mobile: swipe nativo con `scroll-snap`.
- **No:** grilla uniforme; fila de estadísticas inventadas.

### 4.5 Qué fabricamos
- **Para qué:** mostrar la amplitud (cocinas, placares, dormitorios, living, oficinas, obras, personalizados) con imágenes potentes; es la puerta a las páginas SEO de tipología.
- **Composición:** `P-MOSAIC` editorial: 1 imagen grande (cocinas) + medianas + chicas, tamaños distintos, nombre en caption mono/sans debajo o superpuesto en esquina. Hover: la imagen escala 1.03 y aparece "Ver →". Mobile: lista vertical alternando imagen completa y pares.
- **No:** 7 cards iguales.

### 4.6 Materiales (adelanto)
- **Para qué:** mostrar que TRES D domina materiales y llevar al catálogo.
- **Contenido:** titular, frase, 8–12 muestras (textura cuadrada + nombre + familia), CTA "Ver catálogo de materiales".
- **Composición:** grilla de muestras tipo "muestrario físico" (bordes finos, nombre en mono, sin sombras) + una muestra ampliada con ficha `P-SHEET` a un costado en desktop.
- **Datos:** placeholders marcados hasta el catálogo real (PH-016).

### 4.7 Fabricación propia
- **Para qué:** que sea evidente que hay un taller detrás. Diferenciarse del revendedor.
- **Frase:** "Lo que ves instalado, primero se fabrica en nuestro taller."
- **Contenido:** placas, corte en seccionadora, CNC, canteado, perforado, armado (maquinaria confirmada; fotos reales en PH-015), herramientas, trabajadores, preparación, instalación (5–6 capacidades con imagen cada una). Video corto del taller si existe.
- **Composición:** `P-STICKY`: titular y frase fijos a la izquierda; a la derecha las capacidades se suceden con imagen grande y línea de cota con el nombre en mono. Mobile: frase arriba, capacidades como `P-STRIP`.
- **No:** íconos de engranajes; fotos de stock de fábricas genéricas.

### 4.8 Proceso
- **Para qué:** bajar la incertidumbre: qué pasa después de consultar.
- **Titular:** "Del diseño al espacio terminado."
- **Pasos:** 01 Nos contás qué necesitás · 02 Diseñamos la solución · 03 Fabricamos · 04 Instalamos · 05 Entregamos el espacio terminado.
- **Composición:** números grandes en mono, línea que se dibuja con el scroll uniendo los pasos, cada paso revela su frase e imagen al entrar. Desktop: sección fija (sticky) mientras avanza el progreso. Mobile: lista vertical, la línea se dibuja a la izquierda.
- **Reduced motion:** todos los pasos visibles, línea completa, sin sticky.

### 4.9 Proyecto destacado (85 departamentos)
- **Para qué:** prueba de capacidad para B2B.
- **Frase:** "Un proyecto. 85 departamentos. Un mismo estándar."
- **Contenido:** imagen de apertura a pantalla completa, luego mosaico: cocina, vanitory, placard, equipamiento de oficinas, detalles, terminaciones, instalación, resultado (alcance confirmado 2026-09-24: cocinas, vanitorys, placares y parte del equipamiento de oficinas; no incluye living ni dormitorios). Datos del proyecto en ficha mono (unidades, alcance, año, ubicación — PH-013). CTA "Mirá el caso completo" + "Cotizá una obra similar" (→ `/constructoras#cotizar`).
- **Honestidad:** mientras las imágenes sean `generada`/`render`/placeholder, mostrar la leyenda *"Imágenes ilustrativas. Fotos del proyecto próximamente."* (texto editable). Nunca caption de "foto de obra" sobre una imagen generada.

### 4.10 CTA presupuesto
- **Para qué:** cerrar el recorrido con un pedido claro.
- **Composición:** `P-QUOTE` sobre fondo cobre: titular grande en Fraunces ("¿Tenés un proyecto? Contanos qué necesitás."), un botón (crema sobre cobre-oscuro al hover) y link de WhatsApp. Nada más.

### 4.11 Contacto
- **Para qué:** facilitar el contacto a quien ya decidió.
- **Contenido:** formulario corto (o link a `/presupuesto`), WhatsApp, teléfono, email, ubicación/zona, horarios, mapa estático liviano (imagen que abre Google Maps; no iframe en el home).

---

## 5. Página de tipología (`/muebles-a-medida/[slug]`)

Estructura: breadcrumbs → hero de tipología (titular con keyword natural, p. ej. "Cocinas a medida", bajada, imagen) → qué resolvemos (texto breve + galería `P-MOSAIC`) → materiales sugeridos (muestras) → proceso resumido (3 pasos + link al proceso completo) → proyectos relacionados → preguntas frecuentes (acordeón, schema `FAQPage` solo si son reales) → CTA contextual ("Pedí presupuesto para tu cocina") con WhatsApp precargado con la tipología.

## 6. Constructoras (`/constructoras`)

Hablarle a quien decide compras de obra: hero B2B ("Mobiliario para obras de múltiples unidades") → qué resolvemos (cocinas, placares, vanitorys, en serie con un mismo estándar) → capacidad (fabricación propia, planificación por etapas, instalación por unidad) → caso de estudio → cómo trabajamos con obras (relevamiento, prototipo/unidad modelo, producción, cronograma de instalación, posventa) → materiales → formulario B2B (`#cotizar`) con campos de obra.

## 7. Proyectos

- `/proyectos`: filtro por tipo (todos, viviendas, multi-unidad, oficinas, comerciales) con estado en URL; listado editorial alternando tamaños (no grilla uniforme).
- `/proyectos/[slug]`: apertura a pantalla completa → ficha técnica `P-SHEET` (tipo, unidades, alcance, año, ubicación, materiales) → relato breve (desafío, solución, resultado) → galería por ambiente con visor ampliado accesible → proyecto siguiente → CTA. Aviso de conceptual si `esConceptual`.

## 8. Catálogo de materiales (`/materiales`)

- **Para qué:** catálogo digital de placas, atractivo y útil para elegir. No una tabla.
- **Barra de herramientas** (sticky bajo el header): búsqueda por nombre/código · filtros por **familia** (Maderas, Lisos, Texturados, Especiales) y **tono** (Claros, Medios, Oscuros) combinables · orden (destacados, nombre, tono) · contador de resultados · "Limpiar filtros".
- **Grilla:** muestras cuadradas grandes (2 col mobile, 3 tablet, 4–5 desktop), nombre + familia en mono debajo; hover: leve zoom de la textura.
- **Vista ampliada** (Dialog, URL `?placa=slug`): textura grande con zoom (pinch en mobile, lupa/arrastre en desktop), nombre, familia, tono, acabado, espesores, formato, imagen de ambiente si existe, "Consultar por este material" (WhatsApp con el nombre precargado), anterior/siguiente con teclado.
- **Estados:** sin resultados (sugerir limpiar filtros), cargando (skeleton con `colorReferencia`), placeholder (badge "Ejemplo").
- **Escala:** agregar placas desde el CMS no requiere código; debe seguir fluido con 200+ ítems.

## 9. Nosotros (`/nosotros`)
Titular + manifiesto breve (quiénes, qué hacen, cómo trabajan) → equipo/taller en fotos → valores como **hechos** (no íconos) → zona de trabajo → CTA.

## 10. Fabricación (`/fabricacion`)
Versión extendida de la sección del home: recorrido por el taller en etapas (placas → corte → canteado → CNC → armado → control → embalaje → instalación), cada una con imagen y una frase; maquinaria solo la confirmada (PH-015).

## 11. Presupuesto y contacto
Ver `docs/09` §4.

## 12. Footer

- **Bloque superior:** frase + CTA "Pedí tu presupuesto" + WhatsApp.
- **Columnas:** TRES D AMOBLAMIENTOS (wordmark + frase corta) · Navegación (Nosotros, Muebles a medida, Proyectos, Productos — solo si está activo —, Materiales, Contacto) · Muebles a medida (tipologías) · Contacto (WhatsApp, teléfono, email, ubicación, Instagram, horarios).
- **Base:** © año TRES D AMOBLAMIENTOS · Política de privacidad · Términos (si corresponden) · razón social/CUIT (PH-020).
- Todo desde los globals `footer`, `navegacion` y `contacto`.

## 13. 404 y legales
- 404: titular humano ("Esta página no existe, pero tu mueble sí puede."— validar tono), links a tipologías, proyectos y contacto.
- Legales: texto rico desde `paginas`; política de privacidad acorde a la Ley 25.326 de Protección de Datos Personales (Argentina) y a lo que efectivamente hace el formulario (qué datos, para qué, cuánto tiempo, cómo pedir la baja). Redacción final a validar por TRES D.
