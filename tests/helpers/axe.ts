import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'

/** Etiquetas WCAG por defecto de los specs (AA hasta 2.1). */
export const WCAG_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']

/**
 * axe mide colores: en plena transición (una frase del Proceso que se desvanece al hidratar, un
 * botón a mitad del hover, un diálogo que entra) vería un contraste intermedio que nadie lee. Espera
 * a que terminen las transiciones y animaciones finitas; las atadas al scroll (parallax) no terminan
 * nunca y no cuentan.
 */
export async function esperarAnimaciones(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((a) => a.timeline !== document.timeline || a.playState !== 'running'),
  )
}

/** axe con las etiquetas pedidas, después de que la página quedó quieta. */
export async function analizarAxe(page: Page, etiquetas: string[] = WCAG_AA) {
  await esperarAnimaciones(page)
  return new AxeBuilder({ page }).withTags(etiquetas).analyze()
}
