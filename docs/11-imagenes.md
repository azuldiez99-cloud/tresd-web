# 11 — Imágenes, video y placeholders

> Leer para: cualquier imagen, placeholder, video o generación de imágenes.
> **Las imágenes son protagonistas.** TRES D todavía no tiene un banco fotográfico profesional suficiente: el sitio se diseña para fotos premium y se desarrolla con imágenes de referencia **fácilmente reemplazables**.

---

## 1. Dirección de fotografía

**Sí:** fotografía editorial de interiores · arquitectura contemporánea · luz natural (lateral, cálida, sombras suaves) · materiales realistas (madera, melamina, piedra, textiles) · espacios habitables con algo de vida (un libro, una taza, textiles) · composición sofisticada (líneas rectas, verticales corregidas, aire) · colores cálidos · **el mueble como protagonista**.

**No:** imágenes con aspecto evidente de IA · personas con deformaciones · materiales irreales o texturas que se repiten · ambientes imposibles · muebles con proporciones incorrectas (alacenas que no llegan a nada, puertas sin bisagras, cajones sin tiradores posibles) · estética de render barato · stock genérico (gente sonriendo al cámara, apretones de manos) · HDR exagerado · saturación alta.

### Tipos de imagen que el sitio necesita
| Tipo | Uso | Proporciones |
|---|---|---|
| Ambiente terminado (amplio) | hero, aperturas, tipologías | 16:9, 3:2 (desktop) + recorte 4:5 (mobile) |
| Ambiente (medio) | mosaicos, proyectos | 4:5, 3:4, 1:1 |
| Detalle / terminación | calidad, fichas | 1:1, 4:5 |
| Taller / proceso | fabricación | 3:2, 4:5 |
| Instalación | proceso, caso de estudio | 3:2, 4:5 |
| Textura de placa | catálogo | 1:1, ≥ 1200 px |
| Retrato de equipo | nosotros | 4:5 |

Toda imagen importante se sube con **focal point** para que los recortes mobile/desktop funcionen.

---

## 2. Especificaciones técnicas

- Subir originales en **≥ 2560 px** de ancho para pantalla completa, ≥ 1600 px para el resto, JPG calidad alta o PNG; el sistema genera tamaños y formatos (`docs/05` §3 `media`).
- Entregar siempre AVIF/WebP vía `next/image`, con `sizes` realistas.
- Nombre de archivo descriptivo en kebab-case: `placard-melamina-blanca-puertas-corredizas.jpg`.
- `alt` obligatorio y descriptivo (ver `docs/10` §1.4). `caption` opcional.
- Nunca imágenes con texto incrustado (el texto va en HTML).

---

## 3. Video

- Hero: **imagen** por defecto. Video ambiental solo si es corto (≤ 10 s), liviano (≤ 2,5 MB mobile), sin audio, con poster y respetando reduced motion / ahorro de datos.
- Recorrido audiovisual del caso de estudio: proveedor de video (D-004) con fachada (poster + botón play). Mientras no exista material real, **placeholder reemplazable** (poster + etiqueta "Video próximamente") manejado desde el CMS.

---

## 4. Honestidad visual (regla crítica)

1. **Nunca atribuir una imagen generada a un proyecto real como si fuera documental.**
2. Toda imagen en `media` declara `tipoOrigen`: `foto-real` | `generada` | `render` | `stock`.
3. Un proyecto con `esConceptual: true` o con imágenes no `foto-real` muestra el aviso editable *"Imágenes ilustrativas. Fotos del proyecto próximamente."*
4. El caso de los 85 departamentos es real, pero sus imágenes son una **demostración conceptual** hasta tener fotos reales; su texto no dice "así quedó" sobre una imagen generada.
5. Las imágenes del taller/maquinaria no muestran máquinas que TRES D no tenga (PH-015).
6. Captions de imágenes generadas nunca mencionan ubicación, cliente ni fecha reales.

---

## 5. Placeholders (datos y contenido)

- Registro central: `docs/PLACEHOLDERS.md` (IDs `PH-XXX`).
- En el CMS: `esPlaceholder: true` en el documento; en globals, `confirmado: false` en el dato.
- **Visibles durante el desarrollo:** `PlaceholderBadge` (mono, pequeño, esquina) sobre imágenes y datos placeholder cuando `ajustes.flags.mostrarAvisosPlaceholder` está activo (por defecto: activo en dev/preview, inactivo en producción).
- **Excluidos de:** schema.org, sitemap (documentos placeholder completos), textos que afirmen hechos.
- Textos placeholder: realistas en tono y largo (nada de *lorem ipsum*), pero sin datos inventados: "Edificio residencial · 85 unidades" en lugar de "Torre Alvear, Neuquén, 2024".
- Placas placeholder: nombres genéricos (`Madera clara 01`, `Liso gris 02`, `Texturado lino 01`), sin marca ni código comercial.
- Imagen placeholder técnica (cuando no hay ni imagen generada): bloque de color `lino`/`nogal` con dibujo técnico en línea y el tipo de imagen esperada en mono ("AMBIENTE · COCINA · 16:9"). Útil para diseñar la composición sin distraer.

---

## 6. Generación de imágenes de referencia

Si se generan imágenes para desarrollar la experiencia visual:
- Usar la skill `image` si está disponible; si no, dejar placeholders técnicos y una **lista de prompts** en `docs/PLACEHOLDERS.md` para generarlas o fotografiarlas después.
- Estructura de prompt sugerida:
  > Editorial interior photograph, [ambiente], custom [tipo de mueble] in [material/color de melamina], contemporary Argentine apartment, soft natural side light, warm neutral palette (linen, walnut, charcoal), realistic proportions, straight verticals, 35mm lens, magazine quality, no people, no text.
- Revisar cada imagen generada contra la lista "No" del §1 antes de subirla; descartar sin dudar.
- Marcar `tipoOrigen: generada` y `esPlaceholder: true` al subirla.

---

## 7. Guía para la sesión de fotos real (entregar a TRES D en Paso 4.8)
Lista de tomas mínimas: 1 hero horizontal + vertical por tipología · detalles (cantos, uniones, herrajes, interiores de cajones) · taller (corte, canteado, CNC, armado) con luz cuidada · equipo trabajando (con autorización) · instalación en obra · caso multi-unidad (misma toma en 3 unidades para mostrar el "mismo estándar") · muestras de placas fotografiadas con luz difusa, frontal, fondo neutro.
