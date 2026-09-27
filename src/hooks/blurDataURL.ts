import type { CollectionBeforeChangeHook } from 'payload'
import sharp from 'sharp'

/**
 * Genera una miniatura borrosa (base64, ~20 px) al subir una imagen, para `placeholder="blur"`
 * de next/image (docs/04 §6). Si falla, la subida sigue sin blur.
 */
export const generarBlurDataURL: CollectionBeforeChangeHook = async ({ data, req }) => {
  const archivo = req.file
  if (
    !archivo?.data ||
    !archivo.mimetype?.startsWith('image/') ||
    archivo.mimetype === 'image/svg+xml'
  ) {
    return data
  }
  try {
    const buffer = await sharp(archivo.data)
      .resize(20, 20, { fit: 'inside' })
      .webp({ quality: 40 })
      .toBuffer()
    return { ...data, blurDataURL: `data:image/webp;base64,${buffer.toString('base64')}` }
  } catch (error) {
    req.payload.logger.warn({ msg: 'No se pudo generar blurDataURL', error })
    return data
  }
}
