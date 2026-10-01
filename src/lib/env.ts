import { z } from 'zod'

/**
 * Variables de entorno del servidor, validadas al arrancar (docs/03 §6).
 * Si falta una obligatoria, la app falla temprano con un mensaje claro.
 * Las opcionales se vuelven obligatorias en el paso que las usa.
 */
const serverSchema = z.object({
  DATABASE_URL: z
    .string()
    .startsWith('postgres', 'DATABASE_URL tiene que ser una URL de PostgreSQL'),
  PAYLOAD_SECRET: z.string().min(32, 'PAYLOAD_SECRET tiene que tener al menos 32 caracteres'),
  // Sin barra final: se le concatenan rutas y Payload la compara con el Origin de cada pedido.
  NEXT_PUBLIC_SITE_URL: z
    .url()
    .default('http://localhost:3000')
    .transform((url) => url.replace(/\/+$/, '')),
  // Solo el deploy de producción con el dominio final lo pone en true (docs/08 §1, Paso 4.7).
  // Cualquier otro entorno (local, preview, staging) queda fuera de los buscadores.
  INDEXAR_SITIO: z
    .enum(['true', 'false'], 'INDEXAR_SITIO tiene que ser true o false')
    .default('false')
    .transform((v) => v === 'true'),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  CONTACT_NOTIFY_EMAIL: z.email().optional(),
  TURNSTILE_SITE_KEY: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
})

export type ServerEnv = z.infer<typeof serverSchema>

export function parseEnv(source: Record<string, string | undefined>): ServerEnv {
  // En .env una variable vacía ("CLAVE=") equivale a no definida.
  const limpio = Object.fromEntries(
    Object.entries(source).map(([clave, valor]) => [clave, valor === '' ? undefined : valor]),
  )
  const result = serverSchema.safeParse(limpio)
  if (!result.success) {
    const detalle = result.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n')
    throw new Error(`Variables de entorno inválidas (revisá .env, ver .env.example):\n${detalle}`)
  }
  return result.data
}

let cached: ServerEnv | undefined

/** Devuelve las variables validadas; valida una sola vez por proceso. */
export function getEnv(): ServerEnv {
  cached ??= parseEnv(process.env)
  return cached
}
