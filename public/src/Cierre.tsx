import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { color, entrada, fuente, margen } from "./marca";
import { conEnfasis } from "./Texto";

// Ritmo pausado: cada palabra tarda casi un segundo en aparecer y entra 7 fotogramas después
// de la anterior; después "Escribinos." y el logo, con un momento quieto al final.
// Arranca 6 fotogramas después de que termina el fundido de entrada (24).
const DESDE_PREGUNTA = 30;
const ENTRE_PALABRAS = 7;
const DURACION_PALABRA = 26;
const DESDE_ACCION = 94;
const DURACION_BLOQUE = 30;

// El logo nace alineado a la izquierda, bajo el texto, y se desliza hasta quedar alineado a la
// derecha en 2 s: arranca suave, se ve opaco a los 20 fotogramas y frena despacio al llegar.
const DESDE_LOGO = 104;
const DURACION_LOGO = 60;
const ANCHO_LOGO = 560;
const deslizamiento = Easing.bezier(0.33, 0, 0.2, 1);

type Props = {
  readonly pregunta: string;
  readonly accion: string;
};

export const Cierre: React.FC<Props> = ({ pregunta, accion }) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  const aparece = (desde: number, duracion: number) => ({
    opacity: interpolate(frame, [desde, desde + duracion], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: entrada,
    }),
    translate: interpolate(
      frame,
      [desde, desde + duracion],
      ["0px 16px", "0px 0px"],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: entrada },
    ),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: color.carbon }}>
      <div
        style={{
          position: "absolute",
          top: 640,
          left: margen.lados,
          right: margen.lados,
          fontFamily: fuente.display,
          fontWeight: 400,
          fontSize: 92,
          lineHeight: 1.04,
          letterSpacing: "-0.02em",
          color: color.sobreOscuro,
          textWrap: "balance",
        }}
      >
        <div>
          {pregunta.split(" ").map((palabra, i) => (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: "0.25em",
                ...aparece(
                  DESDE_PREGUNTA + i * ENTRE_PALABRAS,
                  DURACION_PALABRA,
                ),
              }}
            >
              {conEnfasis(palabra)}
            </span>
          ))}
        </div>
        <div
          style={{
            color: color.cobreClaro,
            marginTop: 24,
            ...aparece(DESDE_ACCION, DURACION_BLOQUE),
          }}
        >
          {conEnfasis(accion)}
        </div>
      </div>
      <Img
        src={staticFile("logo.png")}
        style={{
          position: "absolute",
          right: margen.lados,
          top: 1220,
          width: ANCHO_LOGO,

          opacity: interpolate(frame, [DESDE_LOGO, DESDE_LOGO + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          }),

          translate: interpolate(
            frame,
            [DESDE_LOGO, DESDE_LOGO + DURACION_LOGO],
            [`${-(width - 2 * margen.lados - ANCHO_LOGO)}px 0px`, "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: deslizamiento
            }
          ),

          transformOrigin: "50.09% 50%",
          scale: 1.094
        }}
        from={-3}
      />
    </AbsoluteFill>
  );
};
