import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLOR, CURVA } from "../brand";
import type { Layout, Movimiento } from "../content";

type Props = {
  readonly foto: string;
  readonly ancho: number;
  readonly alto: number;
  readonly layout: Layout;
  readonly movimiento: Movimiento;
  readonly filtro: string;
  readonly duracion: number;
};

/** Caja visible de la foto en layout "fit": ancho completo, sin recortes a los lados. */
export const cajaFit = (
  layout: Extract<Layout, { tipo: "fit" }>,
  ancho: number,
  alto: number,
  anchoCuadro: number,
  altoCuadro: number,
) => {
  const altoFoto = alto * (anchoCuadro / ancho);
  const recorte = layout.recorte ?? 0;
  const altoCaja = altoFoto - recorte;
  const top = layout.top ?? (altoCuadro - altoCaja) / 2;
  return { top, alto: altoCaja, abajo: top + altoCaja, altoFoto, recorte };
};

/** "60% 50%" → [0.6, 0.5] */
const fracciones = (posicion: string) => {
  const [x = "50%", y = "50%"] = posicion.split(" ");
  return [parseFloat(x) / 100, parseFloat(y) / 100] as const;
};

export const Clip: React.FC<Props> = ({
  foto,
  ancho,
  alto,
  layout,
  movimiento,
  filtro,
  duracion,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Toda la escena, superposiciones incluidas: el movimiento no se corta en las transiciones.
  const opciones = {
    easing: CURVA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;
  const escala = interpolate(frame, [0, duracion], movimiento.escala, opciones);
  const pan = movimiento.pan
    ? interpolate(frame, [0, duracion], movimiento.pan, opciones)
    : 0;
  const transformacion = {
    transform: `translateX(${pan}px) scale(${escala})`,
    transformOrigin: movimiento.origen,
  };

  if (layout.tipo === "cover") {
    // La foto se dibuja entera (no con objectFit), así el paneo muestra imagen y no fondo.
    const factor = Math.max(width / ancho, height / alto);
    const w = ancho * factor;
    const h = alto * factor;
    const [px, py] = fracciones(layout.posicion);

    return (
      <AbsoluteFill
        style={{ overflow: "hidden", backgroundColor: COLOR.carbon }}
      >
        <AbsoluteFill style={transformacion}>
          <Img
            src={staticFile(foto)}
            style={{
              position: "absolute",
              left: (width - w) * px,
              top: (height - h) * py,
              width: w,
              height: h,
              maxWidth: "none",
              filter: filtro,
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // "fit": la caja queda fija y el zoom ocurre adentro, así los bordes no se mueven.
  const caja = cajaFit(layout, ancho, alto, width, height);

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: COLOR.lino }}>
      {layout.fondo === "desenfocado" ? (
        <Img
          src={staticFile(foto)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: "scale(1.15)",
            filter: `${filtro} blur(40px) brightness(0.55)`,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: caja.top,
          width,
          height: caja.alto,
          overflow: "hidden",
        }}
      >
        {/* La foto sube lo que se recorta: su borde visible queda en `top`. */}
        <Img
          src={staticFile(foto)}
          style={{
            position: "absolute",
            left: 0,
            top: -caja.recorte,
            width,
            height: caja.altoFoto,
            maxWidth: "none",
            filter: filtro,
            ...transformacion,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
