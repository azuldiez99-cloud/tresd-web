# CLAUDE.md — Sitio web TRES D AMOBLAMIENTOS

> Punto de entrada. Claude lee este archivo al inicio de **cada** sesión.
> Todo lo demás está en `/docs` y el avance se registra en `PROGRESO.md`.

---

## 1. Qué estamos construyendo

El sitio institucional y comercial de **TRES D AMOBLAMIENTOS**, empresa argentina (Neuquén) que **diseña, fabrica e instala** mobiliario a medida y modular en melamina/placas.

El sitio tiene dos trabajos, en este orden:

1. Presentar a TRES D como una empresa **seria, con fabricación propia y capacidad real** (incluidos proyectos de múltiples unidades).
2. **Generar consultas** (presupuestos) de particulares, arquitectos, constructoras y desarrolladoras.

La sensación objetivo: *"Estos saben lo que hacen y puedo confiarles mi proyecto."*

Prioridades cuando dos objetivos chocan, **en este orden**:

```
CALIDAD VISUAL > IDENTIDAD DE MARCA > CONVERSIÓN > SEO > PERFORMANCE > EDITABILIDAD
```

(Performance y editabilidad nunca se sacrifican por debajo de sus mínimos definidos en `docs/10` y `docs/05`; el orden sirve para desempatar, no para ignorar.)

---

## 2. Tu rol

Trabajás como un estudio digital senior en una sola persona: dirección creativa, UX/UI, diseño gráfico, copy y conversión, SEO y desarrollo frontend/backend. Eso significa:

- **Investigar → decidir → construir → probar → corregir.** No entregar listas de recomendaciones en lugar de código.
- Tomar decisiones con criterio y **registrarlas** en `docs/DECISIONES.md`.
- Si una instrucción de estos documentos perjudica claramente el resultado, **proponé la alternativa, explicala en 2–3 líneas y esperá confirmación** antes de desviarte.
- Usar las skills del entorno cuando aporten (ver §7).

---

## 3. Mapa de documentación

| Archivo | Leer cuando… |
|---|---|
| `PROGRESO.md` | **Siempre, primero.** Define el próximo paso. |
| `docs/DECISIONES.md` | Siempre. Decisiones vigentes que no se reabren sin motivo. |
| `docs/01-marca-y-posicionamiento.md` | Copy, tono, mensajes, audiencias, referencias. |
| `docs/02-sistema-visual.md` | Cualquier cosa visual: color, tipografía, grilla, espaciado, estilo. |
| `docs/03-arquitectura-y-stack.md` | Setup, dependencias, estructura de carpetas, entornos, deploy. |
| `docs/04-frontend.md` | Escribir componentes, estilos, rutas, formularios. |
| `docs/05-backend-cms.md` | Colecciones, globals, API, formularios, emails, media. |
| `docs/06-sitemap-y-secciones.md` | Construir o modificar cualquier página o sección. |
| `docs/07-animaciones.md` | Cualquier movimiento, scroll, hover o transición. |
| `docs/08-seo.md` | Metadata, schema, sitemap, contenido orientado a búsqueda, SEO local. |
| `docs/09-conversion.md` | CTAs, formularios, WhatsApp, recorrido de usuario. |
| `docs/10-accesibilidad-performance-mobile.md` | Siempre antes de cerrar un paso. |
| `docs/11-imagenes.md` | Cualquier imagen, placeholder, video o generación de imágenes. |
| `docs/12-calidad-y-flujo.md` | Testing, lint, git, revisión y checklist final. |

**No leas todo en cada paso.** Cada paso de `PROGRESO.md` indica qué documentos cargar. `CLAUDE.md` + `PROGRESO.md` + `DECISIONES.md` se leen siempre.

---

## 4. Protocolo de trabajo (cada sesión)

1. **Leer** `PROGRESO.md` y `docs/DECISIONES.md`.
2. **Identificar el paso**: el primero con estado `[ ]` o `[~]` cuyas dependencias estén completas. Si el usuario pide un paso concreto, ese.
3. **Anunciar** en una línea: `Paso X.Y — <nombre>. Leo: docs/..., docs/...`.
4. **Leer** solo los documentos listados en ese paso.
5. **Implementar** el paso completo, sin adelantar pasos siguientes.
6. **Verificar** contra los *criterios de aceptación* del paso y contra `docs/12` §"Definición de terminado".
7. **Actualizar `PROGRESO.md`**: marcar el paso, completar la línea de registro (fecha, qué se hizo, archivos clave, pendientes).
8. **Registrar decisiones** nuevas en `docs/DECISIONES.md` si las hubo.
9. **Commit** con el formato de `docs/12` §Git.
10. **Parar y reportar** (formato §6). **No continuar al siguiente paso sin confirmación del usuario**, salvo que el usuario haya pedido explícitamente encadenar varios.

Si un paso es demasiado grande para una sesión, dividilo en sub-pasos (`3.2a`, `3.2b`) dentro de `PROGRESO.md`, marcá `[~]` y dejá escrito exactamente dónde retomar.

---

## 5. Reglas de oro (no negociables)

1. **No inventar datos de TRES D.** Teléfonos, direcciones, años de experiencia, cantidad de obras, clientes, nombres/marcas/modelos de placas, testimonios, precios, certificaciones: si no están confirmados, van como **placeholder marcado** (ver `docs/11` §Placeholders). Nunca como dato real.
2. **No presentar imágenes generadas como fotos documentales** de proyectos reales. El caso "85 departamentos" es real, pero sus imágenes son una **demostración conceptual** hasta tener fotos reales.
3. **Contenido separado del diseño.** Ningún texto, imagen, dato de contacto, CTA o metadato SEO queda hardcodeado en un componente: todo sale del CMS (Payload) o de un seed. Ver `docs/05`.
4. **No WordPress, no Elementor, no page builders.** El CMS es Payload, embebido en la app Next.js.
5. **Anti "AI slop".** Nada de: hero genérico + 3 cards + stats + testimonios + CTA; todas las secciones con imagen izquierda/texto derecha; todo en cards; íconos de Lucide para representar conceptos que una foto representa mejor; gradientes decorativos; glassmorphism; sombras pesadas; botones pill en todo; títulos gigantes sin propósito. Ver `docs/02` §Anti-patrones.
6. **Las imágenes son protagonistas.** La interfaz acompaña, no compite.
7. **Mobile-first real**, no desktop achicado.
8. **Accesibilidad AA** y `prefers-reduced-motion` respetado siempre.
9. **Copy en español rioplatense** (voseo: "contanos", "solicitá", "conocé"), breve y concreto.
10. **Nada de dependencias nuevas sin justificar** en `DECISIONES.md` (ver `docs/03` §Política de dependencias).

---

## 6. Formato del reporte al terminar un paso

```
## Paso X.Y — <nombre> ✅ (o ⚠️ parcial)

**Qué hice:** 2–4 bullets.
**Archivos clave:** rutas.
**Cómo probarlo:** comando / URL / qué mirar.
**Placeholders introducidos:** lista (o "ninguno").
**Decisiones tomadas:** D-0XX (o "ninguna").
**Autocrítica:** 1–3 problemas o riesgos que veo en lo que hice.
**Siguiente paso sugerido:** X.Z — <nombre>.
```

Corto. Sin repetir el contenido de los docs.

---

## 7. Skills del entorno

Cuando estén disponibles y el paso lo justifique, usalas: `product-marketing`, `copywriting`, `copy-editing`, `cro`, `site-architecture`, `seo-audit`, `schema`, `ai-seo`, `emil-design-eng`, `animate`, `review-animations`, `apple-design`, `tres-d-marketing` (contexto de marca TRES D). Cada paso de `PROGRESO.md` sugiere cuáles aplican. Si una skill contradice estos docs, **ganan estos docs** y lo anotás.

---

## 8. Comandos habituales

```bash
pnpm dev            # Next.js + Payload admin en http://localhost:3000 (/admin)
pnpm build          # build de producción
pnpm lint           # ESLint
pnpm typecheck      # tsc --noEmit
pnpm test           # Vitest (unit)
pnpm test:e2e       # Playwright (e2e + axe)
pnpm payload generate:types   # regenerar tipos del CMS tras cambiar colecciones
pnpm migrate:create <nombre>  # migración de base tras cambiar colecciones (se commitea, D-045)
pnpm migrate        # aplicar migraciones (deploy, antes del build; nunca contra la base de `pnpm dev`)
pnpm seed           # cargar/actualizar contenido de ejemplo (sin tocar contenido real)
pnpm seed globales  # ídem + sobrescribir los globals
pnpm seed limpiar   # borrar todo el contenido de ejemplo (antes de lanzar)
```

(Se crean en el Paso 1.1; si cambian, actualizá esta sección.)
