import { describe, expect, it } from 'vitest';
import { aoEntrar, aoSair, RESPIRO_REPLAY } from './bento-replay';

describe('aoSair', () => {
  it('só pausa enquanto a sequência ainda não terminou', () => {
    expect(aoSair({ controlado: false }, 10_000)).toBe('pausar');
  });

  it('pausa se a sequência terminou há menos que o respiro', () => {
    expect(aoSair({ controlado: false, terminouEm: 1000 }, 1000 + RESPIRO_REPLAY - 1)).toBe('pausar');
  });

  it('reinicia quando o respiro já passou', () => {
    expect(aoSair({ controlado: false, terminouEm: 1000 }, 1000 + RESPIRO_REPLAY)).toBe('reiniciar');
    expect(aoSair({ controlado: true, terminouEm: 0 }, 60_000)).toBe('reiniciar');
  });

  it('aceita um respiro próprio', () => {
    expect(aoSair({ controlado: false, terminouEm: 0 }, 500, 500)).toBe('reiniciar');
    expect(aoSair({ controlado: false, terminouEm: 0 }, 499, 500)).toBe('pausar');
  });
});

describe('aoEntrar', () => {
  it('na primeira vez deixa o CSS disparar a sequência', () => {
    expect(aoEntrar({ controlado: false })).toBe('deixar-com-o-css');
  });

  it('depois que o controle assumiu, toca as animações', () => {
    expect(aoEntrar({ controlado: true })).toBe('tocar');
    expect(aoEntrar({ controlado: true, terminouEm: 5 })).toBe('tocar');
  });
});
