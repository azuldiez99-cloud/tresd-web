# Evaluación — Productos y tienda B2C (Paso 5.3)

> Para la usuaria y TRES D. Decisión que la acompaña: **D-046** (mantiene D-008).
> Fecha: 2026-09-27.

## La pregunta

¿Conviene que el sitio venda muebles estándar online (con precio y pago), además de pedir presupuesto?

## Lo que ya sabemos

- TRES D **diseña, fabrica e instala a medida**. Su valor es la medición, el render, el taller propio y la instalación (docs/01 §1). Un mueble "en caja" es justo el modelo del que se diferencia (R-19).
- Prioridad comercial: **1) B2B, 2) particulares**. El precio es medio-alto y **no se posiciona como la opción barata**.
- "Tienda online" y "venta a todo el país" están en **"Futuro: no afirmar"** (docs/01 §3.6).
- Hoy **no hay productos estándar definidos**: ni medidas fijas, ni precios, ni stock (PH-035).
- El sitio ya tiene la colección `productos` modelada y oculta (D-008), así que activar algo después no parte de cero.

## Opciones

| | A. Sin tienda (hoy) | B. Línea estándar **sin pago online** | C. Tienda con pago online |
|---|---|---|---|
| Qué ve la persona | Tipologías, proyectos, presupuesto y WhatsApp | Una página `/productos` con piezas de medida fija, foto, materiales y precio "desde"; botón "Consultá por este mueble" (WhatsApp o presupuesto con el producto precargado) | Carrito, pago (Mercado Pago), envío o retiro |
| Qué necesita TRES D | Nada nuevo | 4–8 productos reales con medidas, placas y precio; plazo de entrega; si se instala o se retira | Todo lo de B + stock o plazo cierto, envío y zona, facturación electrónica, política de cambios, atención posventa online |
| Obligaciones (Argentina, a confirmar con el contador) | — | Precio claro y vigente si se publica | Las de B + **botón de arrepentimiento** (Res. 424/2020), **Data Fiscal de ARCA** visible, términos y condiciones, datos del titular |
| Trabajo en el sitio | — | Chico: página de listado y ficha sobre la colección que ya existe, schema `Product` | Grande: carrito, pagos, estados de pedido, emails, legales, pruebas |
| Riesgo para la marca | Ninguno | Bajo, si las piezas son de calidad y fotografiadas bien | **Alto**: empuja la percepción hacia "mueblería online", compite por precio con fabricantes de muebles en caja y suma una operación que TRES D hoy no tiene |

## Recomendación

1. **Ahora: A.** Mantener D-008. El sitio convierte por presupuesto y WhatsApp, que es cómo vende TRES D. Una tienda sin productos definidos sería una sección vacía o de ejemplo, que resta confianza.
2. **Primer paso, si TRES D quiere vender piezas estándar: B.** Es barato de construir, no obliga a montar logística ni pagos online y sirve para medir la demanda: cuántas consultas llegan por cada producto (`origen` e `idTracking` ya existen).
3. **C solo si B demuestra demanda sostenida** y TRES D puede cumplir entregas sin medición ni instalación. Antes, revisar con el contador las obligaciones de venta online.

## Cuándo reabrirlo (criterios)

- TRES D define **al menos 4 productos** de medida fija con precio y plazo de entrega que puede sostener.
- Tiene **fotos reales** de esos productos (no renders ni placeholders).
- Decide si se entregan **instalados, con envío o retirados** en el taller, y en qué zona.

Con esos tres puntos resueltos, B se construye en un paso (listado + ficha + `Product` en el schema + consulta con el producto precargado), sin tocar el resto del sitio.

## Datos que haría falta pedir (solo si se avanza con B o C)

Listado de productos (nombre, medidas, placas y herrajes), precio o precio "desde" y cada cuánto se actualiza, plazo de entrega, modalidad (instalado, envío o retiro), zona y, para C, stock, medios de pago, facturación y política de cambios.
