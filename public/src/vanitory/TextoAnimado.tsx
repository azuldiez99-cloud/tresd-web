import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLOR, CURVA, FUENTE, PESO, SCRIM, SOMBRA_TEXTO } from "../brand";
import type { Texto } from "../content";

// Entrada: opacidad 0 → 1 en 12 fotogramas y 24 px de subida, desde el fotograma 6.
const DESDE = 6;
const ENTRADA = 12;
const SUBIDA = 24;
// El mini gancho ocupa los últimos 30 fotogramas de la escena.
const MINI_ANTES_DEL_FINAL = 30;

// Texto arriba, en la zona segura de Instagram (los 250 px superiores quedan libres).
const BLOQUE = { top: 340, lados: 56 } as const;

const TAMANO = { hook: 84, cuerpo: 60, detalle: 36, mini: 42, leyenda: 24 };

type Props = {
  readonly texto: Texto;
  readonly duracion: number;
  /** Debajo de la foto, alineada con el texto, para la leyenda. */
  readonly posicionLeyenda?: { readonly left: number; readonly top: number };
  /** true: el scrim entra con el texto (primera escena). false: el scrim está desde el primer
      fotograma y solo entra el texto, así no parpadea en las transiciones. */
  readonly scrimConEntrada: boolean;
};

const aparece = (frame: number, desde: number) => {
  const opciones = {
    easing: CURVA,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  } as const;
  return {
    opacity: interpolate(frame, [desde, desde + ENTRADA], [0, 1], opciones),
    translate: `0px ${interpolate(frame, [desde, desde + ENTRADA], [SUBIDA, 0], opciones)}px`,
  };
};

export const TextoAnimado: React.FC<Props> = ({
  texto,
  duracion,
  posicionLeyenda,
  scrimConEntrada,
}) => {
  const frame = useCurrentFrame();
  const entrada = aparece(frame, DESDE);
  const esHook = texto.tipo === "hook";

  return (
    <AbsoluteFill>
      {/* Legibilidad sin caja: oscurece solo la parte de arriba, donde va el texto. */}
      <AbsoluteFill
        style={{
          background: SCRIM,
          opacity: scrimConEntrada ? entrada.opacity : 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: BLOQUE.top,
          left: BLOQUE.lados,
          right: BLOQUE.lados,
          color: COLOR.crema,
          fontFamily: FUENTE,
          textTransform: "uppercase",
          textShadow: SOMBRA_TEXTO,
        }}
      >
        <div style={entrada}>
          <div
            style={{
              fontWeight: esHook ? PESO.hook : PESO.cuerpo,
              fontSize: esHook ? TAMANO.hook : TAMANO.cuerpo,
              lineHeight: esHook ? 1.08 : 1.14,
              letterSpacing: "0.01em",
              textWrap: "balance",
            }}
          >
            {texto.principal}
          </div>
          {texto.detalle ? (
            <div
              style={{
                marginTop: 20,
                fontWeight: PESO.cuerpo,
                fontSize: TAMANO.detalle,
                lineHeight: 1.25,
                letterSpacing: "0.06em",
              }}
            >
              {texto.detalle}
            </div>
          ) : null}
        </div>
        {texto.miniGancho ? (
          <div
            style={{
              paddingTop: 30,
              ...aparece(frame, duracion - MINI_ANTES_DEL_FINAL),
            }}
          >
            <div
              style={{ width: 120, height: 2, backgroundColor: COLOR.crema }}
            />
            <div
              style={{
                marginTop: 26,
                fontWeight: PESO.cuerpo,
                fontSize: TAMANO.mini,
                lineHeight: 1.2,
                letterSpacing: "0.04em",
              }}
            >
              {texto.miniGancho}
            </div>
          </div>
        ) : null}
      </div>

      {/* Epígrafe bajo la foto, carbón sobre lino. Sin entrada: se ve desde el primer
          fotograma, igual que la foto que acompaña. */}
      {texto.leyenda && posicionLeyenda ? (
        <div
          style={{
            position: "absolute",
            left: posicionLeyenda.left,
            top: posicionLeyenda.top,
            color: COLOR.carbon,
            fontFamily: FUENTE,
            fontWeight: PESO.cuerpo,
            fontSize: TAMANO.leyenda,
            lineHeight: 1,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {texto.leyenda}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
