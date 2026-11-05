import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
} from "remotion";

// El original está a 60 fps: a 0,5x cada fotograma de salida (30 fps) es un fotograma real
// distinto, así que la cámara lenta no repite cuadros.
export const VELOCIDAD = 0.5;

type Props = {
  /** Segundo de la fuente donde arranca el clip, en fotogramas a 30 fps. */
  readonly trimBefore: number;
  /** Fotogramas de la fuente (a 30 fps) que se reproducen desde `trimBefore`. */
  readonly durationInFrames: number;
  /** Escala al empezar y al terminar. Se alterna entre clips (1 → 1,06 y 1,06 → 1) para que
      el saliente y el entrante coincidan en escala mientras se funden. */
  readonly zoomDesde: number;
  readonly zoomHasta: number;
  /** Punto fijo del zoom: corre el encuadre hacia ese lado. */
  readonly origen?: string;
};

export const Clip: React.FC<Props> = ({
  trimBefore,
  durationInFrames,
  zoomDesde,
  zoomHasta,
  origen = "50% 50%",
}) => {
  const frame = useCurrentFrame();
  // Duración completa de la secuencia, superposiciones incluidas: el zoom no se frena en los
  // fundidos. Lineal a propósito: con una curva, la velocidad cae a cero justo en los bordes.
  const duracion = durationInFrames / VELOCIDAD;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile("8.mp4")}
        trimBefore={trimBefore}
        durationInFrames={durationInFrames}
        playbackRate={VELOCIDAD}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transformOrigin: origen,
          scale: interpolate(frame, [0, duracion], [zoomDesde, zoomHasta], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
