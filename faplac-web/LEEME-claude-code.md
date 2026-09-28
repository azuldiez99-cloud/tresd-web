# Catálogo Faplac: instrucciones de carga

Esta carpeta tiene todo lo necesario para cargar las placas Faplac en la web.

## Contenido

| Ruta | Qué es |
|---|---|
| `placas-faplac.json` | Datos de las 57 placas (línea, modelo, categoría, acabado, RH, ficha comercial). |
| `imagenes/<id>.jpg` | Foto principal de cada placa. El nombre del archivo es **exactamente** el `id` del JSON + `.jpg`. |
| `imagenes/muestras/<id>_muestra.jpg` | Foto secundaria (solo Línea Imperial). Está listada en `imagenes_extra`. |
| `mapeo-fotos.csv` | Trazabilidad: nombre original de cada foto (`imgNN.jpg`) → archivo nuevo. |
| `descartadas/` | Fotos del lote original que no son placas o están duplicadas. **No cargar.** |
| `revision-placas.html` | Vista previa visual para control humano. No se sube a la web. |

## Cómo unir datos e imágenes

- La clave única es `id`, con formato `linea_modelo` en minúsculas, sin tildes ni ñ y con espacios convertidos a guiones (ej. `urban-concept_home`, `imperial_castano`).
- La imagen de cada placa está en `imagen.ruta` (ej. `imagenes/imperial_castano.jpg`), y `imagen.archivo == nombre_archivo_sugerido == id + ".jpg"`.
- **No usar `codigo_faplac` como clave**: los códigos 135 (Lino Blanco, Blanco Nature, Blanco) y 303 (Lino Negro, Negro) se repiten entre líneas.
- `ficha.combinaciones_sugeridas[].id` apunta al `id` de otra placa. Sirve para enlazar las fichas entre sí ("Combina con…").

## Casos especiales

- `imagen.disponible: false` → **Nature / Blanco Nature**. El catálogo no trae foto de esta placa. Mostrar un placeholder o no publicarla hasta tener la imagen.
- `imagen.origen: "color_plano_generado"` → 7 unicolores (Terracota, Gris Tapir, Gris Basalto, Gris Caliza, Amatista, Jade y Blanco de Lisos). El PDF los dibuja como color plano, sin foto, así que su imagen es una muestra de color generada a partir del catálogo. Sirve para publicar, pero conviene reemplazarla por la foto oficial cuando esté disponible, manteniendo el mismo nombre de archivo.
- `ficha.origen_combinaciones`: `catalogo_faplac` indica que las combinaciones son las oficiales (Línea Imperial); `propuesta_propia` indica que son sugerencias del taller.
- `disponible_rh: true` → la placa también se fabrica en tablero resistente a la humedad (12 diseños). Conviene mostrarlo como insignia o filtro.

## Filtros sugeridos para la web

`categoria_web` (Maderados, Unicolores, Piedras, Hilados), `linea`, `acabado` y `disponible_rh`.

## Resolución de imágenes

Las fotos salen del PDF y muchas son chicas (unos 400×200 px). Alcanzan para miniaturas y tarjetas. Para vistas grandes o zoom, reemplazalas por las fotos oficiales de faplaconline.com.ar (1200×1200) **conservando el mismo nombre de archivo**. Así no hay que tocar el JSON.
