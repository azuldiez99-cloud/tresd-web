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
| **Primario** | "Solicitar presupuesto" | `/presupuesto` (con `?origen=` y tipología precargada si aplica) | Botón primario (cobre) |
| **Alternativo directo** | "Escribinos por WhatsApp" / ícono WhatsApp + "WhatsApp" | `wa.me` con mensaje precargado | Botón secundario o link con ícono |
| **Exploración** | "Ver proyectos" · "Conocer nuestros servicios" · "Conocé TRES D" · "Ver catálogo de materiales" | páginas internas | Link/botón secundario |
| **B2B** | "Cotizar un proyecto de obra" / "Hablar con nosotros" | `/constructoras#cotizar` | Primario en páginas B2B |

Reglas:
- **Un solo CTA primario visible por pantalla.** Máximo 2 CTAs por sección (primario + secundario).
- El CTA del header es siempre "Solicitar presupuesto".
- Textos de CTA: verbo + objeto, ≤ 4 palabras. Sin "Enviar", "Click acá", "Más info".
- CTAs contextuales en páginas de tipología: "Pedí presupuesto para tu cocina".

### Mapa de CTAs en el home
Header (primario) · Hero (primario + "Conocé TRES D") · Servicios (links por cliente) · Experiencia ("Ver proyectos") · Qué fabricamos (links a tipologías) · Materiales ("Ver catálogo") · Proceso (sin CTA o link suave "Solicitar presupuesto") · Proyecto destacado ("Ver el caso completo" + "Cotizar un proyecto similar") · CTA presupuesto (primario + WhatsApp) · Contacto (formulario/WhatsApp) · Footer (primario).

---

## 3. WhatsApp

- Helper `buildWhatsAppUrl({ contexto, detalle })` → `https://wa.me/<numero>?text=<mensaje codificado>`; número y plantillas desde el global `contacto` (PH-002).
- Mensajes precargados por contexto (editables):
  - General: "Hola TRES D, quiero consultar por un proyecto de mobiliario."
  - Tipología: "Hola TRES D, quiero consultar por {tipología} a medida."
  - Material: "Hola TRES D, quiero consultar por el material {nombre}."
  - Obra: "Hola TRES D, quiero cotizar mobiliario para una obra de {n} unidades."
- **Botón flotante**: solo en mobile y tablet, aparece después del hero, discreto (círculo 52 px, fondo carbón o cobre, ícono crema), no tapa CTAs ni el pie; `aria-label="Escribir por WhatsApp"`. Se oculta cuando el footer o un formulario están en pantalla. En desktop, WhatsApp vive en header/CTA/contacto, sin flotante.
- Medir clic (`whatsapp_click` con `contexto`).

---

## 4. Formularios

### 4.1 `/presupuesto` (particulares y general)
Objetivo: **completarlo en menos de 1 minuto.**

Paso único, campos en este orden:
1. ¿Qué necesitás? — selección múltiple visual de tipologías (chips con texto; opcional "Otro")
2. Nombre
3. WhatsApp o teléfono
4. Email (opcional si hay teléfono; al menos uno obligatorio)
5. Localidad
6. Contanos brevemente tu proyecto (opcional, textarea)
7. Adjuntar planos o fotos (opcional)
8. Consentimiento (checkbox con link a privacidad)

Botón: "Enviar consulta". Debajo: "Te respondemos en [PH plazo de respuesta]. ¿Preferís WhatsApp? Escribinos acá."
Columna lateral (desktop) o bloque debajo (mobile): qué pasa después (3 pasos del proceso), datos de contacto.

### 4.2 Formulario B2B (`/constructoras#cotizar`)
Campos: Empresa · Nombre y cargo · Teléfono · Email · Localidad de la obra · Cantidad de unidades · Tipologías por unidad (cocina, placares, vanitory…) · Etapa de la obra (proyecto / en construcción / terminación) · Fecha estimada de instalación · Adjuntar planos · Mensaje.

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
