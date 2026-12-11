// Turns the photos in raw/ (Unsplash stock + raw/client from the company files) and the logo into web-ready files.
//   npm run images
// Each photo is written twice: <name>.webp (max 1800px) and <name>-sm.webp (max 760px).
// A manifest with real dimensions goes to app/data/images.json so <Pic> can reserve space.
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const OUT = 'public/images'
const MANIFEST = 'app/data/images.json'
fs.mkdirSync(OUT, { recursive: true })

// site name -> raw file (all from unsplash.com, free licence)
const photos = {
  'floor-line': 'assembly-line',
  'floor-sewing': 'sewing-person',
  'floor-machine': 'sewing-closeup',
  'mill-looms': 'looms',
  'mill-spinning': 'machines-row',
  'fabric-shelves': 'fabric-shelves',
  'fabric-rolls': 'fabric-white',
  'fabric-studio': 'swatches-table',
  'yarn-cones': 'thread-lot',
  'yarn-spools': 'yarn-rolls',
  'thread-wall': 'thread-spools',
  'dev-team': 'designers',
  'port-ship': 'cargo-pier',
  'port-containers': 'containers',
  'port-crane': 'ship-dock',
  'cotton-field': 'cotton-ripe',
  'cotton-close': 'cotton-field',
  'cotton-boll': 'cotton-boll',
  'solar-roofs': 'solar-aerial',
}

// Client photos (raw/client/*): taken from the company profile and collection decks in ../new.
// The file name is the site name. A few need a trim (fractions of width/height to keep).
const clientCrops = {
  'cat-women': { top: 0, left: 0, width: 1, height: 0.93 }, // corner mark
  'g-ruffle-tee': { top: 0.12, left: 0, width: 1, height: 0.88 }, // sticker
}
const padToLandscape = new Set([
  'cat-tops-alt', 'cat-sweats', 'cat-sweats-alt', 'cat-bottoms', 'cat-bottoms-alt', 'cat-kids', 'cat-kids-alt',
  'col-shores', 'col-palm', 'col-shorts', 'col-newborn',
])
const sources = Object.fromEntries(Object.entries(photos).map(([name, raw]) => [name, path.join('raw', `${raw}.jpg`)]))
for (const f of fs.readdirSync('raw/client')) {
  if (/\.(jpe?g|png)$/i.test(f)) sources[f.replace(/\.[^.]+$/, '')] = path.join('raw/client', f)
}

const manifest = {}
for (const [name, file] of Object.entries(sources)) {
  let input = file
  const crop = clientCrops[name]
  if (crop) {
    const { width: w, height: h } = await sharp(file).metadata()
    input = await sharp(file).extract({
      left: Math.round(w * crop.left), top: Math.round(h * crop.top),
      width: Math.round(w * crop.width), height: Math.round(h * crop.height),
    }).toBuffer()
  }
  // Product cut-outs on white go into landscape photo boxes (object-cover). Pad them with white
  // to 5:4 plus a margin, so tall garments such as shorts are not cut off top and bottom.
  if (padToLandscape.has(name)) {
    const flat = await sharp(input).flatten({ background: '#ffffff' }).toBuffer()
    const { width: w, height: h } = await sharp(flat).metadata()
    const H = Math.round(h * 1.14)
    const W = Math.max(Math.round(w * 1.14), Math.round(H * 1.25))
    const x = Math.round((W - w) / 2), y = Math.round((H - h) / 2)
    input = await sharp(flat).extend({ left: x, right: W - w - x, top: y, bottom: H - h - y, background: '#ffffff' }).toBuffer()
  }
  // cut-outs with transparency sit on white, like the rest of the product shots
  const base = sharp(input).rotate().flatten({ background: '#ffffff' })
  const big = await base.clone().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(path.join(OUT, `${name}.webp`))
  await base.clone().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(path.join(OUT, `${name}-sm.webp`))
  manifest[name] = { w: big.width, h: big.height }
  console.log(name.padEnd(20), `${big.width}x${big.height}`)
}

// Logo: the client's stacked PNG (../logo.png). The header needs only the triangle mark,
// the wordmark is set in HTML so it stays sharp and can turn white in the footer.
const logo = '../logo.png'
const { width: lw, height: lh } = await sharp(logo).metadata()
// sharp runs trim() before extract() inside one pipeline, so crop first, then trim.
const markCrop = await sharp(logo)
  .extract({ left: Math.round(lw * 0.24), top: Math.round(lh * 0.09), width: Math.round(lw * 0.52), height: Math.round(lh * 0.47) })
  .png().toBuffer()
const markBuf = await sharp(markCrop).trim({ threshold: 12 }).png().toBuffer()
const clear = { r: 0, g: 0, b: 0, alpha: 0 }
await sharp(markBuf).resize({ height: 160 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo-mark.png'))
await sharp(logo).trim({ threshold: 12 }).resize({ width: 900 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, 'logo-full.png'))
await sharp(markBuf).resize(64, 64, { fit: 'contain', background: clear }).png().toFile('public/favicon.png')
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
  .composite([{ input: await sharp(markBuf).resize(140, 140, { fit: 'contain', background: clear }).toBuffer(), gravity: 'center' }])
  .png().toFile('public/apple-touch-icon.png')
console.log('logo-mark.png, logo-full.png, favicon.png, apple-touch-icon.png')

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
console.log(`\n${Object.keys(manifest).length} photos -> ${OUT}`)
