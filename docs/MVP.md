# MVP — levantar y probar el sitio en local

> Versión para probar el sitio completo en tu computadora, **sin cuentas externas** (email, anti-spam, analytics, hosting).
> Lo que se dejó para después está al final, en "Pendiente para después del MVP".

## 1. Requisitos (una sola vez)

- **Node.js 24** y **pnpm 11**.
- **PostgreSQL 16+** corriendo, con una base vacía llamada `tresd`.

> **En Mac con Homebrew:** si `pnpm` responde `packages field missing or empty`, es una versión vieja: `npm install -g pnpm@11.27.1`. Postgres se arranca con `brew services start postgresql@16` y la base se crea con `createdb tresd`.

## 2. Configurar

1. Copiá `.env.example` como `.env`.
2. Completá solo estas tres líneas; **el resto dejalo vacío**:

   ```
   DATABASE_URL=postgres://postgres:TU_CLAVE@localhost:5432/tresd
   PAYLOAD_SECRET=cualquier-texto-aleatorio-de-32-caracteres-o-mas
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Dejá `INDEXAR_SITIO=false`. El sitio queda fuera de Google, que es lo que corresponde para pruebas.

> **Postgres de Homebrew** no tiene usuario `postgres` ni clave: se entra con tu usuario de macOS, `DATABASE_URL=postgres://TU_USUARIO_DE_MAC@localhost:5432/tresd`. Estas líneas también pueden ir en `.env.local`, que tiene prioridad sobre `.env` y git la ignora.

## 3. Levantar

```bash
pnpm install
pnpm dev          # la primera vez crea las tablas en la base
```

Con `pnpm dev` corriendo, en **otra terminal**:

```bash
pnpm seed         # carga el contenido de ejemplo (textos, proyectos, placas, páginas)
```

Después:

- **Sitio:** http://localhost:3000
- **Panel:** http://localhost:3000/admin. La primera vez te pide crear el usuario administrador.

> Si la base ya tenía contenido de antes, `pnpm seed` solo completa lo que falta y no pisa lo que editaste.

### Verlo desde el celular u otra computadora (misma Wi-Fi)

Con `pnpm dev` corriendo, abrí **http://<IP de la Mac>:3000** (la IP sale de `ipconfig getifaddr en0`, por ejemplo `192.168.100.12`). `next.config.ts` ya permite las direcciones `192.168.x.x` y `10.x.x.x` (`allowedDevOrigins`): sin eso, Next responde 403 a los scripts y la página se ve pero no funciona nada animado ni interactivo. `/admin` también funciona desde esa dirección: en desarrollo, el panel acepta la sesión desde `localhost` y desde las IP de red de la Mac (`src/lib/origenes.ts`).

**Por un túnel (ngrok):** poné la URL del túnel en `NEXT_PUBLIC_SITE_URL` de **`.env.local`** (le gana a `.env`) y agregá su dominio a `allowedDevOrigins` en `next.config.ts`. Si la URL de `NEXT_PUBLIC_SITE_URL` no coincide con la dirección desde la que se usa el panel, los guardados de `/admin` responden 403.

## 4. Qué probar

### Recorrido del sitio

| Ruta | Qué mirar |
|---|---|
| `/` | Home completo: hero, servicios, proyectos, tipologías, materiales, fabricación, proceso (animación con scroll), caso 85 departamentos, cierre con CTA |
| `/muebles-a-medida` y `/muebles-a-medida/cocinas` | Hub y página de tipología (hay 7) |
| `/proyectos` y `/proyectos/<uno>` | Listado y caso de estudio |
| `/materiales` | Catálogo con filtros y ficha de placa |
| `/constructoras` | Landing B2B con formulario de obra |
| `/nosotros`, `/fabricacion` | Páginas institucionales |
| `/presupuesto`, `/contacto` | Formularios |
| `/politica-de-privacidad`, `/cualquier-cosa` | Legal y 404 |

Probalo también en celular: abrí las herramientas del navegador (F12) y activá el modo dispositivo, o entrá desde el teléfono a `http://IP-DE-TU-PC:3000` si están en la misma red.

### Formularios

1. Enviá un pedido desde `/presupuesto` y otro desde `/constructoras`.
2. Entrá a **/admin → Consultas**: tienen que aparecer ahí, con sus adjuntos.
3. **No llega ningún email.** Es lo esperado: el envío se configura después del MVP.

### Editar desde el panel

Cambiá un texto del **Home** y publicalo; en el sitio se tiene que ver al recargar. La guía completa para editar está en `docs/GUIA-EDICION.md`.

## 5. Lo que vas a ver y es normal

- **Imágenes de ejemplo**: dibujos con la marca "Ejemplo", en lugar de fotos.
- **Etiquetas "Ejemplo"** en datos y páginas sin confirmar. Se apagan cuando TRES D valida el contenido.
- **Sin ícono en la pestaña** del navegador (favicon), porque espera el logo definitivo.
- **Sin emails ni anti-spam de Cloudflare.** Los formularios igual se protegen con un campo trampa y un límite de envíos: 5 cada 10 minutos por persona. Si probás muchas veces seguidas, vas a ver el error de "demasiados envíos"; reiniciá `pnpm dev` y listo.
- La primera visita a cada página en `pnpm dev` tarda unos segundos, porque compila en el momento. La versión de producción (`pnpm build` y después `pnpm start`) es mucho más rápida.

## 6. Pendiente para después del MVP

| Qué | Paso | Depende de |
|---|---|---|
| Fotos reales, texturas de placas, logo, favicon | 4.6b | Fotos y logo de TRES D |
| Datos reales (WhatsApp, emails, dirección, zona, catálogo) y validar páginas | 4.6a | TRES D |
| Email de consultas, anti-spam Turnstile, analytics, Search Console | 4.7b | Cuentas (PH-041) |
| Hosting, dominio, HTTPS, migraciones de base | 4.7b | Decisión de hosting (D-013) y dominio (PH-010) |
| Medición de performance real con PageSpeed | 4.3 | Sitio publicado |
| Pruebas con lector de pantalla y dispositivos reales | 4.6c | Usuaria |
