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
  escribirWhatsApp: 'Escribir por WhatsApp',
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
