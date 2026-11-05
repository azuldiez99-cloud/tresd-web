import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { COLOR, CURVA, FUENTE, PESO } from "../brand";

// El logo llega con el fundido (12 fotogramas); el usuario entra 6 fotogramas después.
const DESDE_USUARIO = 18;
const ENTRADA = 12;
const ANCHO_LOGO = 620;

type Props = {
  readonly logo: string;
  readonly usuario: string;
};

export const Cierre: React.FC<Props> = ({ logo, usuario }) => {
  const frame = useCurrentFrame();
  const opciones = {
    easing: CURVA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR.carbon,
        alignItems: "center",
        justifyContent: "center",
        gap: 56,
      }}
    >
      {/* Versión negativa (crema sobre carbón), sin recolorear. */}
      <Img src={staticFile(logo)} style={{ width: ANCHO_LOGO }} />
      <div
        style={{
          fontFamily: FUENTE,
          fontWeight: PESO.cuerpo,
          fontSize: 44,
          letterSpacing: "0.04em",
          color: COLOR.crema,
          opacity: interpolate(
            frame,
            [DESDE_USUARIO, DESDE_USUARIO + ENTRADA],
            [0, 1],
            opciones,
          ),
          translate: `0px ${interpolate(frame, [DESDE_USUARIO, DESDE_USUARIO + ENTRADA], [24, 0], opciones)}px`,
        }}
      >
        {usuario}
      </div>
    </AbsoluteFill>
  );
};
