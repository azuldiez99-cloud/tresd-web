# 09 — Conversión (CRO)

> Leer para: CTAs, formularios, WhatsApp, elementos de confianza y recorrido del usuario.
> La web tiene que **vender**, no solo verse bien. Pero sin saturar de botones.
> Canal principal: **D-010** (WhatsApp + formulario de presupuesto).

---

## 1. Recorrido objetivo (quien llega desde Google)

| Etapa | Pregunta del usuario | Lo responde |
|---|---|---|
| 1. Entender | ¿Qué hacen? ¿Es para mí? | Hero (titular + bajada), header |
| 2. Ver ejemplos | ¿Hacen cosas como la que quiero? | Qué fabricamos, Experiencia, proyectos |
| 3. Confiar | ¿Lo hacen bien? ¿Cumplen? | Fabricación propia, Proceso, caso de estudio, datos reales de contacto |
| 4. Conocer servicios | ¿Me sirve para mi caso (casa, obra, estudio)? | Servicios por cliente, páginas de tipología, `/constructoras` |
| 5. Consultar | ¿Cómo pido presupuesto sin complicarme? | CTA presupuesto, WhatsApp, `/presupuesto` |

Cada página interna repite el ciclo en miniatura: qué es → ejemplos → prueba → acción.

---

## 2. Jerarquía de CTAs

| Nivel | Texto | Destino | Estilo |
|---|---|---|---|
| **Primario** | "Pedí tu presupuesto" (header mobile: "Presupuesto") | `/presupuesto` (con `?origen=` y tipología precargada si aplica) | Botón primario (cobre) |
| **Primario contextual** | "Cotizá tu {tipología}" (cocina, placard, vanitory, dormitorio, living, oficina, proyecto) | `/presupuesto?tipologia=<slug>&origen=<ruta>` | Botón primario en páginas de tipología |
| **Alternativo directo** | "Escribinos por WhatsApp" / ícono WhatsApp + "WhatsApp" | `wa.me` con mensaje precargado | Botón secundario o link con ícono |
| **Exploración** | "Mirá los proyectos" · "Mirá qué fabricamos" · "Conocé TRES D" · "Conocé el taller" · "Explorá los materiales" | páginas internas | Link/botón secundario |
| **B2B** | "Cotizá tu obra" | `/constructoras` desde fuera de la landing · `#cotizar` dentro de ella | Primario en páginas B2B |
| **Taller** | "Enviá tu despiece" | `#pedir` dentro de `/servicio-de-taller` (D-050) | Primario en la página del servicio de taller |

Reglas:
- **Un solo CTA primario visible por pantalla.** Máximo 2 CTAs por sección (primario + secundario).
- El CTA del header es siempre "Pedí tu presupuesto" (en `/constructoras` apunta a `#cotizar`; en `/servicio-de-taller`, a `#pedir`).
- Textos de CTA: **imperativo con voseo** + objeto, ≤ 4 palabras (D-018). Sin "Enviar", "Click acá", "Más info", "Ver más".
- Todos los textos de CTA salen del CMS; esta tabla define los valores del seed.

### Lista de CTAs con destino (valores iniciales del seed)

| Ubicación | Texto | Nivel | Destino |
|---|---|---|---|
| Header | Pedí tu presupuesto | Primario | `/presupuesto?origen=<ruta actual>` |
| Menú mobile (pie del menú) | Escribinos por WhatsApp | Directo | `wa.me` · mensaje General |
| Home · Hero | Pedí tu presupuesto | Primario | `/presupuesto?origen=/` |
| Home · Hero | "¿Sos constructora o desarrolladora?" + **Cotizá tu obra** | Secundario (link) | `/constructoras` |
| Home · Quiénes somos | Conocé TRES D | Exploración | `/nosotros` |
| Home · Servicios · Particulares | Mirá qué fabricamos | Exploración | `/muebles-a-medida` |
| Home · Servicios · Arquitectos | Consultá tu proyecto | Exploración | `/arquitectos` (Paso 5.6) |
| Home · Servicios · Constructoras | Cotizá tu obra | Exploración | `/constructoras` |
| Home · Servicios · Empresas | Equipá tu oficina | Exploración | `/muebles-a-medida/oficinas` |
| Home · Servicios · Carpinteros y profesionales | Conocé el servicio de taller | Exploración | `/servicio-de-taller` (D-050) |
| Home · Experiencia | Mirá los proyectos | Exploración | `/proyectos` |
| Home · Qué fabricamos | Nombre de cada tipología (la tarjeta entera es link) · Mirá qué fabricamos | Exploración | `/muebles-a-medida/<slug>` · `/muebles-a-medida` |
| Home · Materiales | Explorá los materiales | Exploración | `/materiales` |
| Home · Fabricación | Conocé el taller · "¿Sos carpintero?" + **Usá nuestro taller** | Exploración + secundario (link) | `/fabricacion` · `/servicio-de-taller` |
| Home · Proceso | — (sin CTA; la sección siguiente cierra) | — | — |
| Home · Proyecto destacado | Mirá el caso completo · Cotizá una obra similar | Exploración + B2B | `/proyectos/<slug>` · `/constructoras#cotizar` |
| Home · CTA final | Pedí tu presupuesto · Escribinos por WhatsApp | Primario + directo | `/presupuesto?origen=/` · `wa.me` General |
| Home · Contacto | Pedí tu presupuesto / WhatsApp / teléfono / email (sin formulario, D-022) | Directo | `/presupuesto` · `wa.me` · `tel:` · `mailto:` |
| `/contacto` | Pedí tu presupuesto · Escribinos por WhatsApp · Cómo llegar | Primario + directo | `/presupuesto?origen=/contacto` · `wa.me` General · Google Maps |
| Tipología | Cotizá tu {tipología} · WhatsApp | Primario contextual + directo | `/presupuesto?tipologia=<slug>&origen=<ruta>` · `wa.me` mensaje Tipología |
| Tipología (materiales sugeridos) | Explorá los materiales | Exploración | `/materiales` |
| `/constructoras` | Cotizá tu obra | Primario B2B | `#cotizar` |
| `/servicio-de-taller` | Enviá tu despiece · WhatsApp | Primario + directo | `#pedir` (se guarda como tipo `taller`) · `wa.me` mensaje Servicio de taller |
| `/arquitectos` | Consultá tu proyecto · WhatsApp | Primario + directo | `/presupuesto?origen=/arquitectos` (se guarda como tipo `profesional`) · `wa.me` General |
| `/proyectos/<slug>` | Cotizá una obra similar (multi-unidad) · Pedí tu presupuesto (resto) | Primario | `/constructoras#cotizar` · `/presupuesto?origen=<ruta>` |
| `/materiales` vista ampliada | Consultar por esta placa · Pedir corte en este material | Directo + link | `wa.me` mensaje Material · `/servicio-de-taller?placa=<slug>#pedir` |
| `/fabricacion`, `/nosotros` | Pedí tu presupuesto | Primario | `/presupuesto?origen=<ruta>` |
| Formularios (botón de envío) | Enviar consulta | — | server action |
| Footer | Pedí tu presupuesto · WhatsApp | Primario + directo | `/presupuesto?origen=<ruta>` · `wa.me` General |
| WhatsApp flotante (mobile/tablet) | ícono, `aria-label="Escribir por WhatsApp"` | Directo | `wa.me` con el mensaje del contexto de la página |
| 404 | Volvé al inicio · Pedí tu presupuesto | Exploración + primario | `/` · `/presupuesto?origen=404` |

---

## 3. WhatsApp

- Helper `buildWhatsAppUrl({ contexto, detalle })` → `https://wa.me/<numero>?text=<mensaje codificado>`; número y plantillas desde el global `contacto` (PH-002).
- Mensajes precargados por contexto (editables):
  - General: "Hola TRES D, quiero consultar por un proyecto de mobiliario."
  - Tipología: "Hola TRES D, quiero consultar por {tipología} a medida."
  - Material: "Hola TRES D, quiero consultar por el material {nombre}."
  - Obra: "Hola TRES D, quiero cotizar mobiliario para una obra de {n} unidades."
  - Servicio de taller: "Hola TRES D, quiero consultar por el servicio de taller." (D-050)
- **Botón flotante**: solo en mobile y tablet, aparece después del hero, discreto (círculo 52 px, fondo carbón o cobre, ícono crema), no tapa CTAs ni el pie; `aria-label="Escribir por WhatsApp"`. Se oculta cuando el footer o un formulario están en pantalla. En desktop, WhatsApp vive en header/CTA/contacto, sin flotante.
- Medir clic (`whatsapp_click` con `contexto`).

---

## 4. Formularios

### 4.1 `/presupuesto` (formulario general único, D-022)
Objetivo: **completarlo en menos de 1 minuto.**

Paso único, campos en este orden:
1. ¿Qué necesitás? — selección múltiple visual de tipologías (chips con texto) + "Otro mueble" + **"Otra consulta"** (para lo que no es un presupuesto: proveedores, trabajo, consultas generales; si se elige, el texto del paso 6 pasa a ser obligatorio)
2. Nombre
3. WhatsApp o teléfono
4. Email (opcional si hay teléfono; al menos uno obligatorio)
5. Localidad
6. Contanos brevemente tu proyecto (opcional, textarea)
7. Adjuntar planos o fotos (opcional)
8. Consentimiento (checkbox con link a privacidad)

Botón: "Enviar consulta". Debajo: "Te respondemos en {plazo de respuesta, PH-023}. ¿Preferís WhatsApp? Escribinos acá."
Columna lateral (desktop) o bloque debajo (mobile): qué pasa después (3 pasos del proceso), datos de contacto.

### 4.2 Formulario B2B (`/constructoras#cotizar`)
Campos: Empresa · Nombre y cargo · Teléfono · Email · Localidad de la obra · Cantidad de unidades · Tipologías por unidad (cocina, placares, vanitory…) · Etapa de la obra (proyecto / en construcción / terminación) · Fecha estimada de instalación · Adjuntar planos · Mensaje.

### 4.4 Formulario del servicio de taller (`/servicio-de-taller#pedir`, D-050)
Tercer formulario del sitio: el general pregunta por tipologías y promete medición, que no aplican a un despiece. Campos: Despiece o lista de corte (adjunto: PDF, imagen, DWG, DXF, Excel o CSV) · Placas del catálogo (una o varias, hasta 6; "Pedir corte en este material" llega con la placa elegida por `?placa=`) · Cantidad estimada de placas · ¿Para cuándo lo necesitás? · Además del corte (pegado de canto, perforado, mecanizado CNC) · Retiro o envío · Mensaje · Nombre · Taller o empresa · Teléfono · Email · Localidad · Consentimiento. Solo nombre, un medio de contacto y el consentimiento son obligatorios. El "qué sigue" del éxito es del bloque (no habla de medición). Se guarda en Consultas con tipo `taller`.

### 4.3 Reglas comunes
- Técnicas en `docs/04` §7 y `docs/05` §6.
- Sin captcha visible salvo que Turnstile lo requiera.
- **Éxito:** página/estado con "Recibimos tu consulta, {nombre}." + qué pasa ahora + plazo de respuesta + WhatsApp para adelantar. Evento `form_submit_success`.
- **Error:** mensaje específico por campo; si falla el servidor, ofrecer WhatsApp y email sin perder lo escrito.
- Precargar tipología y origen desde la URL (`/presupuesto?tipologia=cocinas&origen=/muebles-a-medida/cocinas`).

---

## 5. Elementos de confianza

Se construye confianza con **hechos visibles**, no con sellos:
- Fotos del taller y del equipo (reales cuando existan).
- Proceso explicado con etapas.
- Caso de estudio multi-unidad (con aviso de conceptual mientras corresponda).
- Datos de contacto completos, dirección/zona, horarios, Google Business Profile.
- Garantía (PH-018) y plazos (PH-019) solo cuando estén confirmados.
- Testimonios **solo reales y autorizados** (`testimonios.autorizado`). Si no hay, no hay sección.
- Logos de constructoras clientes solo con permiso.

Prohibido: contadores falsos, "+500 clientes felices" sin dato, estrellas inventadas, urgencia artificial, pop-ups de entrada, chat bots genéricos.

---

## 6. Medición

Eventos (ver `docs/08` §7): `cta_presupuesto_click` (con `ubicacion`), `whatsapp_click` (con `contexto`), `form_submit_success` (`tipo`, `origen`), `form_error`, `material_open`, `proyecto_view`, `telefono_click`, `email_click`. Capturar UTM en el formulario (campo `utm` de `consultas`).

---

## 7. Checklist de conversión por página
- [ ] ¿Se entiende qué ofrece esta página en el primer pantallazo?
- [ ] ¿Hay un único CTA primario claro?
- [ ] ¿Hay prueba (imagen/proyecto/proceso) antes de pedir la acción?
- [ ] ¿WhatsApp está a un toque en mobile?
- [ ] ¿El formulario se completa en < 1 min?
- [ ] ¿Se sabe qué pasa después de consultar?
