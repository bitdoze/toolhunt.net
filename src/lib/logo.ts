import { join } from 'node:path';
import sharp from 'sharp';

/** Background a logo needs to stay legible: none (opaque), light, dark or neutral. */
export type LogoTile = 'full' | 'light' | 'dark' | 'neutral';

const cache = new Map<string, Promise<LogoTile>>();

export function logoTile(src: string): Promise<LogoTile> {
  let tile = cache.get(src);
  if (!tile) cache.set(src, (tile = measure(src)));
  return tile;
}

async function measure(src: string): Promise<LogoTile> {
  try {
    const data = await sharp(join(process.cwd(), 'public', src))
      .resize(32, 32, { fit: 'inside' })
      .toColourspace('srgb')
      .ensureAlpha()
      .raw()
      .toBuffer();
    let alpha = 0;
    let luma = 0;
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3] / 255;
      alpha += a;
      luma += (a * (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2])) / 255;
    }
    if (alpha / (data.length / 4) > 0.9) return 'full';
    const tone = luma / alpha;
    return tone < 0.35 ? 'light' : tone > 0.75 ? 'dark' : 'neutral';
  } catch {
    // Formats sharp cannot read (.ico) get the light tile.
    return 'light';
  }
}
