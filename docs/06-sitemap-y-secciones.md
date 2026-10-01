# 06 — Sitemap y fichas de secciones

> Leer para: construir o modificar cualquier página o sección.
> Cada ficha dice **para qué existe** la sección. Si no cumple ese propósito, no va.
> Patrones de composición (`P-FULL`, `P-SPLIT`…) definidos en `docs/02` §4.3.

---

## 1. Sitemap (v1 · confirmado en el Paso 0.4)

Decisiones que lo sostienen: **D-020** (tipologías y unificación de obras en `/constructoras`), **D-021** (navegación), **D-022** (un solo formulario general), D-009 (catálogo en una sola página), D-015 (URLs de tipologías).

### 1.1 Árbol

```
Inicio (/)
├── Muebles a medida (/muebles-a-medida) ─ hub de tipologías
│   ├── Cocinas (/muebles-a-medida/cocinas)
│   ├── Placares (/muebles-a-medida/placares)
│   ├── Baños y vanitorys (/muebles-a-medida/banos)
│   ├── Dormitorios (/muebles-a-medida/dormitorios)
│   ├── Living (/muebles-a-medida/living)
│   ├── Oficinas y locales (/muebles-a-medida/oficinas)
│   └── Proyectos personalizados (/muebles-a-medida/proyectos-personalizados)
├── Constructoras y desarrolladoras (/constructoras) ─ landing B2B, formulario #cotizar
├── Arquitectos y estudios (/arquitectos) ─ landing profesional, cierre en /presupuesto (Paso 5.6, D-044)
├── Servicio de taller (/servicio-de-taller) ─ corte, canto y perforado para carpinteros, formulario #pedir (Paso 5.7, D-050)
├── Proyectos (/proyectos) ─ filtro ?tipo= (canonical a /proyectos)
│   └── [Proyecto] (/proyectos/[slug]) ─ incluye el caso de 85 departamentos
├── Materiales (/materiales) ─ vista ampliada ?placa= (canonical a /materiales)
├── Fabricación (/fabricacion)
├── Nosotros (/nosotros)
├── Presupuesto (/presupuesto) ─ formulario general único
├── Contacto (/contacto) ─ datos, zona, mapa, canales
├── Guías (/guias) ─ listado (Paso 5.4, D-043; enlazado desde el footer y las tipologías)
│   └── [Guía] (/guias/[slug]) ─ cómo elegir melamina, medidas de placares, medidas de cocina
└── Política de privacidad (/politica-de-privacidad)

Fuera de la v1: /productos (Fase 5, D-008) · /terminos (con la tienda)
Técnicas: 404 · /dev/estilos (solo desarrollo) · /admin · /api
```

Profundidad máxima: 2 niveles. Toda página está a ≤ 2 clics del inicio.

### 1.2 Mapa de URLs e intención

Cada ruta tiene **una** intención. La columna "Búsqueda objetivo" es la familia de consultas que esa página, y ninguna otra, intenta posicionar (modificador local vía `/contacto` y schema, docs/08 §5).

| Ruta | Página | Tipo de intención | Búsqueda objetivo / trabajo de la página | CTA primario | Indexa | Migas | Schema | Prio |
|---|---|---|---|---|---|---|---|---|
| `/` | Inicio | Marca + local + conversión | "TRES D amoblamientos", "muebles a medida en Neuquén" | Pedí tu presupuesto | Sí | — | Organization, HomeAndConstructionBusiness, WebSite | ★★★ |
| `/muebles-a-medida` | Muebles a medida (hub) | Búsqueda + navegación | "amoblamientos a medida", "tipos de muebles a medida" | Pedí tu presupuesto | Sí | Sí | BreadcrumbList, ItemList | ★★★ |
| `/muebles-a-medida/cocinas` | Cocinas | Búsqueda transaccional | "muebles de cocina a medida", "amoblamientos de cocina", "bajo mesadas y alacenas" | Cotizá tu cocina | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★★ |
| `/muebles-a-medida/placares` | Placares | Búsqueda transaccional | "placares a medida", "vestidores a medida"** | Cotizá tu placard | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★★ |
| `/muebles-a-medida/banos` | Baños y vanitorys | Búsqueda transaccional | "vanitory a medida", "muebles de baño a medida" | Cotizá tu vanitory | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★ |
| `/muebles-a-medida/dormitorios` | Dormitorios | Búsqueda transaccional | "muebles de dormitorio a medida", "respaldos y mesas de luz a medida"** | Cotizá tu dormitorio | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★ |
| `/muebles-a-medida/living` | Living | Búsqueda transaccional | "rack de TV a medida", "muebles de living a medida" | Cotizá tu living | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★ |
| `/muebles-a-medida/oficinas` | Oficinas y locales | Búsqueda transaccional (B2B chico) | "muebles de oficina a medida", "mobiliario para locales comerciales" | Cotizá tu oficina | Sí | Sí | Service, BreadcrumbList, FAQPage* | ★★ |
| `/muebles-a-medida/proyectos-personalizados` | Proyectos personalizados | Búsqueda transaccional (cola larga) | "mueble a medida especial", "carpintería en melamina a medida" (lo que no entra en otra tipología) | Cotizá tu proyecto | Sí | Sí | Service, BreadcrumbList | ★★ |
| `/constructoras` | Constructoras y desarrolladoras | B2B: búsqueda + conversión | "amoblamiento de departamentos", "mobiliario para obras / edificios", "amoblamientos para constructoras" | Cotizá tu obra (#cotizar) | Sí | — | Service, BreadcrumbList | ★★★ |
| `/servicio-de-taller` | Servicio de taller | B2B profesional: búsqueda + conversión | "corte de melamina a medida", "corte y canteado de placas", "servicio de CNC para carpinteros" ("canteado" solo en la descripción; en la página, "pegado de canto", D-050) | Enviá tu despiece (#pedir, la consulta llega como "Servicio de taller") | Sí (no si es de ejemplo) | — | Service | ★★ |
| `/arquitectos` | Arquitectos y estudios | B2B profesional: búsqueda + conversión | "muebles a medida para arquitectos", "carpintería para estudios de arquitectura" | Consultá tu proyecto (`/presupuesto?origen=/arquitectos`, la consulta llega como "Profesional / estudio") | Sí (no si es de ejemplo) | — | Service | ★★ |
| `/proyectos` | Proyectos | Prueba / navegación | "trabajos de TRES D" (marca), apoyo de todas las tipologías | Pedí tu presupuesto | Sí | — | ItemList | ★★★ |
| `/proyectos/[slug]` | Proyecto / caso | Prueba | Nombre del proyecto; el caso multi-unidad apoya a `/constructoras` | Cotizá una obra similar (multi-unidad) / Pedí tu presupuesto | Sí (no si `esPlaceholder`) | Sí | CreativeWork/ImageGallery, BreadcrumbList | ★★★ |
| `/materiales` | Materiales | Búsqueda informacional + elección | "melaminas Faplac colores", "colores de melamina para muebles" | Consultá por este material (WhatsApp) | Sí | — | — (placas sin schema propio) | ★★★ |
| `/fabricacion` | Fabricación | Confianza (sin búsqueda propia) | Diferenciarse de revendedores; apoyo de `/constructoras` | Pedí tu presupuesto | Sí | — | — | ★★ |
| `/nosotros` | Nosotros | Confianza + marca | "TRES D amoblamientos Plottier" (marca) | Pedí tu presupuesto | Sí | — | — (Organization en layout) | ★★ |
| `/presupuesto` | Presupuesto | Conversión | "presupuesto de muebles a medida" | Enviar consulta | Sí | — | — | ★★★ |
| `/contacto` | Contacto | Conversión + SEO local | "TRES D teléfono / dirección", "carpintería de muebles Plottier" | WhatsApp / Pedí tu presupuesto | Sí | — | HomeAndConstructionBusiness | ★★★ |
| `/guias` | Guías | Informacional (apoyo) | "medidas de muebles a medida", "cómo elegir melamina" (cola larga) | Pedí tu presupuesto | Sí (no si es de ejemplo) | Sí (desde cada guía) | ItemList | ★ |
| `/guias/[slug]` | Guía | Informacional → tipología | Una pregunta por guía ("medidas de un placard"); lleva a la tipología relacionada | Pedí tu presupuesto | Sí (no si `esPlaceholder`) | Sí | Article, BreadcrumbList, FAQPage* | ★★ |
| `/politica-de-privacidad` | Privacidad | Cumplimiento | — | — | `noindex, follow`, fuera del sitemap | — | — | — |
| 404 | No encontrada | Recuperación | — | Volvé al inicio / Pedí tu presupuesto | No (status 404) | — | — | — |

\* `FAQPage` solo con preguntas y respuestas reales (docs/08 §4).
\** Subtemas a confirmar con TRES D antes de redactar la página (no se promete lo que no hacen).

**Chequeo de duplicados (criterio de aceptación):**
- Obras: antes competían `/muebles-a-medida/mobiliario-para-obras` y `/constructoras`. **Unificado en `/constructoras`** (D-020).
- Inicio vs. hub: el inicio apunta a marca + búsqueda local; el hub, a "amoblamientos a medida" y a la navegación por tipología. El H1 del hub no repite el del inicio.
- Presupuesto vs. contacto: un solo formulario general en `/presupuesto`; `/contacto` es información y canales (D-022).
- Empresas vs. oficinas: "Empresas" es un público (sección Servicios del home), no una página; su destino es `/muebles-a-medida/oficinas`.
- Filtros de `/proyectos` y `/materiales`: por parámetro, con canonical a la página base (sin páginas por filtro).
- Localidades: sin páginas por ciudad (docs/08 §5).

### 1.3 Mapa visual y zonas de navegación

```mermaid
graph TD
    subgraph Header
        H_MAM[Muebles a medida ▾]
        H_CON[Constructoras]
        H_PRO[Proyectos]
        H_MAT[Materiales]
        H_FAB[Fabricación]
        H_CTO[Contacto]
        H_CTA[[Pedí tu presupuesto]]
    end
    HOME[Inicio] --> H_MAM & H_CON & H_PRO & H_MAT & H_FAB & H_CTO
    H_MAM --> T1[Cocinas] & T2[Placares] & T3[Baños y vanitorys] & T4[Dormitorios] & T5[Living] & T6[Oficinas y locales] & T7[Personalizados]
    H_PRO --> P1[Caso 85 departamentos] & P2[Otros proyectos]
    P1 -.->|Cotizá una obra similar| H_CON
    H_FAB -.-> H_CON
    T1 & T2 & T3 -.->|proyectos relacionados| P1
    subgraph Footer
        F_NOS[Nosotros]
        F_PRIV[Privacidad]
    end
    HOME --> F_NOS
    H_CTA --> PRES[/presupuesto/]
```

### 1.4 Navegación

**Header (D-021)** — de izquierda a derecha: logo (→ `/`) · **Muebles a medida ▾** · **Constructoras** · **Proyectos** · **Materiales** · **Fabricación** · **Contacto** · CTA **Pedí tu presupuesto**. Seis ítems + CTA.
- Submenú de "Muebles a medida": las 7 tipologías en el orden del árbol + "Ver todo" (→ hub) + un acceso "¿Es para una obra? → Constructoras" + otro "¿Tenés tu despiece? → Servicio de taller" (D-050). Desktop: panel con imagen que cambia al pasar (§3). Mobile: lista simple.
- En `/constructoras`, el CTA del header apunta a `#cotizar`, y en `/servicio-de-taller`, a `#pedir` (docs/09 §2).
- Menú mobile: los seis ítems + **Nosotros**, y al pie teléfono, WhatsApp y el CTA.

**Footer** — ver §12.

**Migas de pan (breadcrumbs)** — visibles y con `BreadcrumbList` en las páginas de 2.º nivel: tipologías (`Inicio › Muebles a medida › Cocinas`) y proyectos (`Inicio › Proyectos › <Nombre>`). En `/constructoras` y en `/muebles-a-medida` solo el schema (`Inicio › Constructoras`), sin miga visible. Reflejan la URL; todos los tramos son links salvo el actual. En mobile se muestra solo el tramo padre ("‹ Muebles a medida").

### 1.5 Enlazado interno

| Página | Recibe links de | Enlaza a |
|---|---|---|
| Hub `/muebles-a-medida` | Header, footer, home (Qué fabricamos), migas de cada tipología | Las 7 tipologías + `/constructoras` (tarjeta "Obras de múltiples unidades") |
| Cada tipología | Hub, header (submenú), footer, home, proyectos que la incluyen, `/materiales` (vista ampliada: "Usala en cocinas…") | Proyectos relacionados, materiales sugeridos, `/presupuesto?tipologia=`, otras 2 tipologías afines (cocinas↔baños↔placares; dormitorios↔placares↔living) |
| `/constructoras` | Header, hero del home (D-017), submenú, hub, caso 85, `/fabricacion`, `/muebles-a-medida/oficinas` | Caso 85, `/fabricacion`, cocinas, placares, baños, `/materiales` |
| Caso 85 departamentos | Home (Proyecto destacado), `/proyectos`, `/constructoras`, cocinas, placares, baños | `/constructoras#cotizar`, tipologías del alcance |
| `/materiales` | Header, home, cada tipología (materiales sugeridos), `/constructoras` | Tipologías donde se usa cada placa, WhatsApp |
| `/fabricacion` | Header, home, `/nosotros`, `/constructoras`, `/servicio-de-taller` | `/constructoras`, `/proyectos`, `/presupuesto`, `/servicio-de-taller` |
| `/servicio-de-taller` | Home (Servicios y Fabricación propia), submenú, footer, `/fabricacion`, ficha de cada placa ("Pedir corte en este material") | `/fabricacion`, `/materiales`, WhatsApp |
| `/nosotros` | Footer, menú mobile, home (Quiénes somos) | `/fabricacion`, `/proyectos`, `/contacto` |
| `/contacto` | Header, footer, 404 | `/presupuesto`, WhatsApp, Google Maps |

Reglas: ninguna página huérfana; anclas descriptivas ("mirá cocinas a medida", nunca "click acá"); los links internos a tipologías y proyectos salen de relaciones del CMS, no se escriben a mano.

### 1.6 Redirecciones

Sitio nuevo: no hay URLs viejas conocidas. **Si TRES D tiene un sitio o dominio anterior (PH-010), antes del Paso 4.7 se mapean sus URLs a 301.** Cambios de slug en el CMS → 301 automática (docs/08 §1).

Ver también **D-007** (Servicios por cliente ≠ Qué fabricamos por tipología), actualizada por D-020.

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
- Contenido: logo (wordmark, SVG) · Muebles a medida · Constructoras · Proyectos · Materiales · Fabricación · Contacto · CTA **"Pedí tu presupuesto"** (mobile: "Presupuesto"; textos en docs/09 §2). Orden y submenú en §1.4 (D-021).
- Sobre el hero (desde tablet): transparente, con texto claro u oscuro según la foto (campo `tonoHeader`, D-031); en mobile la foto va debajo del header, que conserva el fondo. Al scrollear > 80 px: fondo `crema`, alto reducido (de 88 a 64 px desktop), transición de 200 ms. Se oculta al bajar y reaparece al subir (solo desktop y tablet; en mobile queda fijo y compacto).
- Mobile: logo + botón "Menú" (texto, no solo ícono hamburguesa) → panel a pantalla completa con links grandes en Fraunces, datos de contacto y CTA + WhatsApp al pie.
- Submenú de "Muebles a medida": panel con las tipologías en texto + una imagen que cambia al pasar (desktop); lista simple en mobile.

---

## 4. Fichas del home

### 4.1 Hero
- **Para qué:** en 5 s: qué hacen (mobiliario a medida), cómo (fabricación propia + instalación), para quién, y cómo consultar.
- **Contenido:** titular y bajada (D-016, texto en docs/01 §3.2), CTA primario "Pedí tu presupuesto", acceso B2B como línea de texto con link "¿Sos constructora o desarrolladora? Cotizá tu obra" (→ `/constructoras`, D-017), imagen de ambiente terminado con el mueble como protagonista.
- **Composición:** mobile: imagen arriba, texto abajo sobre crema; la imagen ocupa el alto que deja el texto (≈ 360 px en 390×844, mínimo 160 px en 360×640) para que el CTA entre sin scroll. Tablet/desktop: imagen a pantalla completa, texto abajo a la izquierda en una **placa crema** (10 columnas en tablet, 7 desde 1024 px) que llega al borde de la pantalla; sin scrim (D-031). Titular en la escala H2.
- **Movimiento:** zoom-out lento de la imagen (escala 1.06 → 1 en ~1,6 s al cargar); titular aparece por líneas con máscara. Nada más.
- **No:** carrusel de slides, video pesado como LCP, frase poética, tres CTAs.

### 4.2 Quiénes somos
- **Para qué:** presentar a TRES D como fabricante con oficio, sin historia corporativa.
- **Contenido:** eyebrow `QUIÉNES SOMOS`, titular corto, 2–3 frases, 3–4 puntos breves (Diseño · Fabricación propia · Instalación · Atención directa), 2–3 fotos (taller + detalle + ambiente) en tamaños distintos.
- **Composición:** `P-SPLIT` desfasado: texto 5 col, fotos 7 col superpuestas en distinto plano. Mobile: texto, luego foto principal y detalle en fila.
- **No:** años o números sin confirmar; íconos para los puntos.

### 4.3 Servicios (por tipo de cliente)
- **Para qué:** que cada visitante se reconozca y encuentre su camino (particular, arquitecto, constructora, empresa, carpintero).
- **Contenido:** 4–5 ítems: título + frase + link. Cada uno con una imagen asociada. El 5.º, "Carpinteros y profesionales", lleva a `/servicio-de-taller` (D-050).
- **Composición:** `P-INDEX`: lista a gran escala (títulos en Fraunces, número en mono). Desktop: al hacer hover/foco en un ítem, la imagen asociada aparece en una columna fija a la derecha. Mobile: cada ítem con su miniatura; tap lleva a la página.
- **No:** cuatro cards iguales con ícono.

### 4.4 Experiencia / proyectos
- **Para qué:** demostrar capacidad con proyectos, especialmente multi-unidad.
- **Contenido:** titular, frase, 3–6 proyectos (portada, nombre, tipo, unidades si aplica), link "Ver proyectos". Cifras solo si están confirmadas (PH-011, PH-012).
- **Composición:** `P-STRIP`: tira horizontal de imágenes grandes con scroll horizontal (arrastre/rueda/teclado + botones). Mobile: swipe nativo con `scroll-snap`.
- **No:** grilla uniforme; fila de estadísticas inventadas.

### 4.5 Qué fabricamos
- **Para qué:** mostrar la amplitud (cocinas, placares, baños y vanitorys, dormitorios, living, oficinas y locales, personalizados) con imágenes potentes; es la puerta a las páginas SEO de tipología. Una tarjeta más, **"Obras de múltiples unidades"**, lleva a `/constructoras` (D-020).
- **Composición:** `P-MOSAIC` editorial: 1 imagen grande (cocinas) + medianas + chicas, tamaños distintos, nombre en caption mono/sans debajo o superpuesto en esquina. Hover: la imagen escala 1.03 y aparece "Ver →". Mobile: lista vertical alternando imagen completa y pares.
- **No:** 8 cards iguales.

### 4.6 Materiales (adelanto)
- **Para qué:** mostrar que TRES D domina materiales y llevar al catálogo.
- **Contenido:** titular, frase, 8–12 muestras (textura cuadrada + nombre + familia), CTA "Ver catálogo de materiales".
- **Composición:** grilla de muestras tipo "muestrario físico" (bordes finos, nombre en mono, sin sombras) + una muestra ampliada con ficha `P-SHEET` a un costado en desktop.
- **Datos:** placeholders marcados hasta el catálogo real (PH-016).
- **Nota 2026-09-28 (Paso 5.2d, D-049):** en el home, Constructoras y Arquitectos esta sección pasa a ser el **muestrario animado** (bloque `muestrario`): etiqueta "MATERIALES", titular con el número del catálogo, bajada, dos filas de fichas 4:5 en el orden de `faplac-web/muestrario.json` que se desplazan en sentidos opuestos, línea de datos (diseños · líneas · RH) y botón al catálogo. La grilla con muestra ampliada de arriba queda solo en las tipologías (4 placas sugeridas no alcanzan para un loop).

### 4.7 Fabricación propia
- **Para qué:** que sea evidente que hay un taller detrás. Diferenciarse del revendedor.
- **Frase:** "Lo que ves instalado, primero se fabrica en nuestro taller."
- **Contenido:** placas, corte en seccionadora, CNC, canteado, perforado, armado (maquinaria confirmada; fotos reales en PH-015), herramientas, trabajadores, preparación, instalación (5–6 capacidades con imagen cada una). Video corto del taller si existe.
- **Composición:** `P-STICKY`: titular y frase fijos a la izquierda; a la derecha las capacidades se suceden con imagen grande y línea de cota con el nombre en mono. Mobile: frase arriba, capacidades como `P-STRIP`.
- **Acceso secundario (D-050):** debajo del link, la línea "¿Sos carpintero? Usá nuestro taller" → `/servicio-de-taller` (campo opcional del bloque, también en `/fabricacion`).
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
- **Contenido:** botón a `/presupuesto` (sin formulario en el home, D-022), WhatsApp, teléfono, email, ubicación/zona, horarios, mapa estático liviano (imagen que abre Google Maps; no iframe en el home).

---

## 5. Página de tipología (`/muebles-a-medida/[slug]`)

Estructura: breadcrumbs → hero de tipología (titular con keyword natural, p. ej. "Cocinas a medida", bajada, imagen) → qué resolvemos (texto breve + galería `P-MOSAIC`) → materiales sugeridos (muestras) → proceso resumido (3 pasos + link al proceso completo) → proyectos relacionados → preguntas frecuentes (acordeón, schema `FAQPage` solo si son reales) → tipologías afines (2 links, §1.5) → CTA contextual ("Cotizá tu cocina", docs/09 §2) con WhatsApp precargado con la tipología.

## 6. Constructoras (`/constructoras`)

Hablarle a quien decide compras de obra. Es también la página de la búsqueda "mobiliario para obras / amoblamiento de departamentos" (D-020): H1 "Mobiliario para obras de múltiples unidades" → bajada "Nos hacemos cargo del mobiliario de tu obra." → qué resolvemos (cocinas, placares, vanitorys, en serie con un mismo estándar) → capacidad (fabricación propia, planificación por etapas, instalación por unidad) → caso de estudio → cómo trabajamos con obras (relevamiento, prototipo/unidad modelo, producción, cronograma de instalación, posventa) → materiales → formulario B2B (`#cotizar`) con campos de obra.

## 6b. Servicio de taller (`/servicio-de-taller`)

Paso 5.7, D-050. Para carpinteros y profesionales que tienen su despiece y no tienen maquinaria. Mensaje: "Nuestro taller, a disposición de tu proyecto". Refuerza la fabricación propia sin parecer una maderera ni un corralón. En el texto visible se dice "pegado de canto" (y "pegadora de cantos" para la máquina), nunca "canteado". Página del CMS con la plantilla de las landings (`Service`).

1. **Encabezado:** H1 "Corte de placas a medida, pegado de canto y perforado" → bajada → "Enviá tu despiece" (`#pedir`) + WhatsApp con el mensaje "Servicio de taller" (Contacto).
2. **Qué hacemos** (bloque Fabricación propia, nogal): corte a medida, pegado de canto, mecanizado CNC y perforado múltiple, cada una con foto del taller (de ejemplo hasta PH-015) → "Conocé el taller".
3. **Cómo funciona** (Proceso): enviás tu despiece → revisamos y presupuestamos → fabricamos → retirás o te lo enviamos.
4. **Qué necesitamos de vos** (bloque Despiece, `P-SHEET`): lista numerada de lo que hay que mandar (medidas, placa del catálogo, canto por lado, perforaciones, formatos de archivo) y, al lado, un despiece de ejemplo en tabla (pieza, medidas en mono, cantidad, canto). Mobile: la lista y la tabla debajo.
5. **Elegí la placa** (muestrario) → `/materiales`.
6. **Formulario `#pedir`** (docs/09 §4.4): cierra la página (el footer no repite el llamado).

Lo no confirmado (precios, plazos, espesores de canto, formatos, retiro o envío: PH-047 a PH-051) no se afirma. "Sin pedido mínimo" y "placas del catálogo" están confirmados.

## 7. Proyectos

- `/proyectos`: filtro por tipo (todos, viviendas, multi-unidad, oficinas, comerciales) con estado en URL; listado editorial alternando tamaños (no grilla uniforme).
- `/proyectos/[slug]`: apertura a pantalla completa → ficha técnica `P-SHEET` (tipo, unidades, alcance, año, ubicación, materiales) → relato breve (desafío, solución, resultado) → galería por ambiente con visor ampliado accesible → proyecto siguiente → CTA. Aviso de conceptual si `esConceptual`.

## 8. Catálogo de materiales (`/materiales`)

Reescrito el 2026-09-27 (D-048): el catálogo se recorre **por línea** del fabricante, sin búsqueda ni filtros.

- **Para qué:** catálogo digital de placas, atractivo y útil para elegir. No una tabla.
- **Una sección por línea** (orden y bajada en Catálogo → Líneas de placas): "LÍNEA" + nombre en cobre (H2) + bajada, y debajo la franja de texturas.
- **Franja, desde 1024 px:** acordeón horizontal de ~620 px de alto, un panel por placa con la textura de fondo. Siempre hay uno abierto (≈ 42 % del ancho; el primero al cargar); los colapsados se reparten el resto, nunca menos de 56 px, y al pasar el mouse muestran el nombre en vertical. El abierto muestra nombre, carácter y acabado (+ "RH") sobre un velo liso. Hover o foco lo abren (450 ms); clic o Enter en el abierto abre la ficha. Flechas, Inicio y Fin recorren la franja.
- **Franja, debajo de 1024 px:** acordeón vertical (2026-09-30). Bandas a todo el ancho de 56 px con la textura y el nombre siempre visible; la abierta (la primera al cargar) crece a 320 px con nombre, acabado (+ "RH") y "Ver ficha" sobre el velo, sin el carácter (taparía la placa). Un toque abre la banda; otro, en la abierta, la ficha.
- **Columna de puntos** (desde 1024 px, fija a la derecha): uno por línea, resalta la visible, lleva a cada una y muestra su nombre al pasar el mouse.
- **Ficha** (Dialog, URL `?placa=slug`): textura grande con lupa, línea y familia, carácter, datos (tono, acabado, código, marca, línea, RH, estilos), "Usala en…", "Consultar por esta placa" (WhatsApp con nombre y línea), "Pedir corte en este material" (→ `/servicio-de-taller?placa=slug#pedir`, con la placa elegida; D-050), "Combina con" en chips que abren esa placa, anterior/siguiente con teclado.
- **Estados:** sin foto ("Imagen próximamente" sobre un bloque hueso), placeholder (badge "Ejemplo"), movimiento reducido (sin animación de ancho).
- **Escala:** agregar placas o líneas desde el CMS no requiere código.

## 9. Nosotros (`/nosotros`)
Titular + manifiesto breve (quiénes, qué hacen, cómo trabajan) → equipo/taller en fotos → valores como **hechos** (no íconos) → zona de trabajo → CTA.

## 10. Fabricación (`/fabricacion`)
Versión extendida de la sección del home: recorrido por el taller en etapas (placas → corte → canteado → CNC → armado → control → embalaje → instalación), cada una con imagen y una frase; maquinaria solo la confirmada (PH-015).

## 11. Presupuesto y contacto
- `/presupuesto`: el **único formulario general** (D-022). Incluye la opción "Otra consulta" para lo que no sea un pedido de presupuesto. Campos en `docs/09` §4.1.
- `/contacto`: sin formulario propio. Datos NAP, zona de trabajo con la lista de localidades (PH-005), horarios si hay atención al público, mapa liviano (imagen que abre Google Maps), WhatsApp, teléfono, email, Instagram y botón "Pedí tu presupuesto".
- `/constructoras#cotizar`: formulario B2B (docs/09 §4.2).
- `/servicio-de-taller#pedir`: formulario del servicio de taller (docs/09 §4.4, D-050), el tercero del sitio.

## 12. Footer

- **Bloque superior:** frase + CTA "Pedí tu presupuesto" + WhatsApp.
- **Columnas:** TRES D AMOBLAMIENTOS (wordmark + frase corta) · **Muebles a medida** (las 7 tipologías) · **Empresa** (Constructoras, Arquitectos, Servicio de taller, Proyectos, Materiales, Fabricación, Nosotros, Guías; Productos solo si está activo) · **Contacto** (WhatsApp, teléfono, email, taller en Plottier, zona "Neuquén y Río Negro" → `/contacto`, Instagram, horarios si hay).
- **Base:** © año TRES D AMOBLAMIENTOS · Política de privacidad. Titular y CUIT (PH-020) van **solo en la política de privacidad**, no en el footer: es una persona humana y se evita exponer el dato en cada página. Confirmar con el contador de TRES D si alguna obligación fiscal exige mostrarlo en el sitio (y revisarlo sí o sí si se activa la tienda, Fase 5).
- Todo desde los globals `footer`, `navegacion` y `contacto`.

## 13. 404 y legales
- 404: titular humano ("Esta página no existe, pero tu mueble sí puede."— validar tono), links a tipologías, proyectos y contacto.
- Legales: texto rico desde `paginas`; política de privacidad acorde a la Ley 25.326 de Protección de Datos Personales (Argentina) y a lo que efectivamente hace el formulario (qué datos, para qué, cuánto tiempo, cómo pedir la baja). Redacción final a validar por TRES D.
