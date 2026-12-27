const cache = new Map<string, string>();

/**
 * Builds a white-with-source-alpha PNG from an image so it can be used as a CSS mask.
 * Runs once per image, at runtime - adds nothing to the network payload.
 */
export async function alphaMask(src: string, scale = 0.5): Promise<string | null> {
  const hit = cache.get(src);
  if (hit) return hit;
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    await img.decode();
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    const p = data.data;
    for (let i = 0; i < p.length; i += 4) {
      p[i] = 255;
      p[i + 1] = 255;
      p[i + 2] = 255;
    }
    ctx.putImageData(data, 0, 0);
    const url = c.toDataURL("image/png");
    cache.set(src, url);
    return url;
  } catch {
    return null;
  }
}
