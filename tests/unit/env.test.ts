import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/lib/env'

const valido = {
  DATABASE_URL: 'postgres://usuario:clave@localhost:5432/tresd',
  PAYLOAD_SECRET: 'x'.repeat(32),
}

describe('parseEnv', () => {
  it('acepta las variables mínimas y completa la URL del sitio por defecto', () => {
    const env = parseEnv(valido)
    expect(env.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000')
  })

  it('trata las variables vacías como no definidas', () => {
    const env = parseEnv({ ...valido, CONTACT_NOTIFY_EMAIL: '', NEXT_PUBLIC_SITE_URL: '' })
    expect(env.CONTACT_NOTIFY_EMAIL).toBeUndefined()
    expect(env.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000')
  })

  it('no indexa salvo que INDEXAR_SITIO sea "true"', () => {
    expect(parseEnv(valido).INDEXAR_SITIO).toBe(false)
    expect(parseEnv({ ...valido, INDEXAR_SITIO: 'true' }).INDEXAR_SITIO).toBe(true)
    expect(() => parseEnv({ ...valido, INDEXAR_SITIO: 'si' })).toThrow(/INDEXAR_SITIO/)
  })

  it('falla con un mensaje claro si falta PAYLOAD_SECRET', () => {
    expect(() => parseEnv({ DATABASE_URL: valido.DATABASE_URL })).toThrow(/PAYLOAD_SECRET/)
  })

  it('rechaza una base que no es PostgreSQL', () => {
    expect(() => parseEnv({ ...valido, DATABASE_URL: 'mongodb://localhost/tresd' })).toThrow(
      /DATABASE_URL/,
    )
  })
})
