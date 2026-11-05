import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Foto de la misma visita (4000x3000): la única toma de la L completa sin movimiento.
const ANCHO = 4000;
const ALTO = 3000;

type Props = {
  readonly durationInFrames: number;
  /** Centro horizontal del encuadre, en píxeles de la foto, al empezar y al terminar. */
  readonly centroDesde: number;
  readonly centroHasta: number;
  /** Escala sobre el encuadre que cubre la altura del cuadro. */
  readonly zoomDesde: number;
  readonly zoomHasta: number;
};

export const FotoFinal: React.FC<Props> = ({
  durationInFrames,
  centroDesde,
  centroHasta,
  zoomDesde,
  zoomHasta,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Lineal, como en los clips: el movimiento sigue durante los fundidos de entrada y salida.
  const opciones = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;
  const zoom = interpolate(
    frame,
    [0, durationInFrames],
    [zoomDesde, zoomHasta],
    opciones,
  );
  const centro = interpolate(
    frame,
    [0, durationInFrames],
    [centroDesde, centroHasta],
    opciones,
  );
  const escala = (height / ALTO) * zoom;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile("l-completa.jpg")}
        style={{
          position: "absolute",
          width: ANCHO * escala,
          height: ALTO * escala,
          left: width / 2 - centro * escala,
          top: (height - ALTO * escala) / 2,
          maxWidth: "none",
        }}
      />
    </AbsoluteFill>
  );
};
