# 01 — Marca y posicionamiento

> Leer para: copy, tono, jerarquía de mensajes, audiencias y referencias.
> Complementa (no reemplaza) el manual de marca de TRES D y la skill `tres-d-marketing`.

---

## 1. La empresa

- **TRES D AMOBLAMIENTOS**, Neuquén, Argentina.
- Diseña, **fabrica en taller propio** e instala mobiliario a medida y modular, principalmente en **melamina/placas**.
- Experiencia en **proyectos de múltiples unidades** (caso principal: mobiliario de un edificio de ~20 departamentos).
- Prioridad comercial: **1) B2B** — constructoras, desarrolladoras, estudios de arquitectura, empresas. **2) B2C** — particulares.

### Lo que el sitio tiene que dejar claro (pilares)

| Pilar | Prueba que lo sostiene en el sitio |
|---|---|
| Diseño | Proceso paso 02, proyectos, detalle de terminaciones |
| Fabricación propia | Sección Fabricación: taller, corte, canteado, CNC, armado |
| Calidad | Primeros planos de uniones, cantos, herrajes, terminaciones |
| Experiencia | Proyectos y caso de estudio |
| Capacidad productiva | Caso 20 departamentos, landing constructoras |
| Instalación | Proceso paso 04, fotos de instalación |
| Cumplimiento | Proceso con etapas claras, plazos (cuando estén confirmados) |
| Atención personalizada | Tono cercano, WhatsApp directo, "nos contás qué necesitás" |
| Confianza | Todo lo anterior + datos de contacto reales + sin exageraciones |

Un pilar sin prueba visual **no se afirma en texto**. Mostrar > decir.

### TRES D no es

Una mueblería genérica · una tienda barata de muebles · una constructora · una inmobiliaria · una plantilla · una landing hecha por IA.

---

## 2. Audiencias

| Audiencia | Qué necesita saber | Qué la hace confiar | Acción principal |
|---|---|---|---|
| **Constructoras y desarrolladoras** | ¿Pueden con N unidades, en plazo y con el mismo estándar? | Caso de estudio, proceso, fabricación propia, interlocutor único | Pedir cotización de obra (formulario B2B) |
| **Arquitectos y estudios** | ¿Respetan el diseño? ¿Qué materiales manejan? ¿Resuelven detalles? | Catálogo de materiales, terminaciones, planos/medidas | Consultar un proyecto / pedir muestras |
| **Empresas** | Oficinas y locales funcionales, en plazo | Proyectos de oficinas, proceso | Hablar con nosotros |
| **Particulares** | ¿Me hacen la cocina/placard que quiero, a medida, bien instalado? | Fotos de ambientes, proceso claro, trato cercano | WhatsApp / presupuesto |

El home habla a todos; las páginas internas se especializan (`/constructoras` para B2B, `/muebles-a-medida/[tipología]` para búsquedas concretas; ver D-015).

---

## 3. Mensajes

### Titular del hero
Ver **D-012**. Preliminar: **"Fabricamos el mobiliario de tu proyecto."**
Bajada: qué + para quién + dónde, en una línea. CTAs: **"Solicitar presupuesto"** (primario) · **"Conocé TRES D"** (secundario).

### Frases conductoras por sección (usar tal cual o como punto de partida)

- Proceso: **"Del diseño al espacio terminado."**
- Fabricación: **"Lo que ves instalado, primero se fabrica en nuestro taller."**
- Caso de estudio: **"Un proyecto. 20 departamentos. Un mismo estándar."**
- Apoyo general: **"Diseñamos, fabricamos e instalamos."**

### Tono de voz

- **Español rioplatense, voseo.** "Contanos qué necesitás", "Solicitá tu presupuesto", "Conocé el taller".
- **Concreto y seguro**, sin grandilocuencia. Frases cortas. Verbos de hacer: diseñamos, fabricamos, instalamos, resolvemos, entregamos.
- **Profesional pero cercano**: habla alguien que sabe de oficio, no un departamento de marketing.
- B2B: más datos de proceso, capacidad y plazos. B2C: más ambientes, resultado y facilidad.

### Palabras y recursos a evitar

- Superlativos vacíos: "los mejores", "calidad premium", "excelencia", "soluciones integrales", "llevamos tus sueños a la realidad".
- Títulos poéticos o abstractos ("Donde nace el hogar").
- Relleno corporativo: "somos una empresa joven y dinámica…", historia cronológica larga.
- Emojis en la interfaz. Signos de exclamación en titulares.
- Números no confirmados (años, obras, clientes) → placeholder o no se muestran.

### Extensión

- Titulares: ≤ 8 palabras. Bajadas: ≤ 25 palabras. Párrafos: ≤ 3 líneas en desktop.
- Si una sección necesita más de ~60 palabras para explicarse, le falta una imagen, no texto.

---

## 4. Referencias (Paso 0.1 · analizado 2026-09-23)

**Regla:** no se copian layouts ni estilos. Se extraen **principios** y se decide dónde aplicarlos.
Método: navegación de home y páginas internas + lectura del HTML crudo del catálogo de Latini (estructura, imágenes, headings). Los principios adoptados se numeran `R-XX` para poder citarlos en pasos posteriores; la síntesis está en §4.4.

**Lectura general:** ninguna de las dos referencias muestra **obras terminadas con fotos reales** ni casos de estudio. Latini es un proveedor de placas y servicios de corte (le habla al carpintero); Muar vende muebles RTA en caja (le habla al consumidor) y tiene una landing B2B (Casa Muar) basada en afirmaciones sin proyectos. El hueco que TRES D puede ocupar: **mostrar el oficio y la obra terminada**, no solo afirmarlos.

### 4.1 maderaslatini.com.ar
Estructura observada: nav por servicio (Placas · Paneles ranurados · Seccionadora · Pegado de filos · Pantógrafo · Contacto) → hero de texto → servicios → bloque por servicio con foto del resultado → contacto. Catálogo `/placas-con-melaminas/`: ~70 placas agrupadas en 11 **líneas** (colecciones del fabricante), cada línea con una frase de presentación y sus placas en un acordeón horizontal de imágenes que se expande al pasar el mouse; cada placa = textura a sangre + nombre + una frase evocativa. Sin espesores, formatos ni filtros.

| Qué funciona | Por qué | Principio para TRES D | Dónde se aplica |
|---|---|---|---|
| La textura de la placa ocupa toda la muestra, sin marco ni fondo de producto | La placa **es** la imagen: se evalúa color y veta sin ruido | **R-01** La muestra es la textura a sangre; la interfaz (nombre, familia) va fuera de la imagen, en mono y chica | `/materiales` grilla, home 4.6 |
| Cada placa tiene una frase que dice qué evoca ("inspirado en la piedra travertino…") | Ayuda a elegir a quien no sabe leer una muestra; humaniza un código | **R-02** Cada placa lleva una línea de uso/carácter (dónde funciona, con qué combina), además de los datos técnicos | Vista ampliada de `/materiales` (campo editable en CMS) |
| Cada colección abre con una frase que la define | Da contexto antes del detalle; ordena ~70 ítems | **R-03** Cada familia de materiales tiene una bajada editorial de una línea que aparece al filtrar por ella | `/materiales` (encabezado del filtro activo) |
| Los servicios se ilustran con foto del **resultado** (canto aplicado, pieza calada), no con íconos | La prueba es la pieza terminada; un ícono de engranaje no prueba nada | **R-04** Cada capacidad del taller = foto de la pieza o del proceso real + una frase técnica. Cero íconos para oficios | Home 4.7 Fabricación, `/fabricacion` |
| Vocabulario de oficio y medidas concretas: "cantos de 0,45 mm y 2 mm", "curvos, moldurados, calados, desbastes y perforaciones", formatos "910 × 2600 mm" | El detalle técnico transmite especialización mejor que un adjetivo | **R-05** Credibilidad por especificidad: verbos de oficio y medidas reales en mono, **solo con datos confirmados** (PH-015, PH-016) | Fabricación, ficha `P-SHEET` de proyectos y placas, `/constructoras` |
| Las capacidades productivas son ítems de navegación de primer nivel | Deja claro desde el header que hay maquinaria y taller | **R-06** "Fabricación" como ítem propio del menú, no enterrado en "Nosotros" | Header (docs/06 §3), `/fabricacion` |
| Proceso de 3 pasos dentro de la página de un producto concreto (pedido → fabricación y calidad → entrega) | Responde "¿y después qué pasa?" donde surge la duda, sin mandar a otra página | **R-07** Cada página de tipología repite un proceso resumido propio (3 pasos) con link al proceso completo | `/muebles-a-medida/[slug]` (confirma docs/06 §5) |
| H1 del home con la ciudad ("Maderas en Rosario") | Señal fuerte de SEO local | **R-08** La zona aparece en `title`, bajada del hero y H1 de `/contacto`; no hace falta forzarla en el titular del hero | Home (metadata + bajada), `/contacto`, schema `areaServed` (PH-005) |

**Qué no funciona / se descarta**

| Qué | Por qué perjudica | Qué hace TRES D en cambio |
|---|---|---|
| Barras "100 %" para pegado, retestado, refilado y pulido | Métrica decorativa: no mide nada y resta seriedad | Un número aparece solo si significa algo y está confirmado |
| Acordeón de imágenes que se abre con hover | No funciona en touch, oculta la información, las texturas son `background-image` sin `alt` y cada placa es un `h2` (~70 h2) | Grilla de botones reales con `img` + `alt`, vista ampliada accesible y jerarquía de headings correcta (docs/06 §8) |
| Catálogo sin espesores, formatos, acabado ni búsqueda/filtros | Un arquitecto no puede especificar; con 70+ ítems hay que recorrer todo | Filtros familia + tono (D-014), búsqueda, ficha técnica en vista ampliada |
| Un solo "Consultar" genérico al pie del catálogo | El contexto (qué placa) se pierde en la consulta | "Consultar por este material" con el nombre precargado en WhatsApp |
| Sellos gráficos del fabricante como encabezado de cada línea | El sistema visual del proveedor compite con el propio | Materiales presentados con el sistema visual de TRES D; marca del fabricante como dato, no como gráfica |
| Hero "Tus ideas. Nuestra madera." + "Trabajo de excelencia…" | Genérico y con superlativo vacío (§3) | Titular con objeto concreto (D-012) |

### 4.2 muar.com.ar
Estructura observada: navegación por categorías de producto con subcategorías (incluye medidas: racks 140/160/180 cm, escritorios 95/120 cm); home con carrusel comercial → categorías visuales → más vendidos (precio tachado, % OFF, cuotas, "Sin stock") → características (industria argentina, cuotas, envíos, asesoramiento) → testimonios con estrellas → WhatsApp; ficha de producto con fotos de ambiente + detalle de compartimentos + "Distribución: 2 puertas + 1 cajón + 1 nicho", sin medidas visibles; FAQ en acordeón orientado a compra online. **Casa Muar** (`/casa-muar/`): landing B2B "Amoblamientos para edificios", "aliado de estudios de arquitectura y constructoras", con "¿Por qué nosotros?" (fábrica de +2000 m², materiales premium), equipo, logos de partners y proceso en 4 pasos (planos preliminares → presupuesto con tipologías → calendario de producción → instalación) → formulario y WhatsApp. "Venta mayorista" del menú apunta al formulario genérico de contacto.

| Qué funciona | Por qué | Principio para TRES D | Dónde se aplica |
|---|---|---|---|
| Navegación por categorías clara y profunda | Se encuentra rápido lo que se busca | **R-09** Navegar por tipología (cocinas, placares…) con imagen | Home 4.5 Qué fabricamos, menú, hub `/muebles-a-medida` |
| Subcategorías por medida/situación de uso (140, 160, 180 cm; flotante) | La gente busca por su problema concreto, no por el nombre del producto | **R-10** Cada tipología explica qué resuelve en situaciones concretas (p. ej. placard de pasillo, cocina con isla) — con ejemplos reales o genéricos, nunca con obras inventadas | `/muebles-a-medida/[slug]` bloque "qué resolvemos" |
| Galería de producto que mezcla ambiente + detalle del interior (cajones, nichos) + distribución en texto | El resultado vende, el interior convence (calidad, orden, herrajes) | **R-11** Toda galería de proyecto o tipología incluye ambiente, detalle de interior/herrajes/cantos y un dato de distribución | `/proyectos/[slug]`, tipologías, home 4.9 |
| B2B con landing propia, separada del recorrido B2C, que termina en formulario | Quien compra para una obra no quiere navegar un catálogo de consumo | **R-12** Recorrido B2B autónomo: `/constructoras` sin distracciones de producto, con su propio formulario y su propio CTA en el header | `/constructoras`, header, D-010 |
| Proceso B2B en lenguaje de obra: planos → presupuesto por **tipologías de unidad** → **calendario** de producción → instalación | Habla como habla el comprador de obra; anticipa entregables | **R-13** El proceso de `/constructoras` nombra entregables de obra (planos, cómputo por tipología, cronograma, unidad modelo). El formulario B2B pide cantidad de unidades, tipologías, plazo de obra y **permite adjuntar planos** | `/constructoras` (docs/06 §6), formulario B2B (docs/09) |
| Un dato físico concreto del taller ("fábrica de +2000 m²") | Un número verificable pesa más que "maquinaria de última tecnología" | **R-14** Capacidad con números concretos (superficie de taller, máquinas, equipo de instalación) **solo si TRES D los confirma**; si no, se muestra con fotos y sin número | Fabricación, `/constructoras` (PH-015, nuevo dato a pedir en 0.3) |
| Elementos de confianza concretos y verificables | Reducen la duda antes de consultar | **R-15** Confianza por **hechos** (fabricación propia, instalación, proceso, zona), no por sellos genéricos | Franja de confianza, footer, B2B |
| FAQ en acordeón que responde objeciones de la compra | Resuelve dudas sin llamar | **R-16** FAQ por tipología y B2B con las objeciones del mueble a medida: medición, plazos, forma de pago/seña, garantía, zona, factura A. Solo respuestas reales (PH-018, PH-019) | Tipologías, `/constructoras`, `/presupuesto` |
| Footer completo y útil | Resuelve navegación secundaria y legal | **R-17** Footer con navegación, datos, CTA y legales | Footer |
| Jerarquía comercial clara | El usuario sabe qué hacer | **R-18** Un CTA principal por pantalla | Todo el sitio |
| Muar es RTA: "llega desarmado en una caja", armado por el cliente | Define por contraste el valor de TRES D | **R-19** Sin mencionar a nadie, el sitio deja claro que TRES D **mide, fabrica e instala**: el cliente no arma nada. Paso 04 "Instalamos" con foto de instalación | Proceso 4.8, bajada del hero (input para 0.2) |

**Qué no funciona / se descarta**

| Qué | Por qué perjudica | Qué hace TRES D en cambio |
|---|---|---|
| Carrusel en el hero, banners de promo, precios tachados, % OFF, cuotas como gancho | Transmiten "e-commerce barato"; el carrusel diluye el mensaje | Una imagen y un mensaje en el hero; sin precios en la v1 (D-008) |
| "¡Mejoramos cualquier presupuesto!" | Posiciona por precio y atrae al cliente que solo compara precio | Se compite por capacidad, estándar y cumplimiento. Si TRES D optimiza cortes, se cuenta como **aprovechamiento de material** en B2B (a confirmar), no como descuento |
| Casa Muar: afirmaciones sin obras (ningún proyecto nombrado ni fotografiado), logos de partners sin contexto | Promete capacidad sin demostrarla | Prueba por proyecto: caso de estudio con ficha técnica (4.9, `/proyectos/[slug]`); logos de clientes solo con permiso y junto a su obra |
| "Venta mayorista" que termina en el formulario genérico (nombre, email, teléfono, mensaje) | La consulta B2B llega sin datos de obra y hay que repreguntar todo | Formulario por intención (B2C corto / B2B con campos de obra) |
| Testimonios con cinco estrellas y emojis | Poco verificables y con tono de marketplace | Testimonios solo reales y autorizados, con nombre y obra (PH-017); si no hay, la sección no existe |
| Estados descuidados: "Sin stock" junto a "Comprar", imágenes vacías | Cada inconsistencia resta confianza | Estados vacíos, de carga y de placeholder diseñados (docs/06 §8, docs/11) |
| "Quiénes somos" con "marca de diseño joven y dinámico" | Relleno corporativo (§3) | `/nosotros` con hechos y fotos del equipo/taller (docs/06 §9) |

### 4.3 Inspiración conceptual (no hay que analizar sitios concretos)
Estudios de arquitectura contemporánea · marcas premium de mobiliario · revistas de arquitectura e interiorismo · fotografía editorial de interiores · diseño gráfico contemporáneo (grillas, tipografía grande con propósito, numeración, fichas técnicas).

### 4.4 Síntesis — dónde se aplica cada principio

| Sección / página | Principios |
|---|---|
| Header | R-06, R-12, R-18 |
| Home 4.1 Hero | R-08, R-19, R-18 |
| Home 4.5 Qué fabricamos | R-09 |
| Home 4.6 Materiales | R-01 |
| Home 4.7 Fabricación / `/fabricacion` | R-04, R-05, R-14 |
| Home 4.8 Proceso | R-19 |
| Home 4.9 Proyecto destacado / `/proyectos/[slug]` | R-11, R-05 |
| Tipologías `/muebles-a-medida/[slug]` | R-07, R-10, R-11, R-16 |
| `/constructoras` + formulario B2B | R-05, R-12, R-13, R-14, R-16 |
| `/materiales` | R-01, R-02, R-03, R-05 |
| `/contacto`, SEO local | R-08 |
| `/presupuesto` | R-16, R-18 |
| Footer | R-15, R-17 |
| Todo el sitio | R-15, R-18 |

**Inputs para el Paso 0.2** (no se deciden acá):
- Casa Muar ocupa el mismo espacio B2B ("amoblamientos para edificios", arquitectos y constructoras). El diferencial de TRES D tiene que ser demostrable: obra terminada + taller propio + instalación, no una lista de afirmaciones.
- Casa Muar también ofrece amoblar departamentos para renta temporaria (Airbnb). Vale preguntarle a TRES D si es un segmento que atiende o quiere atender antes de mencionarlo.
- Datos nuevos a pedir en 0.3: superficie del taller y equipo de instalación propio (R-14), si usan optimizador de corte, si entregan cómputo por tipología en B2B.

### 4.3 Inspiración conceptual (no hay que analizar sitios concretos)
Estudios de arquitectura contemporánea · marcas premium de mobiliario · revistas de arquitectura e interiorismo · fotografía editorial de interiores · diseño gráfico contemporáneo (grillas, tipografía grande con propósito, numeración, fichas técnicas).
