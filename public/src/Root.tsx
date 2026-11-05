import { Composition, Folder } from "remotion";
import "./index.css";
import { ALTO, ANCHO, DURACION_TOTAL, FPS } from "./content";
import { DURACION_REEL, Reel, type ReelProps } from "./Reel";
import { calcularMetadata, ReelVanitory } from "./vanitory/ReelVanitory";

// Textos compartidos por las dos versiones; solo cambia el hook (para probar cuál rinde más).
const textos: Omit<ReelProps, "hook"> = {
  parte1: "Medimos en obra, no sobre el plano.",
  parte1Mini: "Y eso cambia todo en un rincón.",
  parte2: "Bajo mesada en L, con rinconero y cajonera.",
  parte2Mini: "El detalle está en la unión.",
  parte3: "Lista para recibir la mesada.",
  parte3Mini: "Cuando la obra esté terminada, te mostramos cómo queda.",
  cierrePregunta: "¿Tenés una obra en marcha?",
  cierreAccion: "Escribinos.",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Reel-cocina-en-obra">
        <Composition
          id="ReelHook1"
          component={Reel}
          durationInFrames={DURACION_REEL}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            ...textos,
            hook: "La obra todavía no terminó.\nLa cocina *ya* está.",
          }}
        />
        <Composition
          id="ReelHook2"
          component={Reel}
          durationInFrames={DURACION_REEL}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{
            ...textos,
            hook: "Así se coordina un amoblamiento con la obra en curso.",
          }}
        />
      </Folder>
      <Folder name="Reel-vanitory">
        <Composition
          id="ReelVanitory"
          component={ReelVanitory}
          durationInFrames={DURACION_TOTAL}
          fps={FPS}
          width={ANCHO}
          height={ALTO}
          defaultProps={{ hayMusica: false }}
          calculateMetadata={calcularMetadata}
        />
      </Folder>
    </>
  );
};
