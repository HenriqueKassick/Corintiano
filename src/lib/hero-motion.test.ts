import { describe, expect, it } from 'vitest';
import { heroFrame, opacidadePalavra } from './hero-motion';

const U = 1;
const VH = 1000;

describe('heroFrame', () => {
  it('no topo mostra a foto inteira, o título e a seta, com a frase escondida', () => {
    const f = heroFrame(0, U, VH);
    expect(f.mediaRecorte).toBe(0);
    expect(f.mediaY).toBeCloseTo(0);
    expect(f.mediaOpacidade).toBe(1);
    expect(f.introY).toBeCloseTo(0);
    expect(f.introOpacidade).toBe(1);
    expect(f.assinaturaOpacidade).toBe(1);
    expect(f.fraseOpacidade).toBe(0);
    expect(f.fraseY).toBe(70);
    expect(f.fraseEscala).toBe(1);
    expect(f.palavras).toBe(0);
    expect(f.numerosOpacidade).toBe(0);
    expect(f.numerosEscala).toBe(1);
  });

  it('no fim a foto fica à direita e a frase em destaque, como no frame do Figma', () => {
    const f = heroFrame(1, U, VH);
    expect(f.mediaRecorte).toBeCloseTo(65.8);
    expect(f.mediaY).toBeCloseTo(-560);
    expect(f.mediaOpacidade).toBeCloseTo(0.16);
    expect(f.introOpacidade).toBe(0);
    expect(f.introY).toBe(-460);
    expect(f.assinaturaOpacidade).toBe(0);
    expect(f.fraseOpacidade).toBe(1);
    expect(f.fraseY).toBe(-372);
    expect(f.fraseEscala).toBeCloseTo(1.68);
    expect(f.palavras).toBe(1);
    expect(f.numerosOpacidade).toBe(1);
    expect(f.numerosY).toBe(-120);
    expect(f.numerosEscala).toBeCloseTo(1.7);
  });

  it('a assinatura e a seta somem antes de a frase aparecer', () => {
    const f = heroFrame(0.1, U, VH);
    expect(f.assinaturaOpacidade).toBe(0);
    expect(f.fraseOpacidade).toBe(0);
  });

  it('a foto termina de recolher antes de começar a subir', () => {
    const f = heroFrame(0.28, U, VH);
    expect(f.mediaRecorte).toBeCloseTo(65.8);
    expect(f.mediaY).toBeCloseTo(0);
  });

  it('as distâncias acompanham a escala do frame', () => {
    expect(heroFrame(1, 0.5, VH).introY).toBe(-230);
    expect(heroFrame(1, U, 800).mediaY).toBeCloseTo(-448);
  });

  it('progride sem saltos', () => {
    let anterior = heroFrame(0, U, VH);
    for (let i = 1; i <= 100; i++) {
      const atual = heroFrame(i / 100, U, VH);
      expect(atual.mediaRecorte).toBeGreaterThanOrEqual(anterior.mediaRecorte);
      expect(atual.introOpacidade).toBeLessThanOrEqual(anterior.introOpacidade);
      expect(atual.palavras).toBeGreaterThanOrEqual(anterior.palavras);
      expect(Math.abs(atual.fraseY - anterior.fraseY)).toBeLessThan(15);
      anterior = atual;
    }
  });
});

describe('opacidadePalavra', () => {
  it('acende as palavras em ordem', () => {
    expect(opacidadePalavra(0, 0, 10)).toBeCloseTo(0.26);
    expect(opacidadePalavra(0.5, 0, 10)).toBe(1);
    expect(opacidadePalavra(0.5, 4, 10)).toBe(1);
    expect(opacidadePalavra(0.5, 5, 10)).toBeCloseTo(0.26);
    expect(opacidadePalavra(0.55, 5, 10)).toBeCloseTo(0.63);
    expect(opacidadePalavra(1, 9, 10)).toBe(1);
  });
});
