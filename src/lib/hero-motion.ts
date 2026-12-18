/**
 * Coreografia da Hero em dois tempos (protótipo aprovado).
 * `p` vai de 0 (topo da Hero) a 1 (fim do trecho fixo). `u` é 1px no frame de 1440 x 1000 do Figma.
 */
import { clamp, ease, span } from './motion';

export type HeroFrame = {
  /** Quanto da foto é recortado pela esquerda, em %. */
  mediaRecorte: number;
  mediaY: number;
  mediaOpacidade: number;
  introY: number;
  introOpacidade: number;
  /** Assinatura e seta: somem logo no começo. */
  assinaturaOpacidade: number;
  fraseOpacidade: number;
  fraseY: number;
  fraseEscala: number;
  /** Progresso do acender palavra a palavra, de 0 a 1. */
  palavras: number;
  numerosOpacidade: number;
  numerosY: number;
  numerosEscala: number;
};

export function heroFrame(p: number, u: number, vh: number): HeroFrame {
  const divide = ease(span(p, 0, 0.26));
  const cresce = ease(span(p, 0.3, 1));
  const entraFrase = ease(span(p, 0.15, 0.3));
  const entraNumeros = ease(span(p, 0.22, 0.38));
  return {
    mediaRecorte: divide * 65.8,
    mediaY: -cresce * vh * 0.56,
    mediaOpacidade: 1 - ease(span(p, 0.62, 1)) * 0.84,
    introY: divide * -210 * u + cresce * -250 * u,
    introOpacidade: 1 - ease(span(p, 0.42, 0.88)),
    assinaturaOpacidade: 1 - ease(span(p, 0, 0.09)),
    fraseOpacidade: entraFrase,
    fraseY: (1 - entraFrase) * 70 * u + cresce * -372 * u,
    fraseEscala: 1 + cresce * 0.68,
    palavras: span(p, 0.27, 0.78),
    numerosOpacidade: entraNumeros,
    numerosY: (1 - entraNumeros) * 70 * u + cresce * -120 * u,
    numerosEscala: 1 + cresce * 0.7,
  };
}

/** Opacidade de uma palavra: apagada (0,26) até a frente de leitura passar por ela. */
export function opacidadePalavra(t: number, indice: number, total: number): number {
  return 0.26 + clamp(t * total - indice) * 0.74;
}
