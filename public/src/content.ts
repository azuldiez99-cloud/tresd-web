// Textos y configuración del reel del vanitory. Todo lo editable está acá: los componentes
// solo leen estos datos.

/** "cover": la foto llena el cuadro (objectFit cover) y `posicion` elige qué parte queda.
    "fit": la foto va a ancho completo sin recortes a los lados; `top` es la posición de su borde
    superior visible (si falta, va centrada), `recorte` los px de arriba que se esconden y `fondo`
    lo que se ve arriba y abajo. */
export type Layout =
  | { readonly tipo: "cover"; readonly posicion: string }
  | {
      readonly tipo: "fit";
      readonly top?: number;
      readonly recorte?: number;
      readonly fondo: "lino" | "desenfocado";
    };

/** Movimiento de la foto durante toda la escena, con Easing.inOut(Easing.cubic). */
export type Movimiento = {
  /** Escala al empezar y al terminar. */
  readonly escala: readonly [number, number];
  /** transformOrigin del zoom: el punto que queda quieto. */
  readonly origen: string;
  /** Paneo horizontal (translateX, en px) al empezar y al terminar. */
  readonly pan?: readonly [number, number];
};

export type Transicion = "fade" | "slide";

export type Texto = {
  readonly principal: string;
  /** "hook": 84 px, peso 700. "cuerpo": 60 px, peso 500. */
  readonly tipo: "hook" | "cuerpo";
  /** Línea opcional debajo del principal. Vacía, no se dibuja. */
  readonly detalle?: string;
  /** Aparece en los últimos 30 fotogramas, debajo de una línea fina. */
  readonly miniGancho?: string;
  /** Epígrafe fijo bajo la esquina inferior izquierda de la foto, visible toda la escena. */
  readonly leyenda?: string;
};

export type Escena = {
  readonly nombre: string;
  /** Ruta dentro de public/. */
  readonly foto: string;
  /** Dimensiones de la foto en píxeles. */
  readonly ancho: number;
  readonly alto: number;
  readonly duracion: number;
  readonly layout: Layout;
  readonly movimiento: Movimiento;
  readonly texto: Texto;
  /** Transición hacia la escena siguiente. */
  readonly transicion: Transicion;
};

export const FPS = 30;
export const ANCHO = 1080;
export const ALTO = 1920;
export const DURACION_TRANSICION = 12;

// TODO: completar con el material y la veta del vanitory. Vacío, no se muestra.
const detalleMaterial = "";

export const ESCENAS: readonly Escena[] = [
  {
    nombre: "1 · Escalera (hook 1)",
    foto: "fotos/01-escalera.jpg",
    ancho: 2250,
    alto: 3000,
    duracion: 66,
    // Mueble centrado. El zoom llega a 1,05: a 1,12 el mueble no entra en el ancho y se cortan
    // los cajones. El bidet está delante del lateral: asoma su borde aunque se encuadre al límite.
    layout: { tipo: "cover", posicion: "22% 50%" },
    movimiento: { escala: [1, 1.05], origen: "55% 65%" },
    texto: { tipo: "hook", principal: "8 CAJONES. UN SOLO FRENTE." },
    transicion: "fade",
  },
  {
    nombre: "2 · Correderas (hook 2)",
    foto: "fotos/02-correderas.jpg",
    ancho: 2250,
    alto: 3000,
    duracion: 66,
    // Zoom hacia atrás anclado abajo: a 1,12 o más, los cables del techo quedan fuera del cuadro.
    // La botella queda afuera; el borde del bidet asoma abajo a la derecha (está delante del mueble).
    layout: { tipo: "cover", posicion: "48% 50%" },
    movimiento: { escala: [1.18, 1.12], origen: "89% 100%" },
    texto: {
      tipo: "hook",
      principal: "CORREDERAS TELESCÓPICAS. APERTURA TOTAL.",
    },
    transicion: "slide",
  },
  {
    nombre: "3 · Frontal (parte 1)",
    foto: "fotos/03-frontal.jpg",
    ancho: 2250,
    alto: 3000,
    duracion: 150,
    // Recorte: arriba de la pared asoman cables (con su sombra) hasta y = 155 de la foto.
    layout: { tipo: "fit", top: 330, recorte: 84, fondo: "lino" },
    // Origen corrido a la izquierda: el mueble ocupa el 92 % del ancho y no está centrado.
    // A 1,08 se cortaban sus bordes; a 1,06 entra con margen y el inodoro sale por la derecha.
    movimiento: { escala: [1, 1.06], origen: "22% 50%" },
    texto: {
      tipo: "cuerpo",
      principal: "A MEDIDA DE LA PARED, CON LA CANILLA EMBUTIDA",
      detalle: detalleMaterial,
    },
    transicion: "fade",
  },
  {
    nombre: "4 · Cajones (parte 2)",
    foto: "fotos/04-cajones.jpg",
    ancho: 2250,
    alto: 3000,
    duracion: 150,
    // Recorte: un resto de cable en el borde superior.
    layout: { tipo: "fit", top: 330, recorte: 16, fondo: "lino" },
    // El cajón inferior abierto llega casi al borde derecho: origen a la derecha para que entre.
    movimiento: { escala: [1, 1.07], origen: "92% 65%" },
    texto: {
      tipo: "cuerpo",
      principal: "SIN TIRADORES. LÍNEAS LIMPIAS DE PUNTA A PUNTA.",
    },
    transicion: "slide",
  },
  {
    nombre: "5 · Lateral (parte 3)",
    foto: "fotos/05-lateral.jpg",
    ancho: 2250,
    alto: 3000,
    duracion: 180,
    // Zoom ≥ 1,09 anclado abajo para dejar afuera los cables del techo. Con ±40 px de paneo el
    // mueble no entra en el ancho: ±20 px. El bidet sale de cuadro a medida que avanza el paneo.
    layout: { tipo: "cover", posicion: "24% 50%" },
    movimiento: { escala: [1.09, 1.12], origen: "99% 100%", pan: [-20, 20] },
    texto: {
      tipo: "cuerpo",
      principal: "LATERAL Y ZÓCALO TERMINADOS A MEDIDA",
    },
    transicion: "fade",
  },
  {
    // Imagen generada con IA, no es una foto de la obra: lleva la leyenda toda la escena.
    nombre: "6 · Ilustrativa (revelación)",
    foto: "fotos/06-ilustrativa.jpg",
    ancho: 1030,
    alto: 896,
    duracion: 120,
    // 30 px más arriba que centrada, para que el epígrafe entre debajo sin tocar la zona de la
    // interfaz de Instagram (450 px inferiores).
    layout: { tipo: "fit", top: 460, fondo: "lino" },
    movimiento: { escala: [1, 1.06], origen: "50% 50%" },
    texto: {
      tipo: "cuerpo",
      principal: "CON LA PIEDRA INSTALADA",
      leyenda: "IMAGEN ILUSTRATIVA",
    },
    transicion: "fade",
  },
];

export const CIERRE = {
  duracion: 102,
  logo: "logo.png",
  usuario: "@tresdamoblamientos",
} as const;

// Opcional: si public/musica.mp3 no existe, el reel sale sin audio.
export const MUSICA = {
  archivo: "musica.mp3",
  volumen: 0.25,
  fundidoEntrada: 20,
  fundidoSalida: 30,
} as const;

// 66 + 66 + 150 + 150 + 180 + 120 + 102 − 6 × 12 = 762 fotogramas (25,4 s).
export const DURACION_TOTAL =
  ESCENAS.reduce((total, escena) => total + escena.duracion, 0) +
  CIERRE.duracion -
  ESCENAS.length * DURACION_TRANSICION;
