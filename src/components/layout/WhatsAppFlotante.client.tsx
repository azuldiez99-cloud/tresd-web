'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { IconoWhatsApp } from '@/components/ui/iconos'
import { UI } from '@/lib/ui-strings'

/** Elementos que tapan el botón mientras están en pantalla: el footer y los formularios. */
const SELECTOR_OCULTAR = '[data-ocultar-whatsapp]'

/**
 * WhatsApp a un toque en mobile y tablet (docs/09 §3): aparece pasado el primer pantallazo y se
 * esconde cuando el footer o un formulario están a la vista. En desktop no existe (xl).
 */
export function WhatsAppFlotante({ href }: { href: string }) {
  const [pasadoHero, setPasadoHero] = useState(false)
  const [tapado, setTapado] = useState(false)
  const ruta = usePathname()

  useEffect(() => {
    const medir = () => setPasadoHero(window.scrollY > window.innerHeight * 0.6)
    const cuadro = requestAnimationFrame(medir)
    window.addEventListener('scroll', medir, { passive: true })

    const aLaVista = new Set<Element>()
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) aLaVista.add(e.target)
        else aLaVista.delete(e.target)
      }
      setTapado(aLaVista.size > 0)
    })
    // Se vuelve a buscar en cada página: los formularios cambian según la ruta.
    document.querySelectorAll(SELECTOR_OCULTAR).forEach((el) => observador.observe(el))

    return () => {
      cancelAnimationFrame(cuadro)
      window.removeEventListener('scroll', medir)
      observador.disconnect()
    }
  }, [ruta])

  const visible = pasadoHero && !tapado

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${UI.escribirWhatsApp} ${UI.nuevaPestana}`}
      data-visible={visible}
      inert={!visible}
      className="whatsapp-flotante xl:hidden"
    >
      <IconoWhatsApp className="size-6" />
    </a>
  )
}
