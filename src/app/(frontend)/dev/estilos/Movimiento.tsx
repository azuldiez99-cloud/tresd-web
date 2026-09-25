import { ParallaxMedia, Reveal } from '@/components/motion'
import { Heading, Media, Text } from '@/components/ui'
import { CURVA, DURACION } from '@/lib/motion/tokens'

import { imagenesDeEjemplo, Muestra } from './Primitivos'

// Sección "Movimiento" de la guía interna (Paso 1.8): tokens y patrones de docs/07. Para ver el
// comportamiento con movimiento reducido, emularlo en DevTools (Rendering → prefers-reduced-motion).

const USOS_DURACION: Record<keyof typeof DURACION, string> = {
  rapida: '--dur-fast · hover, foco, color',
  base: '--dur-base · menús, dialogs, botones',
  lenta: '--dur-slow · reveals',
  muyLenta: '--dur-slower · zoom del hero, líneas',
}

const USOS_CURVA: Record<keyof typeof CURVA, string> = {
  salida: '--ease-out · entradas (default)',
  entradaSalida: '--ease-in-out · cambios de estado',
  entrada: '--ease-in · salidas cortas',
}

export async function Movimiento() {
  const imagenes = await imagenesDeEjemplo()
  // Fotos de ejemplo apaisadas; los logos de la marca también están en la biblioteca y no sirven acá.
  const horizontales = imagenes.filter(
    (m) => m.width && m.height && m.width > m.height && !m.url.includes('logo'),
  )
  const [a, b, c] = [horizontales[0], horizontales[1] ?? horizontales[0], horizontales[2]]

  return (
    <section aria-labelledby="movimiento" className="mt-24 border-t border-border pt-12">
      <h2 id="movimiento" className="text-h2">
        Movimiento
      </h2>
      <p className="mt-2 max-w-measure text-small text-fg-muted">
        <code className="text-medida">src/components/motion</code> y{' '}
        <code className="text-medida">src/lib/motion</code> (docs/07). Solo se animan transform,
        opacity y clip-path. Con movimiento reducido: fundidos cortos, sin parallax ni
        desplazamientos.
      </p>

      <div className="mt-8">
        <Muestra nombre="Tokens" uso="tokens.css, con espejo en lib/motion/tokens.ts para JS.">
          <dl className="grid gap-x-8 gap-y-2 text-small sm:grid-cols-[auto_1fr]">
            {Object.entries(DURACION).map(([clave, ms]) => (
              <div key={clave} className="contents">
                <dt className="text-medida">{ms} ms</dt>
                <dd className="text-fg-muted">{USOS_DURACION[clave as keyof typeof DURACION]}</dd>
              </div>
            ))}
            {Object.entries(CURVA).map(([clave, curva]) => (
              <div key={clave} className="contents">
                <dt className="text-medida">{curva}</dt>
                <dd className="text-fg-muted">{USOS_CURVA[clave as keyof typeof CURVA]}</dd>
              </div>
            ))}
          </dl>
        </Muestra>

        <Muestra
          nombre="Reveal"
          uso="Fade + 16 px al entrar, una vez. Lo que ya está en pantalla al cargar no se anima; sin JS todo se ve."
        >
          <Reveal>
            <Heading as="h3" tamano="h3">
              Titular que entra al hacer scroll
            </Heading>
            <Text className="mt-3" tono="suave">
              tipo=&quot;subir&quot; (default) · 600 ms · --ease-out
            </Text>
          </Reveal>
        </Muestra>

        <Muestra
          nombre="Reveal escalonado"
          uso="Los hijos directos entran de a uno, 80 ms entre sí; del cuarto en adelante, juntos."
        >
          <Reveal as="ol" escalonado className="grid gap-4 sm:grid-cols-3" umbral={0.5}>
            {['Medición', 'Diseño y render', 'Fabricación'].map((paso, i) => (
              <li key={paso} className="border-t border-border-ui pt-3">
                <span className="text-medida text-fg-muted">0{i + 1}</span>
                <p className="mt-1 text-h4">{paso}</p>
              </li>
            ))}
          </Reveal>
        </Muestra>

        {a && (
          <Muestra
            nombre="Reveal recorte · asentar"
            uso="recorte: la imagen se descubre de arriba hacia abajo (galerías). asentar: escala 1.06 → 1 dentro del marco."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal tipo="recorte">
                <Media media={a} ratio="4/3" sizes="(min-width: 64rem) 30vw, 100vw" />
              </Reveal>
              <Reveal tipo="asentar">
                <Media media={b ?? a} ratio="4/3" sizes="(min-width: 64rem) 30vw, 100vw" />
              </Reveal>
            </div>
          </Muestra>
        )}

        {a && (
          <Muestra
            nombre="ParallaxMedia"
            uso="Recorrido máximo 8 % de la altura (intensidad 0–1). Solo desde 1024 px y sin movimiento reducido; en mobile, imagen quieta."
          >
            <ParallaxMedia
              media={c ?? a}
              ratio={{ base: '4/3', lg: '21/9' }}
              sizes="(min-width: 64rem) 60vw, 100vw"
              mostrarAviso
            />
          </Muestra>
        )}

        {a && (
          <Muestra
            nombre="media-hover"
            uso="Clase CSS: la imagen se acerca 1.03 con hover o con foco de teclado del link que la contiene."
          >
            <a href="#movimiento" className="max-w-sm block">
              <Media
                media={b ?? a}
                ratio="3/2"
                sizes="(min-width: 64rem) 24rem, 100vw"
                className="media-hover"
              />
              <span className="mt-2 block text-small">Link con imagen</span>
            </a>
          </Muestra>
        )}
      </div>
    </section>
  )
}
