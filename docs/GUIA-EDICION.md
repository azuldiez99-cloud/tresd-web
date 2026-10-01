# Guía de edición del sitio de TRES D

Esta guía explica cómo cambiar el contenido del sitio sin tocar código: textos, fotos, proyectos, placas, datos de contacto y lo que Google muestra. Todo se hace desde el **panel de administración**.

---

## 1. Entrar al panel

- Abrí **`tu-dominio/admin`** (por ejemplo, `tresd.com.ar/admin`) e ingresá con tu email y contraseña.
- Hay dos tipos de usuario:
  - **Administrador**: puede todo, incluidos los usuarios, las redirecciones y la analítica.
  - **Editor**: carga y publica contenido, fotos, placas y proyectos, y atiende las consultas.
- Si olvidaste la contraseña, usá "¿Olvidaste tu contraseña?" en la pantalla de ingreso (funciona cuando esté configurado el envío de emails, Paso 4.7; mientras tanto, pedile a un administrador que te la cambie).

## 2. Cómo está organizado

El menú de la izquierda tiene cinco grupos:

| Grupo | Qué hay | Para qué |
|---|---|---|
| **Contenido** | Home, Páginas, Tipologías, Proyectos, Guías, Testimonios | Lo que se lee en el sitio |
| **Catálogo** | Placas, Líneas de placas, Familias de placas, Acabados | El catálogo de `/materiales` |
| **Consultas** | Consultas, Adjuntos de consultas | Los pedidos de presupuesto que llegan por el sitio |
| **Biblioteca** | Todas las fotos y archivos | Subir y ordenar imágenes |
| **Configuración** | Contacto, Navegación, Footer, Ajustes, Redirecciones, Usuarios | Datos y textos que se repiten en todo el sitio |

## 3. Lo básico: guardar, ver y publicar

- **Guardar borrador**: guarda sin publicar. Nadie lo ve en el sitio.
- **Publicar cambios**: lo publica. **El sitio se actualiza al instante**, no hace falta avisarle a nadie.
- **Vista previa en vivo** (en Home, Páginas, Tipologías y Proyectos): muestra la página mientras escribís, en celular, tablet y computadora. Usala antes de publicar.
- **Versiones**: Home, Páginas, Tipologías y Proyectos guardan su historial; si algo sale mal, podés volver a una versión anterior.
- Casi todos los campos tienen una ayuda gris debajo: leela, dice para qué sirve y cuánto texto entra.

### "Contenido de ejemplo"

Muchos documentos traen la casilla **Contenido de ejemplo** (a la derecha). Marca lo que todavía no es real: textos de muestra, imágenes ilustrativas, datos sin confirmar.

- Mientras está marcada, la página **no aparece en Google** y en el sitio se ve la etiqueta "Ejemplo".
- Cuando el contenido ya es real y lo revisaste, **desmarcala y publicá**: la página entra sola al mapa del sitio para Google.
- La lista completa de lo que falta confirmar está en `docs/PLACEHOLDERS.md`.

## 4. Tareas frecuentes

### Cambiar un texto o una sección del home

1. **Contenido → Home**.
2. Cada sección es un bloque (Hero, Quiénes somos, Servicios, Proyecto destacado, Proceso…). Abrí el que quieras y editá sus textos.
3. Podés **reordenar** las secciones arrastrándolas, **ocultar** una sin borrarla ("Ocultar sección") y cambiar su **Fondo** (Crema, Lino, Carbón, Nogal).
4. Los botones tienen **Texto** y **Acción**: ir a un link, abrir el formulario de presupuesto o abrir WhatsApp.
5. Revisá la vista previa y **Publicar cambios**.

### Cambiar una foto

1. **Biblioteca → Crear nuevo** y subí la foto (hasta 15 MB).
2. Completá:
   - **Texto alternativo**: qué se ve y por qué importa ("Cocina en melamina roble con isla y alacenas hasta el techo"). Lo leen los lectores de pantalla y Google. Es obligatorio.
   - **Origen de la imagen**: Foto real, Render, Imagen generada, Stock o Gráfica. Solo una **foto real** puede presentarse como un trabajo hecho.
   - **Punto focal**: tocá en la foto el centro de lo importante. Así, cuando se recorta para celular, no se pierde el mueble.
3. Volvé al documento (el home, un proyecto, una placa) y elegí la foto nueva en su campo de imagen. **Publicar cambios**.

Buenas fotos para el sitio:

- **Tamaño**: 2560 px de ancho o más para las que van a pantalla completa y 1600 px o más para el resto, en JPG de alta calidad. El sistema genera solo los tamaños y formatos livianos.
- **Nombre del archivo** descriptivo antes de subirlo: `placard-melamina-blanca-puertas-corredizas.jpg`, no `IMG_2034.jpg`.
- **Estilo**: luz natural lateral, verticales derechas, el mueble como protagonista, nada de filtros ni HDR exagerado.
- **Fotos que conviene tener**:
  - una horizontal y una vertical por tipo de mueble;
  - detalles: cantos, uniones, herrajes, interiores de cajones;
  - el taller trabajando: corte, canteado, CNC, armado;
  - el equipo, con permiso;
  - una instalación en obra;
  - en el edificio de 85 departamentos, la misma toma en 3 unidades para mostrar que todas quedan iguales;
  - las placas con luz difusa y de frente.

### Agregar o editar un proyecto

1. **Contenido → Proyectos → Crear nuevo**.
2. Datos principales:
   - **Título**, **Tipo de proyecto**, **Unidades**, **Año**, **Ubicación**, **Alcance**.
   - **Cliente**: solo con permiso. Marcá "El cliente autorizó que se lo nombre".
   - **Resumen**: una o dos frases; se usa también en los listados.
3. Imágenes:
   - **Portada** (obligatoria).
   - **Galería por ambiente**: cocina, baño, dormitorio… cada foto con su ambiente y un epígrafe si hace falta.
   - Si las imágenes no son fotos de esa obra, marcá **Imágenes ilustrativas (demostración conceptual)**: el sitio muestra el aviso "Imágenes ilustrativas" y no las presenta como la obra real.
4. Contenido y relaciones:
   - **Relato del proyecto**: el caso contado con texto, citas y fotos.
   - **Tipologías** y **Materiales usados**: arman los links a esas páginas.
   - **Destacado**: lo lleva al home.
5. **Publicar cambios**. Aparece solo en `/proyectos` y en su página propia.
6. El orden de la lista se cambia arrastrando en **Proyectos**.

### Agregar o editar una placa del catálogo

1. **Catálogo → Placas → Crear nuevo**.
2. Datos de la placa:
   - **Nombre** tal como lo dice la marca, más **Código** y **Marca** si los tenés.
   - **Línea**: la sección de `/materiales` donde aparece. Sin línea, la placa no se muestra.
   - **Familia** (Maderados, Unicolores, Piedras, Hilados), **Tono** (claro, medio, oscuro) y **Acabado**.
3. Imágenes:
   - **Textura (imagen cuadrada)**: la muestra de cerca, de 1200 px o más. Si todavía no la tenés, la placa se muestra con "Imagen próximamente".
   - **Imagen de ambiente**: opcional.
4. Otros datos:
   - **Carácter y uso**: dos o tres oraciones sobre qué evoca y dónde queda bien. Se lee sobre la textura, así que mejor corto.
   - **Estilos recomendados**: escribí cada uno y Enter (Nórdico, Minimalista…).
   - **Combina con**: hasta 6 placas que quedan bien con esta. Aparecen en su ficha, en ese orden, y cada una abre la suya.
   - **Espesores** y **Formato**.
   - **Disponible**: si la desmarcás, deja de mostrarse (y tampoco aparece en el "Combina con" de otras).
   - **También en RH**: si se fabrica también en tablero resistente a la humedad.
   - **Destacada**: aparece primero en el catálogo.
5. **Guardar**. Aparece en `/materiales` con sus filtros; no hace falta nada más.
6. Las familias y los acabados se editan en su propia sección del Catálogo.

### Muestrario de placas del home

Es la sección **Muestrario de placas** del home (también está en Constructoras y Arquitectos): dos filas de muestras que se mueven cuando el mouse entra en la sección (en el celular, solas).

- **Fila 1** y **Fila 2**: las placas de cada fila, **en el orden en que aparecen**. Arrastralas para reordenarlas. Conviene alternar maderas, lisos, piedras y textiles, y tonos claros y oscuros. Una placa sin foto o no disponible no se muestra.
- **Titular** y **Línea de datos**: los números se completan solos con el catálogo publicado. Escribí `{total}` (diseños), `{decena}` (el total redondeado hacia abajo: 57 → 50), `{lineas}` y `{rh}` (resistentes a la humedad). Por ejemplo: "Más de {decena} diseños para tu mueble".
- El orden inicial salió de `faplac-web/muestrario.json`.

### Líneas de placas (secciones de `/materiales`)

**Catálogo → Líneas de placas**. Cada línea (Imperial, Nórdica…) es una sección de `/materiales` con su **Nombre** y su **Bajada** (una o dos líneas). El orden de la lista es el orden de la página: arrastralas para cambiarlo. Una línea sin placas no aparece.

### Tipologías (cocinas, placares, baños…)

**Contenido → Tipologías**. Cada una es una página de `/muebles-a-medida`. Tiene:

- **Nombre** y **Titular (H1)**, que es lo que la gente busca: "Cocinas a medida".
- **Resumen**, **Imagen de portada** y **Galería** (de 3 a 12 fotos).
- **Materiales sugeridos**, **Proyectos relacionados** y **Tipologías afines**.
- **Contenido adicional**: textos y preguntas frecuentes.

Los títulos de las secciones que comparten todas las tipologías ("Qué resolvemos", "Cómo trabajamos"…) están en **Ajustes → Páginas de tipología**.

### Páginas (Nosotros, Fabricación, Contacto, Constructoras, Arquitectos, Servicio de taller, legales…)

- **Contenido → Páginas**. Cada página tiene **Título**, **Bajada** y sus secciones, que se agregan como en el home.
- **Botones del encabezado** (opcional): un botón y WhatsApp debajo de la bajada. Lo usa el Servicio de taller ("Enviá tu despiece").
- **Una página nueva se publica sola** en `tu-dominio/su-slug`. El **Slug** es la parte de la URL y se completa solo; ver "Cambiar una URL".
- La **Política de privacidad** es una página más. Si cambian los datos que piden los formularios o se agrega Google Analytics, **hay que actualizarla**.

### Servicio de taller (/servicio-de-taller)

Es la página para carpinteros y profesionales que mandan su despiece. Se edita en **Contenido → Páginas → Corte de placas a medida, pegado de canto y perforado**. Tiene, en orden:

- **Fabricación propia**: las cuatro cosas que hace el taller (corte, pegado de canto, CNC y perforado), cada una con su foto. Las que vienen cargadas son **de ejemplo**: reemplazalas por fotos de la máquina trabajando.
- **Proceso**: los cuatro pasos, de "Enviá tu despiece" a "Retirás o te lo enviamos".
- **Qué necesitamos (lista y despiece)**: la lista de lo que hay que mandar y una tabla con un despiece de ejemplo. Cada fila de la tabla tiene pieza, medidas, cantidad y canto. En "El archivo", reemplazá "(a definir por TRES D)" por los formatos con los que trabajan.
- **Muestrario de placas**, con el link al catálogo.
- **Formulario de taller**: el titular, el texto y lo que se lee después de enviar ("Qué sigue").

En el texto de la página se dice **"pegado de canto"**, no "canteado". "Canteado" va solo en la descripción de la pestaña SEO, porque es como lo busca la gente en Google. Mientras la página siga marcada como **Contenido de ejemplo**, Google no la indexa: destildalo cuando tengan las fotos y los datos.

### Guías (/guias)

**Contenido → Guías**. Son artículos que responden dudas antes de encargar un mueble ("Cómo elegir la melamina", "Medidas de un placard"). Cada una tiene su página en `/guias/su-slug` y aparece sola en el listado de `/guias`. Tiene:

- **Título (H1)**, escrito como lo buscaría alguien, y **Resumen**.
- **Imagen de portada** (opcional, horizontal).
- **Contenido**, que se arma con tres tipos de bloque: **Texto** (cada "Título 2" suma una entrada al índice "En esta guía"), **Tabla de medidas** (qué se mide y la medida, con la unidad) e **Imagen** con epígrafe.
- **Tipologías relacionadas** (hasta 3): se muestran al pie de la guía, y la guía aparece en la página de cada una, en "Para leer antes de decidir".
- **Revisada el**: la fecha en que TRES D revisó el contenido. Se muestra en la guía.

Las guías que vienen cargadas son **de ejemplo**: usan medidas de referencia del rubro. Antes de publicarlas como reales, revisalas, cargá la fecha de revisión y destildá "Contenido de ejemplo". El título, la bajada y el cierre de `/guias` se editan en **Páginas → Guías**; los títulos que comparten todas las guías, en **Ajustes → Guías**.

### Datos de contacto y WhatsApp

**Configuración → Contacto**. Cada dato (teléfono, WhatsApp, email, dirección, localidad, horarios…) tiene dos partes:

- **Valor**: el dato. El WhatsApp va **solo con números**, con código de país y sin "+": `5492995958060`.
- **Confirmado**: marcalo cuando el dato es el definitivo. Google solo recibe datos confirmados, y un dato sin confirmar no se publica cuando se apagan los avisos de ejemplo.

En la misma pantalla están también:

- la **zona de trabajo**, con las localidades por provincia; es la lista que se ve en Nosotros y en Contacto;
- las **redes**;
- los **mensajes de WhatsApp**, el texto con el que se abre la conversación, uno por contexto: general, obra, tipología, placa y servicio de taller.

### Menú y footer

- **Configuración → Navegación**: los ítems del menú (con sus submenús) y el botón de presupuesto del header.
- **Configuración → Footer**: la frase, las columnas de links, los links legales y si se muestran los datos de contacto.

### Lo que Google muestra (SEO)

Páginas, Tipologías, Proyectos y Home tienen una pestaña **SEO**:

- **Título**: lo que aparece en Google y en la pestaña del navegador. Hasta **60 caracteres**; el sitio le agrega " · TRES D Amoblamientos".
- **Descripción**: el texto debajo del título en Google. Entre **140 y 160 caracteres**: qué es, un beneficio y una acción ("Pedí tu presupuesto").
- **Imagen**: la que se ve al compartir el link por WhatsApp o redes; si no ponés una, se usa la principal.
- **Ocultar de los buscadores**: para páginas que no tienen que aparecer en Google, como la política de privacidad.

La plantilla del título y la descripción por defecto están en **Ajustes → General → SEO por defecto**.

### Cambiar una URL (slug)

Si cambiás el **Slug** de algo ya publicado, el sistema crea **solo** una redirección desde la dirección vieja: los links y Google no se rompen. Las redirecciones se ven en **Configuración → Redirecciones**.

### Consultas que llegan por el sitio

- **Consultas** reúne cada pedido de `/presupuesto`, del formulario de obras de `/constructoras` y del servicio de taller (tipo **Servicio de taller**, con las placas, la cantidad, si lleva canto, perforado o CNC, la entrega y el plazo). Cada uno trae:
  - los datos de la persona y qué necesita;
  - los adjuntos (planos, fotos o el despiece);
  - desde qué página llegó y de qué campaña.
- Usá el **Estado** (Nueva, En curso, Presupuestada, Cerrada) y las **Notas internas** para el seguimiento; filtrá la lista por estado o tipo.
- Cada consulta nueva también llega por email, en cuanto esté configurado el envío (Paso 4.7).
- El mensaje de éxito, el error y el email de acuse al cliente se editan en **Ajustes → Formularios**.

### Textos fijos del sitio

**Configuración → Ajustes** tiene, por pestañas:

- los textos que comparten las tipologías, los proyectos, las guías y la ficha de una placa (entre ellos, "Pedir corte en este material");
- la **página no encontrada** (404);
- los **formularios**;
- el **aviso de imágenes ilustrativas**;
- el interruptor **Mostrar avisos de contenido de ejemplo**, que se apaga una sola vez, al lanzar, cuando todo el contenido es real.

## 5. Qué conviene evitar

- **Borrar** una foto de la Biblioteca que se usa en otro lado: primero reemplazala en el documento.
- Presentar como obra propia imágenes que no lo son: para eso están "Origen de la imagen" e "Imágenes ilustrativas".
- Nombrar clientes o publicar testimonios sin su permiso.
- Títulos en mayúsculas o con signos de exclamación: el diseño ya da la jerarquía.
- Cambiar slugs sin necesidad: funciona, pero la URL nueva tarda en posicionarse en Google.

## 6. Cuándo llamar al desarrollo

- Una sección o un tipo de página que no existe (el panel solo arma con las secciones disponibles).
- Cambiar colores, tipografías o el diseño de una sección.
- Problemas para ingresar, usuarios nuevos de administrador, dominio, emails que no llegan.
- Cualquier error que se repita: anotá la página, qué hiciste y, si podés, una captura.
