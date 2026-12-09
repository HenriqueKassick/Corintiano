// O dependency-cruiser não lê arquivos .astro. Este teste aplica o mesmo contrato
// de camadas (.dependency-cruiser.cjs) aos imports de componentes, layouts e páginas.
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(import.meta.dirname, '../..');
const LAYERS = ['lib', 'components', 'layouts', 'pages'] as const;
type Layer = (typeof LAYERS)[number];

const layerOf = (file: string): Layer | undefined =>
  LAYERS.find((layer) => relative(ROOT, file).startsWith(`src/${layer}/`));

function astroFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return astroFiles(path);
    return entry.name.endsWith('.astro') ? [path] : [];
  });
}

function imports(file: string): string[] {
  const source = readFileSync(file, 'utf8');
  return [...source.matchAll(/^\s*import\s[^'"]*['"]([^'"]+)['"]/gm)].map((match) => match[1] ?? '');
}

describe('contrato de arquitetura nos arquivos .astro', () => {
  for (const file of astroFiles(join(ROOT, 'src'))) {
    const from = layerOf(file);
    it(relative(ROOT, file), () => {
      for (const specifier of imports(file)) {
        if (/^@sentry|^@opentelemetry/.test(specifier)) {
          throw new Error(`${specifier}: use src/lib/observability`);
        }
        if (!specifier.startsWith('.')) continue;
        const to = layerOf(resolve(dirname(file), specifier));
        if (!from || !to) continue;
        // Uma camada só depende das que estão abaixo dela (ou de si mesma).
        expect(LAYERS.indexOf(to), `${specifier} sobe de camada`).toBeLessThanOrEqual(LAYERS.indexOf(from));
      }
    });
  }
});
