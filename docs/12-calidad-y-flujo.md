# 12 — Calidad, testing, git y validación final

> Leer para: cerrar cualquier paso, hacer commits y la validación final (Paso 4.6).

---

## 1. Definición de terminado (cada paso)

Un paso se marca `[x]` en `PROGRESO.md` solo si:

- [ ] Cumple **todos** los criterios de aceptación del paso.
- [ ] `pnpm lint`, `pnpm typecheck` y `pnpm build` pasan sin errores ni warnings nuevos.
- [ ] Los tests existentes pasan; si el paso agrega lógica (helpers, formularios, filtros), agrega tests.
- [ ] Sin contenido hardcodeado (todo viene del CMS o del seed).
- [ ] Sin valores visuales fuera de tokens.
- [ ] Revisado en 360, 768, 1024 y 1440 px.
- [ ] Navegable con teclado y sin violaciones de axe en lo construido.
- [ ] `prefers-reduced-motion` verificado si hay movimiento.
- [ ] Placeholders nuevos registrados en `docs/PLACEHOLDERS.md`.
- [ ] Decisiones nuevas registradas en `docs/DECISIONES.md`.
- [ ] `PROGRESO.md` actualizado (estado + fila en el Registro).
- [ ] Commit hecho (§3).

---

## 2. Testing

| Tipo | Herramienta | Qué cubre |
|---|---|---|
| Unit | Vitest + Testing Library | helpers (`buildWhatsAppUrl`, `buildMetadata`, schemas), esquemas `zod`, filtros del catálogo, primitivos clave |
| E2E | Playwright | home carga; navegación header/menú mobile; catálogo (buscar, filtrar, abrir placa, URL compartible); envío de presupuesto (éxito y error); 404 |
| A11y | `@axe-core/playwright` | todas las rutas del sitemap |
| Visual (opcional) | capturas de Playwright | secciones del home en 3 anchos, para detectar regresiones |
| Lighthouse | Lighthouse CI o manual | Paso 4.3 (objetivos en `docs/10` §3) |

Los tests e2e corren contra la base con seed (`pnpm seed`).

- **axe siempre con `analizarAxe()`** (`tests/helpers/axe.ts`): espera a que terminen transiciones y animaciones antes de medir contraste. Sin la espera, axe mide colores intermedios (una frase que se desvanece, un botón a mitad del hover) y falla al azar.
- Navegador: el Chromium de Playwright (`npx playwright install chromium`). Con el Chrome del sistema, los formularios sin JS fallan al marcar un checkbox (problema del runner, no del sitio).
- Si las variables viven en `.env.local`, exportarlas antes (`set -a; . ./.env.local; set +a`): la config de Playwright solo lee `.env`.
- Contra el build (`pnpm start`): `/dev/estilos` no existe (los specs que lo usan solo corren contra dev) y el límite de 5 envíos cada 10 minutos sí aplica: al repetir los specs de formularios, reiniciar el servidor.

---

## 3. Git

- Rama principal `main` (producción). Trabajo en ramas `paso/X.Y-descripcion-corta` (p. ej. `paso/2.1-hero`).
- **Commits convencionales en español**, un commit por unidad lógica:
  ```
  feat(home): sección Proceso con animación de scroll [2.8]
  fix(catalogo): foco al cerrar la vista ampliada [3.4]
  chore(deps): agrega @next/bundle-analyzer [4.3] (D-0XX)
  docs(progreso): cierra paso 2.8
  ```
  Tipos: `feat`, `fix`, `refactor`, `style`, `perf`, `test`, `docs`, `chore`. Scope = área. Al final, el paso entre corchetes.
- No commitear: `.env`, media subida localmente, `node_modules`, builds.
- Migraciones de Payload siempre commiteadas junto al cambio de colección.
- Antes de mergear a `main`: definición de terminado completa + preview revisada.

---

## 4. Revisión de código (autocrítica en cada paso)

Antes de reportar, revisar el propio diff buscando:
1. Contenido o estilos hardcodeados.
2. `"use client"` innecesarios.
3. Imágenes sin `sizes`/`alt` o con `priority` indebido.
4. Accesibilidad: foco, labels, roles, contraste.
5. Animaciones que no aportan o que no respetan reduced motion.
6. Anti-patrones visuales de `docs/02` §7.
7. Datos inventados.
8. Código muerto, `console.log`, TODOs sin registrar.

Los hallazgos que no se corrigen en el paso van a "Pendientes / notas" del Registro en `PROGRESO.md`.

---

## 5. Validación final (Paso 4.6)

Responder cada pregunta con **SÍ** o **NO + paso de corrección creado en `PROGRESO.md`**. No se considera terminada la primera versión con algún NO sin corregir.

### Mensaje y marca
- [ ] ¿En 5 segundos se entiende qué hace TRES D?
- [ ] ¿Se percibe fabricación propia?
- [ ] ¿La identidad visual tiene personalidad?
- [ ] ¿La web parece una marca real y no una demo de IA?
- [ ] ¿Funciona para particulares y empresas?
- [ ] ¿Comunica capacidad para proyectos grandes?
- [ ] ¿La web genera confianza?

### Diseño
- [ ] ¿La web parece diseñada por un profesional?
- [ ] ¿Las imágenes son protagonistas?
- [ ] ¿Hay suficiente contraste (visual y de accesibilidad)?
- [ ] ¿Hay ritmo? ¿Ninguna sección repite la estructura de la anterior?
- [ ] ¿El catálogo de materiales resulta atractivo?
- [ ] ¿Las animaciones aportan valor?

### Uso y conversión
- [ ] ¿La navegación es intuitiva?
- [ ] ¿El usuario sabe qué hacer después en cada pantalla?
- [ ] ¿El contacto es fácil (≤ 2 toques a WhatsApp o al formulario desde cualquier página)?
- [ ] ¿Funciona correctamente en mobile y tablet?

### Técnica
- [ ] ¿Está preparada para SEO (metadata, schema, sitemap, H1, canonical)?
- [ ] ¿Cumple los objetivos de performance de `docs/10` §3?
- [ ] ¿Cumple accesibilidad AA?
- [ ] ¿Es editable? (Prueba: cambiar desde `/admin` un titular, una foto, un proyecto, una placa, el WhatsApp y un meta title, y ver el cambio publicado sin tocar código.)
- [ ] ¿Todos los placeholders están marcados y registrados?

---

## 6. Reporte de entrega de la primera versión

Al cerrar la Fase 4, entregar (breve):
1. Qué se construyó.
2. Arquitectura utilizada (con referencia a DECISIONES).
3. Qué partes son editables y desde dónde en `/admin`.
4. Qué datos siguen siendo placeholders (link a `docs/PLACEHOLDERS.md`).
5. Autocrítica: los 3–5 puntos más débiles del resultado y cómo se mejorarían.
6. Próximos pasos recomendados (Fase 5).
