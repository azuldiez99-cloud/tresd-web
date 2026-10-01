# PLACEHOLDERS — Datos pendientes de TRES D

> Todo dato que el sitio muestra y que **no está confirmado** vive acá con un ID.
> En el CMS, el registro correspondiente tiene `esPlaceholder: true` (documentos) o `confirmado: false` (datos de globals). Reglas en `docs/11` §5.
> Inventario completo hecho en el Paso 0.3 (2026-09-24). Se va vaciando en el Paso 5.1. **Los IDs no se reutilizan ni se renumeran.**

**Estados:** `PH` placeholder · `PARCIAL` confirmado en parte (ver notas) · `OK` confirmado (con fuente y fecha) · `N/A` no se usará
**Prioridad:** `P1` bloquea el lanzamiento · `P2` necesario para la confianza (se puede lanzar con la sección oculta, pero pierde fuerza) · `P3` puede esperar al post-lanzamiento
**Lo aporta:** `TRES D` (dato de la empresa) · `Usuaria` (decisión o gestión de la usuaria) · `Desarrollo` (lo resuelve el desarrollo, con validación de TRES D)

---

## Qué falta pedirle a TRES D (resumen para copiar)

> Actualizado el 2026-10-01 (servicio de taller, D-050). Las respuestas ya recibidas están en el registro.

**P1 — sin esto no se publica**
1. WhatsApp: ¿es el mismo número que el teléfono (299 595-8060)? (PH-002)
2. Emails: el comercial que se publica y el que recibe las consultas, si es otro (PH-003, PH-024).
3. Dirección: la forma exacta para Google Maps ("Pellegrini 1367, esquina Maitén, Plottier": ¿el número es sobre Pellegrini?) y si atienden al público en el taller (PH-004).
4. Zona: ¿la lista de Río Negro está completa (Cipolletti, Roca, Catriel, Allen)? ¿Sirve "Neuquén y Río Negro" como resumen? (PH-005)
5. Logo **vectorial** (AI, PDF o EPS) o el nombre de la tipografía del logo, y si hay un **isotipo** para el ícono de la pestaña (PH-021).
6. Placas: qué líneas y colores de Faplac trabajan, con qué espesores y formatos, y si se pueden usar las imágenes de Faplac (o fotografiamos sus muestras) (PH-016, PH-037).
7. Política de privacidad: leer el borrador en `/politica-de-privacidad` y confirmarlo o corregirlo (PH-042).

**P2 — para que el sitio convenza**
8. Fotos del edificio de 85 departamentos (sirven de celular) y sus datos: nombre de la obra, localidad, año y si autorizan nombrar a la constructora (PH-013, PH-014).
9. Fotos del taller trabajando: seccionadora, CNC, pegadora de cantos, armado, instalación (PH-015).
10. Otros 2–3 proyectos terminados con fotos, tipo, localidad aproximada y alcance (PH-034).
11. Plazos típicos (una cocina, un placard; en obra, por etapa o por unidad) y plazo de respuesta a consultas (PH-019, PH-023).
12. Año de inicio, quiénes están al frente (con foto si aceptan) y 2–3 frases de cómo empezaron (PH-011, PH-025, PH-038).
13. Obras: ¿hacen unidad modelo antes de producir? ¿Entregan cronograma de producción e instalación? (PH-045)
14. Horarios de atención, si hay atención al público (PH-006).
15. Servicio de taller: plazos de presupuesto y de fabricación; espesores de canto y si las medidas del despiece van con el canto incluido; formatos de archivo del despiece; retiro en el taller y envío (zona y costo) (PH-048 a PH-051).

**P3 — puede esperar**
16. Revisar las 3 guías de `/guias` (medidas y recomendaciones) (PH-046).
17. Otras redes (Facebook, LinkedIn) y perfil de Google Business (PH-008, PH-009).
18. Testimonios reales con permiso y logos de clientes autorizados (PH-017, PH-036).
19. Superficie del taller, si usan optimizador de corte y cantidad de proyectos o unidades (PH-026, PH-032, PH-012).
20. Video del taller o del caso, si existe (PH-039).
21. Servicio de taller: precios, si quieren publicar alguna referencia (PH-047).

**Decisiones de la usuaria (no de TRES D):** dominio (PH-010), hosting (PH-040, D-013), cuentas de email transaccional, anti-spam, analytics y Search Console (PH-041). Si en algún momento quieren vender piezas estándar: `docs/EVALUACION-TIENDA.md`.

---

## Datos confirmados

| Dato | Valor | Fuente · fecha |
|---|---|---|
| Nombre comercial | TRES D AMOBLAMIENTOS | Brief · 2026-09-23 |
| Titular | Emanuel Fabián Diez · CUIT 23-39458948-9 | Usuaria · 2026-09-24 (PH-020) |
| Taller | Plottier, provincia de Neuquén | Usuaria · 2026-09-24 (PH-004) |
| Qué hace | Diseña, fabrica en taller propio e instala mobiliario a medida y modular en melamina/placas | Brief + contexto de marketing · 2026-09-23 |
| Productos | Cocinas, bajo mesadas, alacenas, placares, dormitorios, living, baños/vanitorys, escritorios, oficinas, muebles a medida | Contexto de marketing · 2026-09-23 + usuaria · 2026-09-24 |
| Maquinaria operativa | Seccionadora · CNC · pegadora de cantos · perforadora · lijadoras · compresores | Usuaria · 2026-09-24 (PH-015). **Reemplaza** lo que decía el contexto de marketing (maquinaria "en proyecto") |
| Instalación | Con equipo propio | Usuaria · 2026-09-24 (PH-027) |
| Medición | La hace TRES D, sin costo | Usuaria · 2026-09-24 (PH-029) |
| Render antes de fabricar | Sí, se entrega render | Usuaria · 2026-09-24 (PH-030) |
| Materiales | Placas **Faplac** (catálogos en `images/`, fuera del repo) | Usuaria · 2026-09-24 (PH-016) |
| Herrajes | Häfele y Grupo Euro | Usuaria · 2026-09-24 (PH-033) |
| Nombrar las marcas en el sitio | Faplac, Häfele y Grupo Euro se pueden nombrar como argumento (landing `/arquitectos`, Paso 5.6) | Usuaria · 2026-09-27 |
| Muestras de material | Sí, tienen muestras | Usuaria · 2026-09-24 (PH-031) |
| Cómputo por tipología en obras | Sí: detalle de cuánto mobiliario lleva cada tipo de unidad o modelo de ambiente (no incluye el detalle de materiales) | Usuaria · 2026-09-24 (PH-032) |
| Formas de pago | Seña · tarjeta de crédito sin interés · e-check · contado | Usuaria · 2026-09-24 (PH-028) |
| Trabajos complementarios que coordina | Colocación de mesadas, pintura, paredes, conexiones de agua | Contexto de marketing · 2026-09-23 |
| Caso multi-unidad: tamaño y alcance | 85 departamentos · cocinas, vanitorys, placares y parte del equipamiento de oficinas · cliente: una constructora | Usuaria · 2026-09-24 |
| Frases de apoyo de docs/01 §3.3 | Validadas | Usuaria · 2026-09-24 (PH-043) |
| Instagram | @tresdamoblamientos | Usuaria · 2026-09-24 (PH-007) |
| Alquiler temporario (Airbnb) | No se ofrece por ahora | Usuaria · 2026-09-24 |
| Capacidad en metros lineales/año | Existe, pero **no se publica** (docs/01 §3.6) | Paso 0.2 |
| Servicio de taller | Corte, pegado de canto, mecanizado CNC y perforado múltiple para carpinteros y profesionales que mandan su despiece; CNC y perforadora múltiple operativas | Usuaria · 2026-10-01 (D-050) |
| Material del servicio de taller | Solo placas del catálogo de TRES D | Usuaria · 2026-10-01 |
| Pedido mínimo del servicio de taller | No hay | Usuaria · 2026-10-01 |

### Textos confirmados

**Garantía (PH-018)** — texto de TRES D, 2026-09-24. Se usa en la FAQ; se puede editar el estilo, no el alcance:
> Todos nuestros muebles cuentan con la garantía legal correspondiente y el respaldo de TRES D frente a defectos de fabricación e instalación. La garantía cubre fallas atribuibles a la fabricación, los materiales o la instalación realizada por nuestro equipo, de acuerdo con las condiciones establecidas en cada presupuesto y comprobante de compra. No cubre, por ejemplo: golpes o roturas producidas por el usuario; uso inadecuado; modificaciones o reparaciones realizadas por terceros; daños producidos por humedad, filtraciones o condiciones del ambiente ajenas al producto; desgaste normal de determinados componentes.

**Zona de trabajo (PH-005)** — lista de TRES D, 2026-09-24:
- **Neuquén:** Plottier, Neuquén Capital, Senillosa, Centenario, Zapala, Caviahue, Copahue, Las Ovejas, Añelo, Rincón de los Sauces, Loncopué.
- **Río Negro:** Cipolletti, General Roca, Catriel, Allen (a confirmar si falta alguna).

---

## Registro

### A. Contacto y ubicación

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-001 | Teléfono | Footer, contacto, schema | OK | P1 | TRES D | `299 595-8060` · `tel:+5492995958060` | Usuaria, 2026-09-24 |
| PH-002 | WhatsApp (número) | CTA flotante, todos los links `wa.me` | PH | P1 | TRES D | `5492995958060` (supuesto) | Se asume el mismo número que el teléfono hasta que lo confirmen |
| PH-003 | Email comercial | Footer, contacto, schema | PH | P1 | TRES D | `contacto@ejemplo.com` | Ideal: con el dominio propio (PH-010) |
| PH-024 | Email que recibe las consultas | Notificación de formularios (`CONTACT_NOTIFY_EMAIL`) | PH | P1 | TRES D | — | Puede ser el mismo que PH-003. Alguien tiene que leerlo todos los días |
| PH-004 | Dirección del taller | Contacto, schema `address`, mapa | PARCIAL | P1 | TRES D | "Pellegrini y Maitén 1367, Plottier, Neuquén" | Usuaria, 2026-09-24. Falta: forma exacta para Google Maps (¿número sobre Pellegrini o sobre Maitén?), coordenadas y si atienden al público. Si no atienden, se publica solo la localidad y la zona. El mapa estático de la sección Contacto (Contacto → Mapa estático + link de Google Maps confirmado) espera este dato: sin él no se muestra |
| PH-005 | Zona de trabajo | Bajada del hero, `/contacto`, SEO local, schema `areaServed` | PARCIAL | P1 | TRES D | Lista completa en "Textos confirmados" · frase corta propuesta: "Neuquén y Río Negro" | Lista OK (usuaria, 2026-09-24). Falta confirmar si la lista de Río Negro está completa y validar la frase corta. No incluye toda la provincia: el detalle va en `/contacto` y schema |
| PH-006 | Horarios de atención | Contacto, schema | PH | P2 | TRES D | — | Solo si hay atención al público o horario de respuesta |
| PH-023 | Plazo de respuesta a consultas | Éxito del formulario, `/presupuesto` (docs/09 §4.1) | PH | P2 | TRES D | — | Solo publicar un plazo que se pueda cumplir siempre |
| PH-009 | Perfil de Google Business | Contacto, schema `hasMap`/`sameAs` | PH | P3 | TRES D / Usuaria | — | Si no existe, conviene crearlo (SEO local), con la dirección de PH-004 |

### B. Marca y redes

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-021 | Logo vectorial (positivo y negativo) | Header, footer, OG, favicon | PARCIAL | P1 | TRES D | `images/Logo_claro.svg` (carbón, fondo transparente) · `images/Logo_oscuro.svg` (crema sobre carbón) | Recibidos 2026-09-24, pero son **PNG de ~1190 px dentro de un SVG** (60–100 KB, no escalan como vector). Sirven de provisorios. Pedir el original vectorial o el nombre de la tipografía (grotesca extendida) para reconstruirlo. Plan B: vectorizarlo en el Paso 1.2 |
| PH-007 | Instagram | Footer, schema `sameAs` | OK | P3 | TRES D | `https://www.instagram.com/tresdamoblamientos/` | Usuaria, 2026-09-24 |
| PH-008 | Otras redes (Facebook, LinkedIn…) | Footer, schema | PH | P3 | TRES D | — | LinkedIn relevante para B2B |

### C. Empresa y legales

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-020 | Razón social y CUIT | Footer, política de privacidad | OK | P1 | TRES D | Emanuel Fabián Diez · CUIT 23-39458948-9 | Usuaria, 2026-09-24. Persona humana: figura como responsable del tratamiento de datos |
| PH-042 | Política de privacidad | `/politica-de-privacidad`, consentimiento de formularios (términos: Fase 5, con la tienda) | PH | P1 | Desarrollo (borrador) · TRES D (valida) | — | Borrador basado en la Ley 25.326. **Recomendado:** revisión de un profesional antes de publicar |
| PH-011 | Año de inicio de TRES D | Quiénes somos, `/nosotros` | PH | P2 | TRES D | — | Se pide el **año**, no "años de experiencia", así el número se calcula solo. No mostrar hasta confirmar |
| PH-025 | Quiénes están al frente (nombres, roles, fotos) y cómo empezó (2–3 frases) | `/nosotros`, Quiénes somos | PH | P2 | TRES D | — | Fotos solo con autorización. Sin historia cronológica larga (docs/01 §3.8) |
| PH-012 | Cantidad de proyectos / unidades amobladas | Experiencia | PH | P3 | TRES D | — | No mostrar número hasta confirmar. El caso de 85 departamentos ya funciona como prueba |

### D. Operación, capacidad y condiciones

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-015 | Maquinaria operativa + fotos/video del taller | Fabricación, `/fabricacion`, `/servicio-de-taller` | PARCIAL | P2 | TRES D | Máquinas: ver "Datos confirmados" | Maquinaria OK (usuaria, 2026-09-24). Faltan fotos: sin fotos reales, la sección no usa imágenes generadas de máquinas (docs/11 §4.5) |
| PH-027 | Instalación: equipo propio o tercerizado | Proceso paso 04, `/constructoras`, FAQ | OK | P2 | TRES D | Equipo propio | Usuaria, 2026-09-24. Copy: "la instala nuestro equipo" |
| PH-019 | Plazos típicos (B2C por tipología; B2B por etapa/unidad) | Proceso, `/constructoras`, FAQ | PH | P2 | TRES D | — | Rangos, no promesas exactas |
| PH-018 | Garantía ofrecida | Confianza, FAQ | PARCIAL | P2 | TRES D | Texto en "Textos confirmados" | Alcance y exclusiones OK (usuaria, 2026-09-24). No indica duración: se remite a la garantía legal y a cada presupuesto. No se inventa un plazo |
| PH-028 | Formas de pago publicables | FAQ, `/presupuesto` | OK | P2 | TRES D | Seña · tarjeta de crédito sin interés · e-check · contado | Usuaria, 2026-09-24. Se informa en la FAQ, nunca como gancho (docs/01 §3.5) |
| PH-029 | Medición en casa/obra | Proceso paso 01–02, FAQ, tipologías | OK | P2 | TRES D | La hace TRES D, sin costo | Usuaria, 2026-09-24 |
| PH-030 | Render antes de fabricar | Proceso paso 02, estudios, FAQ | OK | P2 | TRES D | Sí | Usuaria, 2026-09-24. Pedir 2–3 renders de ejemplo para mostrar "render vs. resultado" |
| PH-043 | Validar apoyos de docs/01 §3.3 (arquitectos y empresas) | Home Servicios, landings | OK | P2 | TRES D | Validados | Usuaria, 2026-09-24 |
| PH-026 | Superficie del taller (m²) | Fabricación, `/constructoras` | PH | P3 | TRES D | — | Solo si el número suma (R-14) |
| PH-032 | Optimizador de corte / cómputo por tipología en obras | `/constructoras` | PARCIAL | P3 | TRES D | Cómputo por tipología: sí | Usuaria, 2026-09-24: cómputo del mobiliario por tipo de unidad, sin detalle de materiales. Falta: optimizador de corte |
| PH-031 | Muestras de material | Arquitectos, `/materiales` | OK | P3 | TRES D | Sí | Usuaria, 2026-09-24. Habilita "Pedí muestras" |
| PH-033 | Herrajes que usan | Detalle de terminaciones, arquitectos | OK | P3 | TRES D | Häfele · Grupo Euro | Usuaria, 2026-09-24 |
| PH-047 | Servicio de taller: precios (por placa, por corte, por metro de canto, por perforación…) | `/servicio-de-taller` (FAQ futura), respuestas por WhatsApp | PH | P3 | TRES D | — | Paso 5.7 (D-050). La página no muestra precios: se presupuesta cada despiece. Si deciden publicar una referencia, se suma desde /admin |
| PH-048 | Servicio de taller: plazos de presupuesto y de fabricación | `/servicio-de-taller` (Proceso, "qué sigue" del formulario) | PH | P2 | TRES D | — | Paso 5.7. El texto no promete plazos. Rangos, no promesas exactas |
| PH-049 | Servicio de taller: espesores de canto que pegan (y si las medidas del despiece van con el canto incluido) | `/servicio-de-taller` (Qué necesitamos de vos, despiece de ejemplo) | PH | P2 | TRES D | — | Paso 5.7. El despiece de ejemplo solo dice qué lados llevan canto. La segunda pregunta define cómo tiene que medir el carpintero |
| PH-050 | Servicio de taller: formatos de archivo del despiece con los que trabajan | `/servicio-de-taller` (ítem "El archivo": "(a definir por TRES D)"), ayuda del adjunto | PH | P2 | TRES D | El formulario acepta PDF, JPG, PNG, DWG, DXF, Excel y CSV | Paso 5.7. Al confirmar: reemplazar el texto del ítem en /admin y, si hace falta, ajustar la lista de adjuntos (desarrollo) |
| PH-051 | Servicio de taller: retiro y envío (dónde se retira, zona y costo del envío) | `/servicio-de-taller` (paso 4 del Proceso, opción del formulario) | PH | P2 | TRES D | Opciones "Retiro en el taller" y "Envío" en el formulario | Paso 5.7. El texto no afirma zona ni costo del envío. Si no hacen envíos, se saca la opción (desarrollo) y se ajusta el paso 4 en /admin |

### E. Proyectos, fotos y prueba social

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-013 | Caso multi-unidad: nombre, localidad, año, constructora | Proyecto destacado, `/proyectos/...`, `/constructoras` | PARCIAL | P2 | TRES D | "Edificio residencial · 85 unidades" | **OK (usuaria, 2026-09-24):** 85 departamentos; cocinas, vanitorys, placares y parte del equipamiento de oficinas. Falta el resto. Pedir permiso para nombrar a la constructora |
| PH-014 | Fotos reales de obras (incluido el caso de 85 departamentos) | Todo el sitio | PH | P2 | TRES D | Imágenes generadas con aviso "Imágenes ilustrativas" | Sirven fotos de celular del caso (se editan) o una nueva sesión en alguna unidad. Guía de tomas en docs/11 §7 |
| PH-034 | Otros proyectos terminados (2–3) con datos básicos y fotos | `/proyectos`, Experiencia, tipologías | PH | P2 | TRES D | 3 proyectos de ejemplo con `esPlaceholder` | Tipo, localidad aproximada, alcance, fotos. Sin fotos, el proyecto no se publica |
| PH-038 | Fotos del equipo | `/nosotros` | PH | P2 | TRES D | Placeholder técnico | Con autorización de cada persona |
| PH-017 | Testimonios de clientes que autorizan ser mencionados | Confianza | PH | P3 | TRES D | — | No inventar. Si no hay, la sección no se muestra |
| PH-036 | Logos de clientes autorizados | `/constructoras` | PH | P3 | TRES D | — | Solo con permiso y junto a su obra (docs/01 §4.2) |
| PH-039 | Video del taller o del caso | Fabricación, caso de estudio | PH | P3 | TRES D | Poster "Video próximamente" | Opcional (docs/11 §3) |
| PH-046 | Contenido de las guías: medidas de referencia (placares, cocinas), espesores y cantos habituales, recomendaciones de placas para humedad | `/guias` y sus 3 guías, sección "Para leer antes de decidir" de cocinas, placares, baños y dormitorios | PH | P3 | Desarrollo (borrador) · TRES D (valida) | Valores de referencia del rubro, sin datos de TRES D | Paso 5.4 (D-043). Al validar: cargar "Revisada el", destildar "Contenido de ejemplo" (entra al sitemap y al schema `Article`) y ajustar cualquier medida con la que no trabajen |

### F. Catálogo de materiales

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-016 | Catálogo de placas (líneas, nombres, códigos, espesores, formatos, acabados) | `/materiales`, home 4.6, tipologías | PARCIAL | P1 | TRES D | Marca: Faplac | Cargado el Catálogo Faplac 2026 (56 placas, `faplac-web/`, D-047), 2026-09-27. Falta: confirmar que trabajan todas esas líneas, y espesores y formatos |
| PH-037 | Imágenes de textura de cada placa y permiso de uso | `/materiales` | PARCIAL | P1 | TRES D | Fotos del catálogo Faplac 2026 (chicas, ≈ 400 × 200 px); 7 unicolores con muestra de color generada | Confirmar el permiso para usar las fotos de Faplac (con Faplac o con el distribuidor) y reemplazarlas por las oficiales de 1200 × 1200 con el mismo nombre en `faplac-web/imagenes/` (D-047). Alternativa: fotografiar las muestras propias (PH-031) |
| PH-044 | Descripción de uso por placa (una línea, R-02) | Vista ampliada de `/materiales` | PARCIAL | P3 | Desarrollo (borrador) · TRES D (valida) | Primera oración de la ficha de `faplac-web/placas-faplac.json` | Cargada para las 56 placas (D-047); TRES D la revisa |

### G. Infraestructura y cuentas

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor | Notas |
|---|---|---|---|---|---|---|---|
| PH-010 | Dominio del sitio (y acceso al DNS) | Canonical, OG, sitemap, email | PH | P1 | Usuaria | `https://tresd.example` | ¿Ya existe un dominio? ¿Quién lo administra? |
| PH-040 | Hosting | Deploy (Paso 4.7) | PH | P1 | Usuaria | — | Ver D-013 (Vercel Pro vs. VPS). La usuaria decide más adelante |
| PH-041 | Cuentas: email transaccional (Resend), analytics, Search Console, Turnstile | Formularios, medición (Paso 4.7) | PH | P1 | Usuaria | — | Se crean con el dominio definido. Analytics: elegir GA4 o una alternativa sin cookies (docs/08 §7) |
| PH-045 | Proceso de obra: ¿hacen unidad modelo (prototipo) antes de producir? ¿Entregan cronograma de producción e instalación? | `/constructoras` ("Cómo trabajamos con obras"), R-13 | PH | P2 | TRES D | — | Paso 3.2: el proceso publicado solo nombra lo confirmado (relevamiento, cómputo por tipología, fabricación, instalación propia, coordinación). Si confirman, se suman los pasos desde /admin |

---

## No aplica (v1)

| ID | Dato | Motivo |
|---|---|---|
| PH-022 | Servicio de amoblamiento para alquiler temporario | N/A: TRES D no lo ofrece por ahora (usuaria, 2026-09-24). Se reabre si cambia |
| PH-035 | Precios, stock y datos de productos estándar | N/A en la v1: sin tienda (D-008). Vuelve en la Fase 5 |
