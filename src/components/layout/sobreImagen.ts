/**
 * Una página cuya primera sección es una foto a pantalla completa (el hero) marca su raíz con este
 * atributo. Desde tablet, mientras el header no está compacto, queda transparente sobre la foto
 * (docs/06 §3). Lo resuelve el CSS con :has() (globals.css), así es correcto desde el primer
 * pintado, sin esperar a que hidrate el header.
 */
export const ATRIBUTO_SOBRE_IMAGEN = 'data-header-sobre-imagen'

/** Tono del texto del header sobre la foto: claro (con una sombra suave arriba) u oscuro. */
export type TonoSobreImagen = 'claro' | 'oscuro'
