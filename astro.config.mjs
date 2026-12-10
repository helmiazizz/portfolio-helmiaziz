import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { transform as transformCss } from 'lightningcss';

/**
 * Unwraps CSS @layer blocks in-place while preserving cascade order so
 * browsers without CSS Cascade Layers (iOS Safari < 15.4, Chrome < 99,
 * Firefox < 97) still apply the entire stylesheet.
 */
function unwrapCssLayers(css) {
  let result = '';
  let i = 0;
  const len = css.length;

  while (i < len) {
    if (css.startsWith('@layer', i)) {
      const nextChar = css[i + 6];
      if (nextChar === ' ' || nextChar === '\t' || nextChar === '\n' || nextChar === '\r' || nextChar === '{') {
        let j = i + 6;
        while (j < len && css[j] !== '{' && css[j] !== ';') {
          j++;
        }
        if (css[j] === ';') {
          // Empty layer order declaration, safe to omit after flattening
          i = j + 1;
          continue;
        }
        if (css[j] === '{') {
          let depth = 1;
          let k = j + 1;
          while (k < len && depth > 0) {
            if (css[k] === '{') depth++;
            else if (css[k] === '}') depth--;
            k++;
          }
          const inner = css.slice(j + 1, k - 1);
          result += unwrapCssLayers(inner);
          i = k;
          continue;
        }
      }
    }
    result += css[i];
    i++;
  }

  return result;
}

/**
 * Vite plugin that flattens Tailwind v4 @layer blocks and lowers modern CSS
 * syntax (range media queries, logical properties, nesting, color syntax) via
 * LightningCSS targeting legacy Chrome 70+, Safari/iOS 12+, Firefox 70+, Edge 79+.
 */
function legacyCssCompatPlugin() {
  return {
    name: 'legacy-css-compat',
    enforce: 'post',
    generateBundle(_options, bundle) {
      for (const [fileName, asset] of Object.entries(bundle)) {
        if (!fileName.endsWith('.css') || asset.type !== 'asset') continue;
        const source =
          typeof asset.source === 'string'
            ? asset.source
            : Buffer.from(asset.source).toString('utf8');

        const unwrapped = unwrapCssLayers(source);
        const { code } = transformCss({
          filename: fileName,
          code: Buffer.from(unwrapped),
          minify: true,
          targets: {
            chrome: 70 << 16,
            safari: 12 << 16,
            ios_saf: 12 << 16,
            firefox: 70 << 16,
            edge: 79 << 16,
          },
        });

        asset.source = Buffer.from(code).toString('utf8');
      }
    },
  };
}

export default defineConfig({
  site: 'https://helmiaziz.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss(), legacyCssCompatPlugin()],
  },
});
