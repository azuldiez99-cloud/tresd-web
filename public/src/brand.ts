import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Easing } from "remotion";

// Paleta del reel. El logo no se recolorea: usa su versión negativa (crema sobre carbón).
export const COLOR = {
  carbon: "#2b2b2b",
  crema: "#f3ede3",
  lino: "#d4cdc3",
} as const;

// Scrim de legibilidad (docs/02 §2.4): carbón 0,55 arriba, donde va el texto, que se apaga a
// la mitad del cuadro. Es la única forma de gradiente permitida.
export const SCRIM =
  "linear-gradient(to bottom, rgba(43, 43, 43, 0.55) 0%, rgba(43, 43, 43, 0.55) 36%, rgba(43, 43, 43, 0) 54%)";
export const SOMBRA_TEXTO = "0 1px 12px rgba(43, 43, 43, 0.25)";

// Tipografía: cambiar esta constante (y su carga) por la del kit de marca.
export const FUENTE = loadFont("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
}).fontFamily;

export const PESO = { cuerpo: 500, hook: 700 } as const;

// Corrección de color leve, la misma en todas las fotos para que se vean homogéneas.
export const FILTRO =
  "contrast(1.05) saturate(1.04) sepia(0.06) brightness(1.02)";

// Curva única de todo el movimiento: zooms, paneos y entradas de texto.
export const CURVA = Easing.inOut(Easing.cubic);
