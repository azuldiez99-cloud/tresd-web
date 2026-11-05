import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Fragment } from "react";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  getStaticFiles,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import { COLOR, FILTRO } from "../brand";
import {
  CIERRE,
  DURACION_TOTAL,
  DURACION_TRANSICION,
  ESCENAS,
  type Escena as DatosEscena,
  MUSICA,
  type Transicion,
} from "../content";
import { Cierre } from "./Cierre";
import { cajaFit, Clip } from "./Clip";
import { TextoAnimado } from "./TextoAnimado";

export type ReelVanitoryProps = {
  hayMusica: boolean;
};

// El epígrafe va debajo de la foto, alineado con el texto de arriba.
const LEYENDA = { left: 56, separacion: 18 } as const;

const presentacion = (tipo: Transicion) =>
  tipo === "fade" ? fade() : slide({ direction: "from-right" });
const timing = linearTiming({ durationInFrames: DURACION_TRANSICION });

// La música es opcional: un HEAD sobre public/musica.mp3 decide si se agrega.
export const calcularMetadata: CalculateMetadataFunction<
  ReelVanitoryProps
> = async ({ props, abortSignal }) => {
  // Si no está en public/, ni se pide: evita un 404 en la consola.
  if (!getStaticFiles().some((a) => a.name === MUSICA.archivo)) {
    return {
      durationInFrames: DURACION_TOTAL,
      props: { ...props, hayMusica: false },
    };
  }
  let hayMusica = false;
  try {
    const respuesta = await fetch(staticFile(MUSICA.archivo), {
      method: "HEAD",
      signal: abortSignal,
    });
    // El servidor de desarrollo puede responder 200 con HTML para rutas inexistentes.
    const tipo = respuesta.headers.get("content-type") ?? "";
    hayMusica = respuesta.ok && tipo.startsWith("audio");
  } catch {
    hayMusica = false;
  }
  return { durationInFrames: DURACION_TOTAL, props: { ...props, hayMusica } };
};

const Escena: React.FC<{
  readonly escena: DatosEscena;
  readonly primera: boolean;
}> = ({ escena, primera }) => {
  const { width, height } = useVideoConfig();
  const { layout } = escena;
  const posicionLeyenda =
    layout.tipo === "fit"
      ? {
          left: LEYENDA.left,
          top:
            cajaFit(layout, escena.ancho, escena.alto, width, height).abajo +
            LEYENDA.separacion,
        }
      : undefined;

  return (
    <AbsoluteFill>
      <Clip
        foto={escena.foto}
        ancho={escena.ancho}
        alto={escena.alto}
        layout={layout}
        movimiento={escena.movimiento}
        filtro={FILTRO}
        duracion={escena.duracion}
      />
      <TextoAnimado
        texto={escena.texto}
        duracion={escena.duracion}
        posicionLeyenda={posicionLeyenda}
        scrimConEntrada={primera}
      />
    </AbsoluteFill>
  );
};

export const ReelVanitory: React.FC<ReelVanitoryProps> = ({ hayMusica }) => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR.carbon }}>
      <TransitionSeries name="Reel vanitory">
        {ESCENAS.map((escena, i) => (
          <Fragment key={escena.foto}>
            <TransitionSeries.Sequence
              name={escena.nombre}
              durationInFrames={escena.duracion}
              premountFor={fps}
            >
              <Escena escena={escena} primera={i === 0} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={presentacion(escena.transicion)}
              timing={timing}
            />
          </Fragment>
        ))}
        <TransitionSeries.Sequence
          name="7 · Cierre"
          durationInFrames={CIERRE.duracion}
          premountFor={fps}
        >
          <Cierre logo={CIERRE.logo} usuario={CIERRE.usuario} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {hayMusica ? (
        <Audio
          src={staticFile(MUSICA.archivo)}
          volume={(f) =>
            interpolate(
              f,
              [
                0,
                MUSICA.fundidoEntrada,
                durationInFrames - MUSICA.fundidoSalida,
                durationInFrames,
              ],
              [0, MUSICA.volumen, MUSICA.volumen, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            )
          }
        />
      ) : null}
    </AbsoluteFill>
  );
};
