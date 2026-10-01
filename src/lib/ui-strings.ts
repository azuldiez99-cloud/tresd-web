/**
 * Textos de accesibilidad y de sistema de los componentes (docs/04 §1.3).
 * No es contenido editorial: el contenido del sitio sale del CMS.
 */
export const UI = {
  cerrar: 'Cerrar',
  nuevaPestana: '(se abre en una pestaña nueva)',
  ejemplo: 'Ejemplo',
  pausarVideo: 'Pausar video',
  reproducirVideo: 'Reproducir video',
  saltarAlContenido: 'Saltar al contenido',
  menu: 'Menú',
  navegacionPrincipal: 'Principal',
  navegacionPie: 'Pie de página',
  inicio: 'inicio',
  // Migas de pan (docs/06 §1.4): nombre del primer tramo y de la navegación.
  migaInicio: 'Inicio',
  migas: 'Ubicación en el sitio',
  escribirWhatsApp: 'Escribir por WhatsApp',
  // Link del mapa estático de la sección Contacto.
  abrirMapa: 'Abrir en Google Maps',
  // Carriles horizontales (P-STRIP).
  anterior: 'Anterior',
  // Pista visual en tarjetas que son links (aria-hidden: el nombre del link ya lo dice).
  ver: 'Ver',
  siguiente: 'Siguiente',
  // Respaldo si Ajustes → Aviso de imágenes ilustrativas está vacío (docs/11 §4).
  avisoImagenesIlustrativas: 'Imágenes ilustrativas. Fotos del proyecto próximamente.',
  // Rótulos de la ficha de una placa (P-SHEET).
  ficha: {
    familia: 'Familia',
    tono: 'Tono',
    acabado: 'Acabado',
    formato: 'Formato',
    espesores: 'Espesores',
    codigo: 'Código',
    marca: 'Marca',
    linea: 'Línea',
    rh: 'Resistente a la humedad',
    rhSi: 'También en tablero RH',
    estilos: 'Estilos recomendados',
  },
  // Muestrario animado del home (Paso 5.2d).
  muestrario: {
    fila: (n: number) => `Muestras de placas, fila ${n}`,
    linea: (linea: string) => `Línea ${linea}`,
    verPlaca: (modelo: string, linea: string | null) =>
      linea ? `Ver placa ${modelo}, línea ${linea}` : `Ver placa ${modelo}`,
  },
  // Rótulos de la ficha de un proyecto.
  proyecto: {
    tipo: 'Tipo',
    unidades: 'Unidades',
    alcance: 'Alcance',
    anio: 'Año',
    ubicacion: 'Ubicación',
    cliente: 'Cliente',
    muebles: 'Muebles',
    materiales: 'Placas',
  },
  // Listado de /proyectos: filtro por tipo y cantidad (se anuncia al filtrar).
  proyectos: {
    filtro: 'Filtrar por tipo de proyecto',
    todos: 'Todos',
    cantidad: (n: number) => (n === 1 ? '1 proyecto' : `${n} proyectos`),
    vacio: 'Todavía no hay proyectos publicados.',
    // Tramo de las migas si la página /proyectos del CMS no existe.
    migas: 'Proyectos',
  },
  // Catálogo de materiales (docs/06 §8): barra de filtros, estados y vista ampliada.
  catalogo: {
    linea: 'Línea',
    lineas: 'Líneas del catálogo',
    rh: 'RH',
    rhLargo: 'También en tablero resistente a la humedad',
    verFicha: 'Ver ficha',
    imagenProxima: 'Imagen próximamente',
    acercar: 'Acercar la textura',
    alejar: 'Alejar la textura',
  },
  // Despiece de ejemplo del servicio de taller (D-050): columnas fijas de la tabla.
  despiece: {
    pieza: 'Pieza',
    medidas: 'Medidas (mm)',
    cantidad: 'Cantidad',
    canto: 'Canto',
  },
  // Visor ampliado de la galería de un proyecto.
  visor: {
    ampliar: 'Ampliar',
    posicion: (n: number, total: number) => `${n} de ${total}`,
  },
  // Título de la pestaña en la 404 (el titular visible sale de Ajustes).
  noEncontrada: 'Página no encontrada',
  // Error inesperado (error.tsx, docs/04 §10): sin datos del CMS, que puede ser justo lo que falló.
  error: {
    titulo: 'Algo salió mal de nuestro lado.',
    texto: 'Probá de nuevo en un momento. Si sigue pasando, escribinos: te respondemos igual.',
    reintentar: 'Probar de nuevo',
    contacto: 'Ir a contacto',
  },
  // /llms.txt (docs/08 §8): rótulos de los datos y de las secciones de páginas.
  llms: {
    taller: 'Taller',
    zona: 'Zona de trabajo',
    telefono: 'Teléfono',
    whatsapp: 'WhatsApp',
    email: 'Email',
    paginas: 'Páginas principales',
    tipologias: 'Muebles a medida',
    proyectos: 'Proyectos',
    guias: 'Guías',
  },
  // Guías (Paso 5.4): rótulos de la cabecera, el índice y los listados.
  guias: {
    rotulo: 'Guía',
    lectura: (minutos: number) => `${minutos} min de lectura`,
    revisada: (fecha: string) => `Revisada el ${fecha}`,
    indice: 'En esta guía',
    vacio: 'Todavía no hay guías publicadas.',
    // Tramo de las migas si la página /guias del CMS no existe.
    migas: 'Guías',
  },
  // Titular de un bloque de preguntas frecuentes que no lo cargó.
  preguntasFrecuentes: 'Preguntas frecuentes',
  // Formularios (docs/09 §4): rótulos, ayudas y errores. El éxito y el error general, en Ajustes.
  formulario: {
    empresa: 'Empresa',
    nombreCargo: 'Nombre y cargo',
    telefono: 'Teléfono',
    email: 'Email',
    localidadObra: 'Localidad de la obra',
    unidades: 'Cantidad de unidades',
    tipologias: 'Qué lleva cada unidad',
    etapa: 'Etapa de la obra',
    fecha: 'Fecha estimada de instalación',
    fechaAyuda: 'Aproximada, por ejemplo: marzo de 2027.',
    adjuntos: 'Planos o fotos',
    adjuntosAyuda: 'PDF, JPG, PNG, DWG, DXF, Excel o CSV. Hasta 5 archivos de 10 MB.',
    mensaje: 'Mensaje',
    opcional: '(opcional)',
    consentimiento: 'Acepto que TRES D use estos datos para responder mi consulta, según la',
    privacidad: 'política de privacidad',
    enviar: 'Enviar consulta',
    enviando: 'Enviando…',
    // Honeypot: lo completan los bots, no las personas (oculto y fuera del orden de tabulación).
    trampa: 'No completar este campo',
    // Formulario general de /presupuesto (docs/09 §4.1).
    necesidades: '¿Qué necesitás?',
    otroMueble: 'Otro mueble',
    otraConsulta: 'Otra consulta',
    nombre: 'Nombre',
    localidad: 'Localidad',
    mensajeProyecto: 'Contanos brevemente tu proyecto',
    mensajeAyuda: 'Medidas aproximadas, materiales que te gustan, para cuándo lo necesitás.',
    preferisWhatsApp: '¿Preferís WhatsApp?',
    // Formulario del servicio de taller (D-050).
    despiece: 'Despiece o lista de corte',
    placas: 'Placas del catálogo',
    placa: (n: number) => `Placa ${n}`,
    elegirPlaca: 'Elegí una placa',
    otrasPlacas: 'Otras placas',
    sumarPlaca: 'Sumar otra placa',
    quitarPlaca: (n: number) => `Quitar la placa ${n}`,
    cantidadPlacas: 'Cantidad estimada de placas',
    trabajos: 'Además del corte',
    entrega: 'Retiro o envío',
    plazo: '¿Para cuándo lo necesitás?',
    plazoAyuda: 'Aproximado, por ejemplo: en dos semanas.',
    taller: 'Taller o empresa',
    mensajeTallerAyuda: 'Si no tenés el archivo a mano, podés escribir la lista acá.',
    escribinos: 'Escribinos por acá',
    errores: {
      empresa: 'Contanos el nombre de la empresa.',
      nombre: 'Contanos tu nombre.',
      contacto: 'Dejanos un teléfono o un email para responderte.',
      email: 'Revisá el email: parece incompleto.',
      unidades: 'Indicá cuántas unidades tiene la obra (un número).',
      cantidadPlacas: 'Indicá la cantidad de placas con un número.',
      placas: 'Elegí las placas de la lista.',
      consentimiento: 'Necesitamos tu conformidad para responderte.',
      archivos:
        'Revisá los adjuntos: hasta 5 archivos PDF, JPG, PNG, DWG, DXF, Excel o CSV de 10 MB cada uno.',
      adjuntoIlegible:
        'No pudimos abrir «{archivo}». Volvé a adjuntarlo o mandalo por WhatsApp; el resto de lo que escribiste quedó.',
      limite:
        'Recibimos varias consultas seguidas desde tu conexión. Probá de nuevo en unos minutos o escribinos por WhatsApp.',
      necesidad: 'Elegí al menos una opción (si no es un mueble, "Otra consulta").',
      localidad: 'Contanos en qué localidad es.',
      mensajeOtra: 'Contanos tu consulta: así sabemos qué responderte.',
      verificacion:
        'No pudimos verificar que no seas un robot. Probá de nuevo o escribinos por WhatsApp.',
    },
    resumenErrores: 'Revisá los campos marcados:',
  },
  // Rótulos de los canales de contacto (nombres de canal, no copy).
  contacto: {
    whatsapp: 'WhatsApp',
    telefono: 'Teléfono',
    email: 'Email',
    taller: 'Taller',
    horarios: 'Horarios',
    zona: 'Zona de trabajo',
  },
  redes: {
    instagram: 'Instagram',
    facebook: 'Facebook',
    linkedin: 'LinkedIn',
    youtube: 'YouTube',
    tiktok: 'TikTok',
  } as Record<string, string>,
} as const
