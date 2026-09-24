import config from '@payload-config'
import { getPayload } from 'payload'

/**
 * Seed de contenido placeholder (`pnpm seed`).
 * Paso 1.1: solo verifica la conexión. El contenido de ejemplo se carga en el Paso 1.4 (docs/05 §8).
 */
const payload = await getPayload({ config })
payload.logger.info(
  'Seed: conexión con la base OK. Todavía no hay contenido de ejemplo (Paso 1.4).',
)
process.exit(0)
