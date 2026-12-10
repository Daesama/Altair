/**
 * Favicon e imagen OG de Adriana Mancera.
 * - Recorta el círculo del logo original (sin redibujarlo) a src/assets/fotos/logo-circulo.png.
 * - Favicon: ese mismo círculo, en tamaño pequeño.
 * - OG: foto del interior del salón con el logo encima.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ruta = (p) => fileURLToPath(new URL(p, import.meta.url));
const pub = new URL('../public/', import.meta.url);

// El logo viene en un JPG 1530×1115 con el círculo centrado (≈1013 px de diámetro).
const meta = await sharp(ruta('../src/assets/fotos/logo.jpg')).metadata();
const d = Math.round(meta.width * 0.662);
const left = Math.round(meta.width * 0.171), top = Math.round((meta.height - d) / 2);
const mascara = (s) => Buffer.from(`<svg width="${s}" height="${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${s / 2}"/></svg>`);
const circulo = (s) => sharp(ruta('../src/assets/fotos/logo.jpg'))
  .extract({ left, top, width: d, height: d }).resize(s, s)
  .composite([{ input: mascara(s), blend: 'dest-in' }]).png().toBuffer();

await writeFile(ruta('../src/assets/fotos/logo-circulo.png'), await circulo(480));
const png32 = await circulo(32);
await writeFile(new URL('apple-touch-icon.png', pub), await sharp(await circulo(180)).flatten({ background: '#111111' }).png().toBuffer());
await writeFile(new URL('favicon.svg', pub), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><image width="64" height="64" href="data:image/png;base64,${(await circulo(64)).toString('base64')}"/></svg>`);
const h = Buffer.alloc(22);
h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h.writeUInt8(32, 6); h.writeUInt8(32, 7);
h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png32.length, 14); h.writeUInt32LE(22, 18);
await writeFile(new URL('favicon.ico', pub), Buffer.concat([h, png32]));

const fondo = await sharp(ruta('../src/assets/fotos/salon.jpg')).resize(1200, 630, { fit: 'cover' })
  .modulate({ brightness: 0.45 }).toBuffer();
await writeFile(new URL('og.png', pub), await sharp(fondo)
  .composite([{ input: await circulo(380), left: 410, top: 125 }]).png().toBuffer());
console.log('brand: logo-circulo, favicon, apple-touch-icon, og');
