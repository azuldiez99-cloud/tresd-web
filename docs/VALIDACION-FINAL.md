# Validación final — Paso 4.6

> Checklist de `docs/12` §5, respondido el 2026-09-27 sobre el build de producción con el contenido de ejemplo del seed.
> Regla: cada pregunta es **SÍ** o **NO + paso de corrección en `PROGRESO.md`**.

## Resumen

La **estructura, el diseño y la técnica están listos**. Lo que falta para lanzar es **contenido real**: datos de TRES D, fotos y validar las páginas de ejemplo. Los NO se corrigen en tres pasos nuevos:

| Paso | Qué resuelve | Quién |
|---|---|---|
| **4.6a** Datos y validación de TRES D | Los 12 P1 abiertos de `PLACEHOLDERS.md`, validar cada página de ejemplo y apagar los avisos | TRES D (datos), desarrollo (carga) |
| **4.6b** Imágenes | Fotos reales, texturas de placas, logo vectorial e isotipo (favicon, `apple-touch-icon`, manifest), hero en celular apaisado | TRES D (fotos), desarrollo |
| **4.6c** Pruebas manuales | Lector de pantalla (checklist del 4.2) y dispositivos reales (4.4) | Usuaria |

Además sigue abierto el **4.3**: medir con PageSpeed Insights sobre la URL publicada (Paso 4.7).

## Mensaje y marca

| Pregunta | Respuesta | Evidencia o corrección |
|---|---|---|
| ¿En 5 segundos se entiende qué hace TRES D? | **SÍ** | H1 del hero "Diseñamos, fabricamos e instalamos muebles a medida." + bajada con qué, dónde y cómo; CTA a la vista sin scroll en 360–1440 (4.4). |
| ¿Se percibe fabricación propia? | **SÍ** | "Taller propio" en el hero y en Quiénes somos, /fabricacion con 8 etapas y la maquinaria confirmada (PH-015). Se refuerza con fotos reales del taller (**4.6b**). |
| ¿La identidad visual tiene personalidad? | **SÍ** | Fraunces con eje óptico, líneas de cota, cobre como único acento (D-005, D-006), placa del hero, ritmo de fondos. |
| ¿La web parece una marca real y no una demo de IA? | **NO** | Con las imágenes de ejemplo (dibujos con la marca "Ejemplo") parece un prototipo. **4.6b** (fotos reales) y **4.6a** (validar contenido, apagar avisos). |
| ¿Funciona para particulares y empresas? | **SÍ** | Índice de Servicios (particulares, arquitectos, constructoras, empresas), /presupuesto para particulares, /constructoras con formulario B2B propio. |
| ¿Comunica capacidad para proyectos grandes? | **SÍ** | Caso del edificio de 85 departamentos en el home, /constructoras y /proyectos; aviso honesto de imágenes ilustrativas (docs/11 §4). Las fotos reales de la obra lo reforzarían (**4.6b**). |
| ¿La web genera confianza? | **NO** | Sin fotos reales, con WhatsApp y email sin confirmar (PH-002, PH-003) y la política en borrador (PH-042). **4.6a** y **4.6b**. |

## Diseño

| Pregunta | Respuesta | Evidencia o corrección |
|---|---|---|
| ¿La web parece diseñada por un profesional? | **SÍ** | Grilla de 12 columnas, escala tipográfica, composiciones distintas por sección (P-MOSAIC, P-INDEX, P-STRIP, escena fija), revisión visual en 360–1440 (4.4). |
| ¿Las imágenes son protagonistas? | **NO** | La estructura sí (hero a sangre, mosaicos, visor), el contenido no: hoy son placeholders. **4.6b**. |
| ¿Hay suficiente contraste? | **SÍ** | axe WCAG 2.2 AA sin violaciones en todas las rutas y estados (4.2); tabla de contrastes de docs/02 §2.3 con test unitario. |
| ¿Hay ritmo? ¿Ninguna sección repite la estructura de la anterior? | **SÍ** | `alternarFondos` + e2e `ritmo-home` (ningún fondo seguido repetido, ninguna sección de más de 3,6 pantallas). |
| ¿El catálogo de materiales resulta atractivo? | **NO** | La interfaz sí (filtros, lupa, ficha), pero las texturas son generadas: faltan el catálogo real y las imágenes con permiso (PH-016, PH-037). **4.6a** y **4.6b** (y 5.2). |
| ¿Las animaciones aportan valor? | **SÍ** | Revisión del 4.5: un gesto por sección, solo transform/opacity/clip-path, 60 fps con CPU 4×, movimiento reducido sin desplazamientos. |

## Uso y conversión

| Pregunta | Respuesta | Evidencia o corrección |
|---|---|---|
| ¿La navegación es intuitiva? | **SÍ** | Seis ítems + submenú de tipologías, migas en 2.º nivel, menú a pantalla completa en mobile, 404 con "Por dónde seguir". |
| ¿El usuario sabe qué hacer después en cada pantalla? | **SÍ** | Cada página cierra con su llamado (el footer no lo repite), CTA contextual en tipologías y proyectos, éxito del formulario con el siguiente paso. |
| ¿El contacto es fácil (≤ 2 toques)? | **SÍ** | 1 toque: "Presupuesto" en el header de todas las páginas y WhatsApp (flotante en mobile y tablet, ícono en el header de desktop). **Condición**: con los avisos apagados, un WhatsApp sin confirmar no se publica (D-028) → confirmar PH-002 en **4.6a**. |
| ¿Funciona correctamente en mobile y tablet? | **SÍ** | QA emulado en 7 anchos + apaisado, 12 rutas (4.4); matriz en `a11y.e2e.spec.ts`. Falta la prueba en dispositivos reales (**4.6c**). |

## Técnica

| Pregunta | Respuesta | Evidencia o corrección |
|---|---|---|
| ¿Está preparada para SEO? | **SÍ** | Metadata por documento (títulos ≤ 60, descripciones 140–160), canonical, un H1, schemas con datos confirmados, sitemap y `/llms.txt` desde el CMS (4.1). Se indexa al activar `INDEXAR_SITIO` y validar el contenido (**4.6a**, 4.7). |
| ¿Cumple los objetivos de performance de docs/10 §3? | **NO (sin verificar)** | CLS 0, 60 fps, CSS 14 KB, primera vista ~390 KB; JS 173 KB contra 130 (propuesta D-041). El "≥ 90" no se puede medir en esta PC: **4.3** queda `[~]` para PSI en el 4.7. |
| ¿Cumple accesibilidad AA? | **SÍ** | 0 violaciones de axe, teclado, foco visible, zonas de toque de 44 px, reflow, texto al 200 % (4.2). Falta la prueba con lector de pantalla (**4.6c**). |
| ¿Es editable? | **SÍ** | `tests/e2e/editabilidad.e2e.spec.ts`: titular, foto, proyecto, placa, WhatsApp y meta title cambiados por la API del CMS se ven publicados en el primer pedido, sin tocar código. |
| ¿Todos los placeholders están marcados y registrados? | **SÍ** | Los 45 IDs que usa el código están en `docs/PLACEHOLDERS.md`; en pantalla, marca "Ejemplo" mientras los avisos estén activos. 12 P1 abiertos → **4.6a**. |

## Qué no se hizo en este paso, a propósito

- **No se apagaron los avisos de ejemplo** (D-028 lo ubicaba en el 4.6): con el contenido todavía de ejemplo, apagarlos publicaría datos sin confirmar sin su marca, o haría desaparecer WhatsApp y email. Se apagan en el **4.6a**, cuando TRES D valide.
