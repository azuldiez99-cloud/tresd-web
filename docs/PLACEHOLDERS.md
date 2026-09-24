# PLACEHOLDERS — Datos pendientes de TRES D

> Todo dato que el sitio muestra y que **no está confirmado** vive acá con un ID.
> En el CMS, el registro correspondiente tiene `esPlaceholder: true` (documentos) o `confirmado: false` (datos de globals). Reglas en `docs/11` §5.
> Inventario completo hecho en el Paso 0.3 (2026-09-24). Se va vaciando en el Paso 5.1. **Los IDs no se reutilizan ni se renumeran.**

**Estados:** `PH` placeholder · `PARCIAL` confirmado en parte (ver notas) · `OK` confirmado (con fuente y fecha) · `N/A` no se usará
**Prioridad:** `P1` bloquea el lanzamiento · `P2` necesario para la confianza (se puede lanzar con la sección oculta, pero pierde fuerza) · `P3` puede esperar al post-lanzamiento
**Lo aporta:** `TRES D` (dato de la empresa) · `Usuaria` (decisión o gestión de la usuaria) · `Desarrollo` (lo resuelve el desarrollo, con validación de TRES D)

---

## Qué falta pedirle a TRES D (resumen para copiar)

**P1 — sin esto no se publica**
1. Teléfono, número de WhatsApp y email comercial que van en el sitio (PH-001, PH-002, PH-003).
2. Email que recibe las consultas de los formularios, si es otro (PH-024).
3. ¿Se publica la dirección del taller? ¿Atienden al público ahí? Si sí: dirección exacta y horarios (PH-004, PH-006).
4. Localidades donde trabajan hoy, en una lista (PH-005).
5. Logo en SVG, versión clara y oscura (PH-021).
6. Razón social y CUIT, para la política de privacidad (PH-020).
7. El catálogo real de placas con las que trabajan: proveedor o marca, nombres, espesores y formatos, y si se pueden usar las imágenes del fabricante (PH-016, PH-037).

**P2 — para que el sitio convenza**
8. Fotos del edificio de 85 departamentos, **aunque sean de celular**, y si se puede volver a fotografiar alguna unidad. Nombre de la obra, localidad, año y si autorizan nombrar a la constructora (PH-013, PH-014).
9. Qué máquinas están operativas **hoy** en el taller y fotos del taller trabajando (PH-015).
10. Si la instalación la hace equipo propio o tercerizado (PH-027).
11. Plazos típicos: de la consulta al presupuesto, de la seña a la instalación (una cocina, un placard) y, en obra, por etapa o por unidad (PH-019, PH-023).
12. Garantía que ofrecen: qué cubre y por cuánto tiempo (PH-018).
13. ¿Van a medir a la casa u obra? ¿Tiene costo? ¿Entregan render o plano antes de fabricar? (PH-029, PH-030).
14. Formas de pago que se pueden publicar (seña, cuotas y con qué recargo) (PH-028).
15. Otros 2–3 proyectos terminados con fotos (casas, oficinas) para `/proyectos` (PH-034).
16. En qué año empezó TRES D y quiénes están al frente, con foto si aceptan (PH-011, PH-025).
17. Validar dos frases del sitio: "Resolvemos los encuentros, cantos y herrajes en taller, no en obra" y "Diseñamos según cómo trabaja tu equipo" (PH-043).

**P3 — puede esperar**
18. Instagram y otras redes (PH-007, PH-008), perfil de Google Business (PH-009).
19. Testimonios reales con permiso (PH-017) y logos de clientes autorizados (PH-036).
20. Superficie del taller, uso de optimizador de corte, si entregan cómputo por tipología en obras, si dan muestras de material a estudios, herrajes que usan (PH-026, PH-032, PH-031, PH-033).

**Decisiones de la usuaria (no de TRES D):** dominio (PH-010), hosting (PH-040, D-013), cuentas de email transaccional y analytics (PH-041).

---

## Datos confirmados

| Dato | Valor | Fuente · fecha |
|---|---|---|
| Nombre comercial | TRES D AMOBLAMIENTOS | Brief · 2026-09-23 |
| Ciudad del taller | Neuquén, Argentina | Contexto de marketing TRES D · 2026-09-23 |
| Qué hace | Diseña, fabrica en taller propio e instala mobiliario a medida y modular en melamina/placas | Brief + contexto de marketing · 2026-09-23 |
| Productos | Cocinas, bajo mesadas, alacenas, placares, dormitorios, living, escritorios, oficinas, muebles a medida | Contexto de marketing · 2026-09-23 |
| Trabajos complementarios que coordina | Colocación de mesadas, pintura, paredes, conexiones de agua | Contexto de marketing · 2026-09-23 |
| Caso multi-unidad: tamaño y alcance | 85 departamentos · cocinas, vanitorys, placares y parte del equipamiento de oficinas · cliente: una constructora | Usuaria · 2026-09-24 |
| Alquiler temporario (Airbnb) | No se ofrece por ahora | Usuaria · 2026-09-24 |
| Maquinaria nueva (seccionadora HOLD HP330G, CNC de perforado HOLD HB61J, autoelevador) | **Proyecto, no operativa**: no se muestra como capacidad actual | Contexto de marketing · 2026-09-23 |
| Capacidad en metros lineales/año | Existe, pero **no se publica** (docs/01 §3.6) | Paso 0.2 |

---

## Registro

### A. Contacto y ubicación

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-001 | Teléfono | Footer, contacto, schema | PH | P1 | TRES D | `+54 9 299 000-0000` | No publicar en schema mientras sea PH |
| PH-002 | WhatsApp (número) | CTA flotante, todos los links `wa.me` | PH | P1 | TRES D | `5492990000000` | Formato internacional sin `+`. ¿Es el mismo que el teléfono? |
| PH-003 | Email comercial | Footer, contacto, schema | PH | P1 | TRES D | `contacto@ejemplo.com` | Ideal: con el dominio propio (PH-010) |
| PH-024 | Email que recibe las consultas | Notificación de formularios (`CONTACT_NOTIFY_EMAIL`) | PH | P1 | TRES D | — | Puede ser el mismo que PH-003. Alguien tiene que leerlo todos los días |
| PH-004 | Dirección del taller / showroom | Contacto, schema `address`, mapa | PH | P1 | TRES D | "Neuquén, Argentina" | Si no atienden al público, se publica solo la zona (schema de negocio con área de servicio, sin `address` exacta). Incluye coordenadas y link de Google Maps |
| PH-005 | Zona de trabajo | Bajada del hero, SEO local, schema `areaServed` | PH | P1 | TRES D | "Neuquén y Alto Valle" | Fuente actual: "Neuquén y zona de influencia". Pedir la lista de localidades. No afirmar alcance nacional |
| PH-006 | Horarios de atención | Contacto, schema | PH | P2 | TRES D | — | Solo si hay atención al público o horario de respuesta |
| PH-023 | Plazo de respuesta a consultas | Éxito del formulario, `/presupuesto` (docs/09 §4.1) | PH | P2 | TRES D | — | Solo publicar un plazo que se pueda cumplir siempre |
| PH-009 | Perfil de Google Business | Contacto, schema `hasMap`/`sameAs` | PH | P3 | TRES D / Usuaria | — | Si no existe, conviene crearlo (SEO local) |

### B. Marca y redes

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-021 | Logo en SVG (positivo y negativo) | Header, footer, OG, favicon | PH | P1 | TRES D | Wordmark de texto provisorio | Está en Drive → carpeta `tresd/Logos`; pedir SVG. El favicon se deriva del logo (Desarrollo) |
| PH-007 | Instagram (URL) | Footer, schema `sameAs` | PH | P3 | TRES D | — | |
| PH-008 | Otras redes (Facebook, LinkedIn…) | Footer, schema | PH | P3 | TRES D | — | LinkedIn relevante para B2B |

### C. Empresa y legales

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-020 | Razón social y CUIT | Footer, política de privacidad | PH | P1 | TRES D | — | Responsable del tratamiento de los datos de los formularios |
| PH-042 | Política de privacidad y términos | `/politica-de-privacidad`, `/terminos`, consentimiento de formularios | PH | P1 | Desarrollo (borrador) · TRES D (valida) | — | Borrador basado en la Ley 25.326. **Recomendado:** revisión de un profesional antes de publicar |
| PH-011 | Año de inicio de TRES D | Quiénes somos, `/nosotros` | PH | P2 | TRES D | — | Se pide el **año**, no "años de experiencia", así el número se calcula solo. No mostrar hasta confirmar |
| PH-025 | Quiénes están al frente (nombres, roles, fotos) y cómo empezó (2–3 frases) | `/nosotros`, Quiénes somos | PH | P2 | TRES D | — | Fotos solo con autorización. Sin historia cronológica larga (docs/01 §3.8) |
| PH-012 | Cantidad de proyectos / unidades amobladas | Experiencia | PH | P3 | TRES D | — | No mostrar número hasta confirmar. El caso de 85 departamentos ya funciona como prueba |

### D. Operación, capacidad y condiciones

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-015 | Maquinaria operativa hoy + fotos/video del taller | Fabricación, `/fabricacion` | PH | P2 | TRES D | Placeholder técnico | La maquinaria nueva es proyecto: **no se muestra** hasta que funcione. Sin fotos reales, la sección no se publica con imágenes generadas de máquinas (docs/11 §4.5) |
| PH-027 | Instalación: ¿equipo propio o tercerizado? | Proceso paso 04, `/constructoras`, FAQ | PH | P2 | TRES D | — | Cambia el copy ("nuestro equipo instala" vs. "instalamos") |
| PH-019 | Plazos típicos (B2C por tipología; B2B por etapa/unidad) | Proceso, `/constructoras`, FAQ | PH | P2 | TRES D | — | Rangos, no promesas exactas |
| PH-018 | Garantía ofrecida | Confianza, FAQ | PH | P2 | TRES D | — | Qué cubre y cuánto dura |
| PH-028 | Formas de pago publicables | FAQ, `/presupuesto` | PH | P2 | TRES D | — | Seña, transferencia, cuotas. Si hay cuotas con recargo, decirlo claro; nunca como gancho (docs/01 §3.5) |
| PH-029 | Medición en casa/obra: ¿la hacen? ¿Tiene costo? | Proceso paso 01–02, FAQ, tipologías | PH | P2 | TRES D | — | Objeción clave del particular ("¿y si la medida está mal?") |
| PH-030 | ¿Entregan render o plano antes de fabricar? | Proceso paso 02, estudios, FAQ | PH | P2 | TRES D | — | Si sí, es una prueba fuerte: pedir ejemplos de renders |
| PH-043 | Validar apoyos de docs/01 §3.3 (arquitectos y empresas) | Home Servicios, landings | PH | P2 | TRES D | — | Se usan solo después del OK de TRES D |
| PH-026 | Superficie del taller (m²) | Fabricación, `/constructoras` | PH | P3 | TRES D | — | Solo si el número suma (R-14) |
| PH-032 | Optimizador de corte / cómputo por tipología en obras | `/constructoras` | PH | P3 | TRES D | — | Si existen, son argumentos B2B concretos |
| PH-031 | ¿Entregan muestras de material a estudios? | Arquitectos, `/materiales` | PH | P3 | TRES D | — | No prometer "pedí muestras" hasta confirmar |
| PH-033 | Herrajes que usan (tipo o marca; cierre suave, etc.) | Detalle de terminaciones, arquitectos | PH | P3 | TRES D | — | Marcas solo si TRES D las confirma |

### E. Proyectos, fotos y prueba social

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-013 | Caso multi-unidad: nombre, localidad, año, constructora | Proyecto destacado, `/proyectos/...`, `/constructoras` | PARCIAL | P2 | TRES D | "Edificio residencial · 85 unidades" | **OK (usuaria, 2026-09-24):** 85 departamentos; cocinas, vanitorys, placares y parte del equipamiento de oficinas. Falta el resto. Pedir permiso para nombrar a la constructora |
| PH-014 | Fotos reales de obras (incluido el caso de 85 departamentos) | Todo el sitio | PH | P2 | TRES D | Imágenes generadas con aviso "Imágenes ilustrativas" | Sirven fotos de celular del caso (se editan) o una nueva sesión en alguna unidad. Guía de tomas en docs/11 §7 |
| PH-034 | Otros proyectos terminados (2–3) con datos básicos y fotos | `/proyectos`, Experiencia, tipologías | PH | P2 | TRES D | 3 proyectos de ejemplo con `esPlaceholder` | Tipo, localidad aproximada, alcance, fotos. Sin fotos, el proyecto no se publica |
| PH-038 | Fotos del equipo | `/nosotros` | PH | P2 | TRES D | Placeholder técnico | Con autorización de cada persona |
| PH-017 | Testimonios de clientes que autorizan ser mencionados | Confianza | PH | P3 | TRES D | — | No inventar. Si no hay, la sección no se muestra |
| PH-036 | Logos de clientes autorizados | `/constructoras` | PH | P3 | TRES D | — | Solo con permiso y junto a su obra (docs/01 §4.2) |
| PH-039 | Video del taller o del caso | Fabricación, caso de estudio | PH | P3 | TRES D | Poster "Video próximamente" | Opcional (docs/11 §3) |

### F. Catálogo de materiales

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-016 | Catálogo de placas (proveedor/marca, nombres, códigos, espesores, formatos, acabados) | `/materiales`, home 4.6, tipologías | PH | P1 | TRES D | Nombres genéricos ("Madera clara 01") | **No usar nombres comerciales reales hasta confirmar.** Si no está al lanzar, `/materiales` no se publica y el home oculta el adelanto |
| PH-037 | Imágenes de textura de cada placa y permiso de uso | `/materiales` | PH | P1 | TRES D | Texturas genéricas | Si son del fabricante, confirmar que se pueden usar. Alternativa: fotografiar las muestras (docs/11 §7) |
| PH-044 | Descripción de uso por placa (una línea, R-02) | Vista ampliada de `/materiales` | PH | P3 | Desarrollo (borrador) · TRES D (valida) | — | Se puede redactar a partir del catálogo real |

### G. Infraestructura y cuentas

| ID | Dato | Dónde se usa | Estado | Prio | Lo aporta | Valor provisorio | Notas |
|---|---|---|---|---|---|---|---|
| PH-010 | Dominio del sitio (y acceso al DNS) | Canonical, OG, sitemap, email | PH | P1 | Usuaria | `https://tresd.example` | ¿Ya existe un dominio? ¿Quién lo administra? |
| PH-040 | Hosting | Deploy (Paso 4.7) | PH | P1 | Usuaria | — | Ver D-013 (Vercel Pro vs. VPS). La usuaria decide más adelante |
| PH-041 | Cuentas: email transaccional (Resend), analytics, Search Console, Turnstile | Formularios, medición (Paso 4.7) | PH | P1 | Usuaria | — | Se crean con el dominio definido. Analytics: elegir GA4 o una alternativa sin cookies (docs/08 §7) |

---

## No aplica (v1)

| ID | Dato | Motivo |
|---|---|---|
| PH-022 | Servicio de amoblamiento para alquiler temporario | N/A: TRES D no lo ofrece por ahora (usuaria, 2026-09-24). Se reabre si cambia |
| PH-035 | Precios, stock y datos de productos estándar | N/A en la v1: sin tienda (D-008). Vuelve en la Fase 5 |
