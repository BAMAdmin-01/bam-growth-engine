import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const here = dirname(fileURLToPath(import.meta.url));

describe('brand color tokens', () => {
  const css = readFileSync(resolve(here, 'globals.css'), 'utf8');
  const layout = readFileSync(resolve(here, 'layout.tsx'), 'utf8');

  it('uses BAM Blue as the primary and the darker red only as an accent', () => {
    expect(css).toContain('--color-pine: #364e9b;');
    expect(css).toContain('--color-pine-deep: #304588;');
    expect(css).toContain('--color-pine-active: #273870;');
    expect(css).toContain('--color-brand: #364e9b;');
    expect(css).toContain('--color-clay: #c82532;');
    expect(css).toContain('--color-sun: #fff212;');
    expect(css).not.toContain('--color-pine: #c82532');
    expect(css).not.toContain('--color-pine: #e0313e');
    expect(layout).toContain("themeColor: '#364E9B'");
  });
});
