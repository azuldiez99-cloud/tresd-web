# 05 — Backend y CMS (Payload)

> Leer para: modelo de contenido, colecciones, globals, bloques, permisos, formularios, emails y media.
> Objetivo: **que TRES D pueda cambiar cualquier contenido sin programador** y sin romper el diseño.

---

## 1. Principios de modelado

1. **Contenido ≠ diseño.** El CMS guarda *qué* se dice y *qué* se muestra; el código decide *cómo* se ve. El editor elige entre opciones cerradas (tema de fondo, variante de layout), nunca escribe CSS ni elige colores libres.
2. **El editor no puede romper el diseño:** límites de caracteres en titulares, cantidad mín./máx. de imágenes por galería, relaciones de aspecto recomendadas en la ayuda del campo, campos obligatorios donde el diseño lo necesita.
3. **Todo campo tiene `label` y `admin.description` en español claro**, pensado para alguien no técnico ("Frase corta, máx. 8 palabras. Aparece sobre la foto principal.").
4. **Placeholders explícitos:** los documentos con datos no confirmados tienen `esPlaceholder: true` (ver `docs/11` §5).
5. **Orden editable:** listas que se muestran en el sitio tienen campo `orden` o se ordenan arrastrando (`orderable`).
6. **Visibilidad editable:** cada sección/bloque puede ocultarse sin borrarse (`oculto: boolean`).

---

## 2. Usuarios y roles

Colección de usuarios (auth). El slug quedó como `users` (convención de Payload; ya existía un admin al llegar al Paso 1.3); en el panel se llama "Usuarios". El primer usuario que se crea es siempre `admin`.

| Rol | Puede |
|---|---|
| `admin` | todo: usuarios, ajustes, redirecciones, esquema |
| `editor` | crear/editar/publicar contenido, catálogo, media; leer y gestionar consultas. **No** gestiona usuarios ni `Ajustes > técnico` |

Acceso público: solo lectura de documentos **publicados**. Borradores solo con sesión. Funciones de acceso en `src/access/` (`isAdmin`, `isEditorOrAdmin`, `publishedOrLoggedIn`).

---

## 3. Colecciones

> Todas con `timestamps`, `versions: { drafts: true }` donde se indica, labels en español, `admin.group` y `useAsTitle`.

### `media` · grupo *Biblioteca*
Upload. Campos: `alt` (**obligatorio**, texto descriptivo real), `caption`, `credito`, `tipoOrigen` (`foto-real` | `generada` | `render` | `stock` | `grafica` para logos, Paso 1.6) **obligatorio**, `esPlaceholder`, `focalPoint`. Tamaños generados (`imageSizes`): 480, 768, 1080, 1440, 1920, 2560 px de ancho + `blurDataURL`. Formatos de salida WebP/AVIF vía `next/image`. Límite de subida 15 MB; aviso si el ancho < 1920 para imágenes que van a pantalla completa.

### `paginas` · *Contenido* · drafts
Páginas institucionales armadas con bloques: el hub `/muebles-a-medida` (slug `muebles-a-medida`, Paso 3.1), Nosotros, Fabricación, legales, y cualquier página futura. Campos: `titulo` (el H1), `slug`, `bajada` (debajo del H1), `layout` (blocks: los genéricos de §5 más Qué fabricamos y Llamado a presupuesto; dentro de páginas, Qué fabricamos usa `dbName: que_fab` por el límite de 63 caracteres de Postgres), `seo` (plugin), `esPlaceholder`.

### `tipologias` · *Contenido* · drafts · orderable
"Qué fabricamos": Cocinas, Placares, Baños y vanitorys (slug `banos`), Dormitorios, Living, Oficinas y locales, Proyectos personalizados (D-020; obras va a `/constructoras`, no es tipología). Campos: `nombre`, `slug`, `resumen` (máx. 160), `imagenPortada` (media, obligatoria), `galeria` (media[], 3–12), `contenido` (blocks), `materialesSugeridos` (rel `materiales`), `proyectosRelacionados` (rel `proyectos`), `preguntasFrecuentes` (array pregunta/respuesta), `cta` (campo `cta`), `mensajeWhatsApp`, `seo`, `esPlaceholder`.

### `proyectos` · *Contenido* · drafts · orderable
Campos: `titulo`, `slug`, `tipo` (`vivienda` | `multi-unidad` | `oficina` | `comercial`), `esConceptual` (**demostración conceptual**, muestra aviso), `ubicacion`, `anio`, `unidades` (número), `alcance` (texto corto: "Cocinas, placares y vanitorys"), `cliente` (opcional; solo con autorización → `clienteAutorizado: boolean`), `tipologias` (rel), `materiales` (rel), `resumen`, `portada`, `galeria` (array: `imagen`, `ambiente` = `cocina|living|dormitorio|placard|bano|detalle|terminacion|instalacion|resultado`, `caption`), `video` (URL del proveedor + poster), `contenido` (blocks), `destacado` (boolean), `seo`, `esPlaceholder`.

### `guias` · *Contenido* · drafts · orderable (Paso 5.4, D-043)
Artículos de búsqueda de largo plazo en `/guias/<slug>`. Campos: `titulo` (H1, máx. 70), `slug`, `resumen` (máx. 200), `portada` (opcional), `contenido` (bloques propios de lectura, sin fondo: `guiaTexto` — texto enriquecido cuyos H2 arman el índice —, `guiaMedidas` — tabla concepto/medida con nota — y `guiaImagen`), `preguntasFrecuentes`, `tipologiasRelacionadas` (rel `tipologias`, máx. 3; la guía aparece en la página de cada una), `fechaRevision`, `seo`, `esPlaceholder`. El listado `/guias` es la página del CMS con slug `guias`. Textos comunes en `ajustes.plantillaGuia` y `ajustes.plantillaTipologia.tituloGuias`.

### `materiales` · *Catálogo* · orderable
Campos:
- `nombre` (obligatorio), `slug`
- `codigo` (opcional), `marca` (opcional — **solo si TRES D lo confirmó**)
- `familia` (rel `categoriasMaterial`, obligatorio): Maderas · Lisos · Texturados · Especiales (editable)
- `tono` (select fijo): `claro` | `medio` | `oscuro`
- `acabado` (relación a la colección `acabadosMaterial`, editable: mate, poro, sincronizado, brillo, soft-touch… — D-025)
- `descripcion` (una línea de carácter y uso, R-02)
- `imagenTextura` (media cuadrada, obligatoria, ≥ 1200×1200)
- `imagenAmbiente` (media, opcional)
- `colorReferencia` (HEX aproximado: para ordenar y como fondo mientras carga)
- `espesores` (array de números en mm), `formato` (texto, p. ej. "1830 × 2600 mm")
- `disponible` (boolean), `destacado` (boolean), `notas`
- `esPlaceholder`

> **D-014:** "Oscuros" y "Claros" del brief son **tonos**, no familias; se modelan como una segunda faceta de filtro combinable con la familia (p. ej. *Maderas + Oscuro*).

### `categoriasMaterial` · *Catálogo* · orderable
`nombre`, `slug`, `descripcion` corta, `imagen` opcional.

### `acabadosMaterial` · *Catálogo* · orderable (D-025)
`nombre`, `slug`. Reemplaza la lista `ajustes.acabadosMaterial` del plan original: como colección, el acabado es un selector real en la ficha de la placa y TRES D puede sumar acabados sin código.

### `adjuntosConsultas` · *Consultas*
Upload privado (solo editor/admin lo leen), carpeta `adjuntos-consultas/` fuera de git. PDF, JPG, PNG, DWG, y DXF, Excel y CSV para los despieces (D-050); máx. 10 MB por archivo (hook).

### `testimonios` · *Contenido*
`texto`, `autor`, `rol/empresa`, `proyecto` (rel), `autorizado` (**obligatorio `true` para mostrarse**). Si no hay testimonios autorizados, la sección no existe en el sitio. **Nunca** se crean testimonios de ejemplo en el seed.

### `consultas` · *Consultas* (formularios)
Campos: `tipo` (`particular` | `profesional` | `obra` | `taller` | `otra`), `nombre`, `email`, `telefono`, `localidad`, `tipologias` (rel, múltiple), `mensaje`, `unidades` (obra), `etapaObra` (obra), `plazoEstimado`, `adjuntos` (upload a colección privada `adjuntosConsultas`, PDF/JPG/PNG/DWG, máx. 10 MB c/u), `origen` (ruta de la página), `utm` (grupo), `estado` (`nueva` | `en-curso` | `presupuestada` | `cerrada`), `notasInternas`, `consentimiento` (boolean + fecha).
Acceso: **create solo desde el server action** (no por REST público); read/update `editor+`. Retención: documentar en política de privacidad.

### `productos` · *Tienda* (Fase 5, oculta)
Modelada pero sin rutas públicas mientras `ajustes.flags.mostrarProductos = false` (D-008).

### Plugins
- `@payloadcms/plugin-seo` en `paginas`, `tipologias`, `proyectos`, `guias` (title, description, image, con generadores por defecto).
- `@payloadcms/plugin-redirects` para 301 editables.

---

## 4. Globals

| Global | Contenido |
|---|---|
| `home` (drafts) | `layout`: lista ordenada de bloques de sección (§5). Permite reordenar, ocultar y editar cada sección del home. `seo`. |
| `contacto` | Cada dato como grupo `{ valor, confirmado }`: `telefono`, `whatsapp`, `email`, `direccion`, `localidad`, `provincia`, `codigoPostal`, `coordenadas`, `horarios`, `googleBusinessUrl`, `mapsUrl`. Además `zonaTrabajo` (array de localidades/regiones), `redes` (array `{ red, url }`), `mensajesWhatsApp` (por contexto: general, obra, tipología). |
| `navegacion` | `items` (label + link + hijos opcionales), `ctaHeader` (campo `cta`). |
| `footer` | `frase`, `cta`, `textoMarca`, `columnas` (título + links), `linksLegales`, `mostrarDatosContacto`, `tituloContacto`. |
| `ajustes` | `nombreSitio`, `marca` (`logo` sobre fondos claros y `logoSobreOscuro`, D-028), `seoPorDefecto` (plantilla de title, description, OG image), `flags` (`mostrarProductos`, `mostrarTestimonios`, `mostrarAvisosPlaceholder`), `textosFormulario` (éxito, qué sigue, error, acuse opcional al cliente), `plantillaTipologia` (títulos de las secciones que comparten las páginas de tipología y los textos de sus links, con valores por defecto; Paso 3.1), `plantillaProyecto` (galería, proyecto siguiente y los dos cierres: general y de obras de múltiples unidades; Paso 3.3, D-034), `plantillaCatalogo` (botón de consulta por WhatsApp y rótulo "Usala en" de la ficha de una placa; Paso 3.4, D-035), `analytics` (solo admin). |

Agregados en el Paso 1.3: `contacto.zonaResumen` (frase corta de zona, PH-005) y `contacto.mensajesWhatsApp.material`; `navegacion.items[].soloMobile` (Nosotros, D-021) y `navegacion.ctaHeaderMobile` ("Presupuesto").

**Regla de datos de contacto:** la UI muestra el `valor` (con badge si no está confirmado, en entornos no productivos); el **schema.org solo publica datos con `confirmado: true`**.

---

## 5. Bloques (secciones)

Un bloque de Payload por sección del home + bloques genéricos para páginas. Config en `src/blocks/<Nombre>/config.ts`, componente en `components/sections/<Nombre>/`. Registro único en `src/blocks/index.ts` que mapea `blockType → componente`.

Campos comunes a todos los bloques: `idAncla`, `tema` (`crema` | `lino` | `carbon` | `nogal` | `cobre`), `oculto`.

| Bloque | Campos específicos principales |
|---|---|
| `hero` | `titular` (máx. 60 car.), `bajada` (máx. 160), `media` (imagen o video + poster), `tonoHeader` (claro/oscuro: texto del menú sobre la foto, D-031), `ctaPrimario`, `accesoB2B` (texto + link, D-017) |
| `quienesSomos` | `eyebrow`, `titular`, `texto` (máx. 400), `imagenes` (2–3), `puntos` (array 3–4: título corto + frase) |
| `servicios` | `titular`, `items` (por tipo de cliente: título, frase, imagen, link) |
| `experiencia` | `titular`, `texto`, `proyectos` (rel, 3–6), `cifras` (array opcional **solo con dato confirmado**), `cta` |
| `queFabricamos` | `titular`, `tipologias` (rel, ordenadas), `tarjetaObras` (grupo opcional: título, imagen, link → `/constructoras`; D-020), `variante` (`mosaico` | `tira`) |
| `materialesAdelanto` | `titular`, `texto`, `materiales` (rel 6–12) o "destacados automáticamente", `cta` |
| `fabricacion` | `titular`, `texto`, `media` (galería/video), `capacidades` (array: nombre + imagen + frase; p. ej. corte, canteado, CNC, armado, instalación) |
| `proceso` | `titular`, `pasos` (array 3–7: número automático, título, frase, imagen) |
| `proyectoDestacado` | `proyecto` (rel), `titular`, `bajada`, `imagenesSeleccionadas`, `cta` |
| `ctaPresupuesto` | `titular`, `texto`, `ctaPrimario`, `mostrarWhatsApp` |
| `contacto` | `titular`, `cta` (a `/presupuesto`), `mostrarMapa`, `mostrarDatos` (sin formulario, D-022) |
| `zonaTrabajo` | `titular`, `texto`, `cta`; las localidades salen del global Contacto (D-036, páginas) |
| Genéricos | `textoRico`, `galeria`, `cita`, `imagenCompleta`, `split`, `preguntasFrecuentes` |

### Campos reutilizables (`src/fields/`)
- `link`: tipo `interno` (relación a paginas/tipologias/proyectos/guias) | `ruta` (ruta fija del sitio: `/constructoras`, `/presupuesto`, `/#proceso` — cubre las anclas) | `externo` (URL); `nuevaPestana`.
- `cta`: `label` (máx. 28), `link`, `variante` (`primario` | `secundario`), `accion` (`link` | `whatsapp` | `presupuesto`), `idTracking`.
- `slug`: se genera **una sola vez** desde el título/nombre si está vacío (sin tildes, ñ → n); después solo cambia a mano. Único, validado kebab-case. Si cambia en un documento publicado, un hook crea la redirección 301 (D-025).
- `datoContacto`: grupo `{ valor, confirmado }` del global Contacto.

Campos sumados en el Paso 1.3 a colecciones: `tipologias.titular` (H1 con la búsqueda) y `tipologias.tipologiasAfines` (docs/06 §1.5); `proyectos.galeria[].ambiente` incluye `oficina` (alcance del caso de 85 departamentos); `consultas.empresa` y el grupo `consultas.obra` (unidades, etapa, plazo, tipologías por unidad).
- `esPlaceholder`: checkbox en el sidebar, con descripción "Marcar si este contenido es de ejemplo y todavía no es real".
- `tema`: select cerrado de fondos.

---

## 6. Formularios y notificaciones

Flujo de `/presupuesto` y del formulario B2B de `/constructoras#cotizar` (los dos únicos formularios; `/contacto` no tiene formulario, D-022):

1. Server Action valida con `zod` (esquema compartido en `src/lib/forms/schemas.ts`).
2. Verifica Turnstile + honeypot + rate limit (por IP, p. ej. 5/10 min).
3. `payload.create({ collection: 'consultas', overrideAccess: true, data })`.
4. Hook `afterChange` (operación `create`) envía:
   - **Notificación interna** a `CONTACT_NOTIFY_EMAIL` con todos los datos y link al documento en `/admin`.
   - **Acuse al cliente** (opcional, activable en `ajustes`) con texto editable y link de WhatsApp.
5. Respuesta al usuario con estado de éxito (ver `docs/09` §4).

Emails: adaptador `@payloadcms/email-resend` con dominio verificado; plantillas simples en HTML accesible (texto plano alternativo).

**Implementado (Paso 3.2, formulario de obra):** `src/lib/forms/`: esquema zod compartido (`obra.ts`, también valida en el navegador), server action `enviarConsultaObra` (`acciones.ts`, funciona sin JS), guardado con `overrideAccess` (`guardar.ts`: adjuntos primero en `adjuntosConsultas`; si uno no se puede leer, se borran los ya subidos y el error vuelve al campo del adjunto), honeypot (campo `sitio_web`) y límite de 5 envíos válidos cada 10 minutos por IP (`limite.ts`, en memoria del proceso; no se aplica en `next dev`). 

**Implementado (Paso 3.6, D-037):** `/presupuesto` sobre la misma base (`presupuesto.ts`, recorrido común en `acciones.ts`, piezas compartidas en `comun.ts` y `src/components/forms/`). Turnstile (`turnstile.ts`) se activa con `TURNSTILE_SITE_KEY`/`TURNSTILE_SECRET_KEY`: token rechazado → no se guarda; sin token (sin JS) o sin respuesta de Cloudflare → se guarda con nota interna. Emails en el hook `src/hooks/notificarConsulta.ts` (plantillas en `src/lib/emails/consulta.ts`): notificación a `CONTACT_NOTIFY_EMAIL` y acuse opcional (Ajustes → Formularios). Sin adaptador, Payload los escribe en la consola: el adaptador de Resend se instala en el Paso 4.7 con la cuenta y el dominio (PH-041). Consultas suma `otroMueble`; Ajustes suma el asunto del acuse y los títulos de la columna de `/presupuesto`.

**Implementado (Paso 5.7, D-050):** tercer formulario, el del servicio de taller (`taller.ts`, acción `enviarConsultaTaller`, `guardarConsultaTaller`). Consultas suma el tipo `taller` y el grupo `taller` (placas del catálogo —relación múltiple con `materiales`, solo las publicadas—, cantidad estimada, pegado de canto, perforado, mecanizado CNC, retiro o envío y plazo); `tipologias` y `otroMueble` no se muestran en ese tipo. El email de aviso lista las placas por nombre. Bloques nuevos de Páginas: `despiece` (lista numerada + despiece de ejemplo en tabla) y `formularioTaller` (con su propio "qué sigue"). Páginas suma "Botones del encabezado" (un CTA y WhatsApp, opcionales); Fabricación propia, el acceso secundario; Contacto, el mensaje de WhatsApp "Servicio de taller"; Ajustes → Catálogo, "Pedir corte en este material". Migración `20261001_034237_servicio_de_taller`.

---

## 7. Revalidación

- Hooks `afterChange`/`afterDelete` en `src/hooks/revalidate.ts`: mapean colección/global → rutas afectadas (p. ej. cambiar un material revalida `/materiales`, `/` y las tipologías que lo referencian; cambiar `contacto` revalida todo el layout).
- Usar `revalidateTag` con tags por colección (`'materiales'`, `'proyectos'`) y por documento (`'proyecto:<slug>'`) cuando convenga.

---

## 8. Seed y migraciones

- `pnpm seed` (`src/seed/index.ts`, D-026): **idempotente por clave estable** (slug o nombre de archivo): crea lo que falta y actualiza solo lo marcado con `esPlaceholder: true`; nunca toca contenido real ni cambia IDs. Los globals se cargan solo si están vacíos.
  - `pnpm seed globales`: además sobrescribe los globals (Home, Contacto, Navegación, Footer, Ajustes).
  - `pnpm seed limpiar`: borra todo el contenido de ejemplo (proyectos, tipologías, páginas, placas y media con `esPlaceholder`). Se usa antes de lanzar (D-019); después hay que revisar los globals.
  - (`payload run` descarta los argumentos con `--`: por eso son palabras sueltas.)
- Carga: 17 imágenes placeholder técnicas (docs/11 §5, generadas con sharp y la paleta de tokens.css) + 24 texturas; 4 familias y 5 acabados; 24 placas genéricas ("Madera clara 01"…) sin marca ni código; 7 tipologías con FAQ de respuestas confirmadas; 4 proyectos (el caso real de 85 departamentos con imágenes ilustrativas y 3 ejemplos marcados como tales); páginas Nosotros, Fabricación y un borrador de Política de privacidad (PH-042); globals con los datos confirmados marcados como `confirmado` y los pendientes, no.
- Familias y acabados no llevan `esPlaceholder`: son estructura del catálogo (D-014), no datos de ejemplo.
- Esquema: en desarrollo `push`; en producción **migraciones** (D-045). La inicial es `src/migrations/20260927_214349_inicial` (todo el modelo hasta el Paso 5.6). Al cambiar colecciones: `pnpm migrate:create <nombre>` y commitear la migración junto al cambio; el deploy corre `pnpm migrate` antes del build. No correr `pnpm migrate` contra la base de `pnpm dev`: Payload detecta el esquema empujado y pide confirmación porque puede perder datos.
- Después de cambiar colecciones: `pnpm payload generate:types` y `pnpm payload generate:importmap` si se agregan componentes de admin.

---

## 9. Panel de administración (experiencia del editor)

- Idioma del admin: español.
- Grupos del menú: **Contenido** (Home, Páginas, Tipologías, Proyectos, Guías, Testimonios) · **Catálogo** (Materiales, Categorías) · **Consultas** · **Biblioteca** (Media) · **Configuración** (Contacto, Navegación, Footer, Ajustes, Redirecciones, Usuarios).
- **Live Preview** en Home, Páginas, Tipologías y Proyectos (breakpoints mobile/tablet/desktop).
- Columnas por defecto útiles en listas (p. ej. Materiales: miniatura, nombre, familia, tono, disponible, placeholder).
- Vista de Consultas con filtro por estado y tipo.
- Al terminar el Paso 4.8, `docs/GUIA-EDICION.md` explica todo esto en lenguaje no técnico.
