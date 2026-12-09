// Turns the downloaded Unsplash photos (raw/*.jpg) and the company logo into web-ready files.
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
  'floor-embroidery': 'sewing-man',
  'mill-looms': 'looms',
  'mill-loom-threads': 'loom-threads',
  'mill-machinery': 'factory-machinery',
  'mill-spinning': 'machines-row',
  'fabric-shelves': 'fabric-shelves',
  'fabric-rolls': 'fabric-white',
  'fabric-swatches': 'swatches-hands',
  'fabric-studio': 'swatches-table',
  'yarn-cones': 'thread-lot',
  'yarn-spools': 'yarn-rolls',
  'thread-wall': 'thread-spools',
  'cat-knit': 'tshirts-folded',
  'cat-knit-alt': 'tshirts-cotton',
  'cat-woven': 'shirt-white',
  'cat-woven-alt': 'shirt-blue',
  'cat-denim': 'denim-twill',
  'cat-sweater': 'sweater-rust',
  'cat-sweater-alt': 'knit-texture',
  'cat-active': 'active-two',
  'cat-kids': 'kids-rack',
  'cat-kids-alt': 'kids-window',
  'dev-team': 'designers',
  'dev-sketches': 'sketches-board',
  'rack': 'rack-white',
  'port-ship': 'cargo-pier',
  'port-containers': 'containers',
  'port-crane': 'ship-dock',
  'cotton-field': 'cotton-ripe',
  'cotton-close': 'cotton-field',
  'cotton-boll': 'cotton-boll',
  'solar-roofs': 'solar-aerial',
  'factory-roof': 'sawtooth-roof',
}

const manifest = {}
for (const [name, raw] of Object.entries(photos)) {
  const base = sharp(path.join('raw', `${raw}.jpg`)).rotate()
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
