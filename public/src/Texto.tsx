import { Fragment } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { color, entrada, fuente, margen } from "./marca";

const ENTRADA = 20;
const SALIDA = 12;

type Props = {
  /** Texto principal. `\n` corta la línea; `*palabra*` va en itálica (una por titular). */
  readonly principal: string;
  /** Mini gancho debajo del principal. */
  readonly mini?: string;
  /** Fotograma (relativo al texto) en el que entra el mini gancho. */
  readonly miniDesde?: number;
  /** Numeración en mono: "01", "02"… */
  readonly indice?: string;
  readonly durationInFrames: number;
  /** El hook se ve completo desde el primer fotograma: sin animación de entrada. */
  readonly sinEntrada?: boolean;
  readonly tamano?: number;
};

/** Parte el texto en tramos normales e itálicos según los asteriscos. */
export const conEnfasis = (texto: string) =>
  texto.split("*").map((tramo, i) =>
    i % 2 === 1 ? (
      <em key={i} style={{ fontStyle: "italic" }}>
        {tramo}
      </em>
    ) : (
      <Fragment key={i}>{tramo}</Fragment>
    ),
  );

export const Texto: React.FC<Props> = ({
  principal,
  mini,
  miniDesde = 40,
  indice,
  durationInFrames,
  sinEntrada = false,
  tamano = 80,
}) => {
  const frame = useCurrentFrame();

  const salida = interpolate(
    frame,
    [durationInFrames - SALIDA, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const aparece = (desde: number) => ({
    opacity:
      interpolate(frame, [desde, desde + ENTRADA], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: entrada,
      }) * salida,
    translate: interpolate(
      frame,
      [desde, desde + ENTRADA],
      ["0px 24px", "0px 0px"],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: entrada },
    ),
  });
  const principalVisible = sinEntrada ? { opacity: salida } : aparece(0);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: margen.arriba,
          left: margen.lados,
          right: margen.lados,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          color: color.sobreOscuro,
        }}
      >
        {indice ? (
          <div
            style={{
              fontFamily: fuente.mono,
              fontWeight: 500,
              fontSize: 34,
              letterSpacing: "0.08em",
              color: color.cobreClaro,
              ...principalVisible,
            }}
          >
            {indice}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: fuente.display,
            fontWeight: 400,
            fontSize: tamano,
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            whiteSpace: "pre-line",
            textWrap: "balance",
            ...principalVisible,
          }}
        >
          {conEnfasis(principal)}
        </div>
        {mini ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 20,
              marginTop: 8,
              ...aparece(miniDesde),
            }}
          >
            {/* Línea de cota: firma de marca en cobre claro (2 px para que se lea en el teléfono). */}
            <div
              style={{ width: 56, height: 2, backgroundColor: color.cobreClaro }}
            />
            <div
              style={{
                fontFamily: fuente.sans,
                fontWeight: 500,
                fontSize: 50,
                lineHeight: 1.28,
                textWrap: "balance",
              }}
            >
              {mini}
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
