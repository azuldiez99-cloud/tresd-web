# Cómo usar este kit

1. Copiá todo (`CLAUDE.md`, `PROGRESO.md`, `LEEME.md` y la carpeta `docs/`) a la **raíz** de la carpeta del proyecto (vacía o recién creada).
2. Abrí Claude Code en esa carpeta. `CLAUDE.md` se carga solo en cada sesión.
3. Pedidos típicos:
   - **"Seguí con el próximo paso."** → Claude lee `PROGRESO.md`, hace el siguiente paso pendiente, lo marca y se detiene.
   - **"Hacé el paso 2.8."** → un paso concreto.
   - **"Hacé los pasos 1.1 a 1.3 sin parar."** → encadena varios.
   - **"Mostrame el estado del proyecto."** → resumen de `PROGRESO.md`.
4. Revisá lo que entrega cada paso y respondé **"OK, seguí"** o pedí cambios.
5. Cuando tengas datos reales (teléfono, fotos, placas…), cargalos en `docs/PLACEHOLDERS.md` o directo en el panel `/admin`, y pedí: **"Actualizá los placeholders confirmados."**

## Qué hay en cada archivo

| Archivo | Contenido |
|---|---|
| `CLAUDE.md` | Rol, reglas de oro, protocolo de trabajo y formato de reporte |
| `PROGRESO.md` | Todos los pasos por fase, con criterios de aceptación y registro |
| `docs/DECISIONES.md` | Stack y decisiones tomadas (revisalas: están como "Propuesta") |
| `docs/PLACEHOLDERS.md` | Datos que faltan confirmar de TRES D |
| `docs/01` … `docs/12` | Convenciones: marca, diseño, stack, frontend, CMS, secciones, animación, SEO, conversión, accesibilidad/performance, imágenes, calidad |

## Antes del primer paso

Revisá en `docs/DECISIONES.md` las decisiones marcadas como **Propuesta**, sobre todo D-001/D-002 (stack y CMS), D-006 (tipografía), D-007 (Servicios vs. Qué fabricamos) y D-012 (titular del hero). Si alguna no te convence, decile a Claude cuál cambiar antes de empezar.
