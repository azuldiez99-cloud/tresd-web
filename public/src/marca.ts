import { loadFont as cargarFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as cargarIBMPlexMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as cargarInterTight } from "@remotion/google-fonts/InterTight";
import { Easing } from "remotion";

// Paleta y tipografía del sistema visual del sitio (docs/02 §2 y §3).
export const color = {
  carbon: "#23211F",
  sobreOscuro: "#F1ECE3",
  sobreOscuroSuave: "#B9B0A4",
  cobreClaro: "#D08A5E",
} as const;

export const fuente = {
  display: cargarFraunces("normal", { weights: ["400"], subsets: ["latin"] })
    .fontFamily,
  sans: cargarInterTight("normal", { weights: ["500"], subsets: ["latin"] })
    .fontFamily,
  mono: cargarIBMPlexMono("normal", { weights: ["500"], subsets: ["latin"] })
    .fontFamily,
};
// Itálica de Fraunces: una sola palabra de énfasis por titular (docs/02 §3.2).
cargarFraunces("italic", { weights: ["400"], subsets: ["latin"] });

// Curvas compartidas: entrada con desaceleración larga, y una curva pareja para zooms y paneos.
export const entrada = Easing.bezier(0.16, 1, 0.3, 1);
export const suave = Easing.bezier(0.45, 0, 0.55, 1);

// Zonas seguras de Reels (1080x1920): la interfaz de Instagram tapa arriba y abajo.
export const margen = { arriba: 300, lados: 80 } as const;
