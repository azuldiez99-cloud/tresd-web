import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Cierre } from "./Cierre";
import { Clip } from "./Clip";
import { FotoFinal } from "./FotoFinal";
import { Texto } from "./Texto";

export type ReelProps = {
  hook: string;
  parte1: string;
  parte1Mini: string;
  parte2: string;
  parte2Mini: string;
  parte3: string;
  parte3Mini: string;
  cierrePregunta: string;
  cierreAccion: string;
};

// Fundido encadenado: fade() deja el clip saliente al 100 % y solo anima la opacidad del
// entrante, que se dibuja encima. No hay caída de brillo ni se ve el fondo.
const curva = Easing.bezier(0.45, 0, 0.55, 1);
const fundido = linearTiming({ durationInFrames: 24, easing: curva });
const fundidoAlFinal = linearTiming({ durationInFrames: 30, easing: curva });

// Línea de tiempo (fotogramas):
//   1 Apertura 0–116 · 2 Encastre 92–164 · 3 Esquina 140–212 · 4 Cajonera 188–278
//   5 L completa 248–526 · 6 Cierre 502–692
// Total: 116 + 72 + 72 + 90 + 278 + 190 − (4 × 24 + 30) = 692 (23,1 s).
export const DURACION_REEL = 692;
// Fotograma en el que el cierre termina de cubrir la foto.
const FIN_VIDEO = 526;

// Scrim de legibilidad (docs/02 §2.4): carbón 0 → 0,55, solo arriba, donde va el texto.
const Scrim: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(to bottom, rgba(35,33,31,0.55) 0%, rgba(35,33,31,0.55) 40%, rgba(35,33,31,0) 66%)",
        opacity: interpolate(frame, [FIN_VIDEO - 24, FIN_VIDEO], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: curva,
        }),
      }}
    />
  );
};

export const Reel: React.FC<ReelProps> = (textos) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <TransitionSeries name="Video">
        {/* Fuente 6,6 → 8,53 s: la toma más amplia, OSB sin terminar + bajo mesada instalado. */}
        <TransitionSeries.Sequence
          name="1 · Apertura"
          durationInFrames={116}
          premountFor={fps}
        >
          <Clip
            trimBefore={198}
            durationInFrames={58}
            zoomDesde={1}
            zoomHasta={1.06}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />
        {/* Fuente 1,2 → 2,4 s: la columna calza contra el tabique. Zoom anclado a la izquierda:
            arranca recortando los bidones del borde derecho. */}
        <TransitionSeries.Sequence
          name="2 · Encastre"
          durationInFrames={72}
          premountFor={fps}
        >
          <Clip
            trimBefore={36}
            durationInFrames={36}
            zoomDesde={1.06}
            zoomHasta={1}
            origen="0% 50%"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />
        {/* Fuente 3,9 → 5,1 s: rinconero, unión de los dos tramos y lateral de roble. El arranque,
            todavía movido, queda dentro del fundido. */}
        <TransitionSeries.Sequence
          name="3 · Esquina de la L"
          durationInFrames={72}
          premountFor={fps}
        >
          <Clip
            trimBefore={117}
            durationInFrames={36}
            zoomDesde={1}
            zoomHasta={1.06}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />
        {/* Fuente 5,1 → 6,6 s: cajonera bajo la ventana y frentes antracita. */}
        <TransitionSeries.Sequence
          name="4 · Cajonera"
          durationInFrames={90}
          premountFor={fps}
        >
          <Clip
            trimBefore={153}
            durationInFrames={45}
            zoomDesde={1.06}
            zoomHasta={1}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={fundidoAlFinal}
        />
        {/* Foto 5.jpg: arranca cerca, sobre la unión de la L, y se abre despacio hasta mostrarla
            completa con la cajonera. Lleva las partes 2 y 3. */}
        <TransitionSeries.Sequence
          name="5 · L completa"
          durationInFrames={278}
          premountFor={fps}
        >
          <FotoFinal
            durationInFrames={278}
            centroDesde={2753}
            centroHasta={2243}
            zoomDesde={1.2}
            zoomHasta={1}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={fundido} />
        <TransitionSeries.Sequence
          name="6 · Cierre"
          durationInFrames={190}
          premountFor={fps}
        >
          <Cierre
            pregunta={textos.cierrePregunta}
            accion={textos.cierreAccion}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Sequence name="Scrim" durationInFrames={FIN_VIDEO} premountFor={fps}>
        <Scrim />
      </Sequence>

      {/* Ningún texto cambia durante un fundido: el saliente termina de irse 6 fotogramas antes
          de que empiece y el entrante aparece 6 fotogramas después de que termina. Donde un
          texto sigue en pantalla durante un fundido, no cambia. */}

      {/* El hook está completo en el fotograma 0 y se termina de ir en el 86 (fundido: 92). */}
      <Sequence name="Hook" durationInFrames={86} premountFor={fps}>
        <Texto
          principal={textos.hook}
          durationInFrames={86}
          tamano={100}
          sinEntrada
        />
      </Sequence>
      {/* Entra en el 122 (fundido 1 termina en 116). El mini gancho entra en el 170, con la
          esquina ya en pantalla (fundido 2 termina en 164). Sigue durante el fundido 3 y se va
          antes del 242 (fundido 4 empieza en 248). */}
      <Sequence
        name="Parte 1"
        from={122}
        durationInFrames={120}
        premountFor={fps}
      >
        <Texto
          indice="01"
          principal={textos.parte1}
          mini={textos.parte1Mini}
          miniDesde={48}
          durationInFrames={120}
        />
      </Sequence>
      {/* Entra en el 284 (el fundido a la foto termina en 278), sobre la unión. */}
      <Sequence
        name="Parte 2"
        from={284}
        durationInFrames={100}
        premountFor={fps}
      >
        <Texto
          indice="02"
          principal={textos.parte2}
          mini={textos.parte2Mini}
          miniDesde={32}
          durationInFrames={100}
        />
      </Sequence>
      {/* Con la L ya abierta. Se termina de ir en el 496 (fundido al cierre: 502). */}
      <Sequence
        name="Parte 3"
        from={390}
        durationInFrames={106}
        premountFor={fps}
      >
        <Texto
          indice="03"
          principal={textos.parte3}
          mini={textos.parte3Mini}
          miniDesde={32}
          durationInFrames={106}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
