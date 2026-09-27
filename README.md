# TRES D — sitio web (técnico)

Next.js 16 + Payload CMS 3 (embebido en `/admin`) + PostgreSQL + Tailwind CSS 4. Arquitectura en `docs/03`; forma de trabajo en `CLAUDE.md`.

## Requisitos

- Node.js 24 LTS · pnpm 11 (fijado en `packageManager`)
- PostgreSQL 16+ corriendo en local (o una base remota) con una base vacía llamada `tresd`

## Primer arranque

> Para probar el MVP paso a paso (qué completar, qué recorrer y qué es normal ver): **`docs/MVP.md`**.

```bash
pnpm install
cp .env.example .env        # completar DATABASE_URL y PAYLOAD_SECRET
pnpm dev                    # sitio en http://localhost:3000 · panel en /admin
```

La primera vez que abrís `/admin`, Payload pide crear el usuario administrador. En desarrollo el esquema de la base se sincroniza solo (`push`); en producción se usan migraciones (`docs/05` §8).

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | servidor de desarrollo (sitio + `/admin`) |
| `pnpm build` · `pnpm start` | build y servidor de producción |
| `pnpm lint` · `pnpm typecheck` | ESLint · TypeScript (`tsc --noEmit`) |
| `pnpm format` | Prettier (no toca los `.md` ni `docs/`) |
| `pnpm test` | tests unitarios (Vitest, `tests/unit`) — no necesitan base de datos |
| `pnpm test:e2e` | tests de punta a punta con axe (Playwright, `tests/e2e`) — levantan `pnpm dev` y usan la base |
| `pnpm payload generate:types` | regenera `src/payload-types.ts` después de cambiar colecciones |
| `pnpm seed` | carga o actualiza el contenido de ejemplo sin tocar contenido real (Paso 1.4) |
| `pnpm seed globales` | ídem, y además sobrescribe Home, Contacto, Navegación, Footer y Ajustes |
| `pnpm seed limpiar` | borra todo el contenido de ejemplo (antes de lanzar) |

Antes del primer `pnpm test:e2e`: `pnpm exec playwright install chromium`.

## Notas

- Variables de entorno validadas al arrancar en `src/lib/env.ts`: si falta una obligatoria, el error dice cuál.
- `pnpm-workspace.yaml` define qué dependencias pueden correr scripts de instalación (formato de pnpm 11).
- El build limita la memoria de Node a 3 GB (`package.json`), pensado para equipos con poca RAM.
