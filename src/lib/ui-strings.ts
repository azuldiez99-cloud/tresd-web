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
  },
  // Rótulos de la ficha de un proyecto.
  proyecto: {
    tipo: 'Tipo',
    unidades: 'Unidades',
    alcance: 'Alcance',
    anio: 'Año',
    ubicacion: 'Ubicación',
    cliente: 'Cliente',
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
