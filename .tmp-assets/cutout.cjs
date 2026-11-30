const sharp = require("sharp");

const W = 1376, H = 768;

// Sky-side roofline (top edge of the villa silhouette), traced from the source photo.
const roofline = [
  [0, 460],            // far left: nothing above horizon sky
  [340, 192],
  [356, 189],          // front-left tip of upper cantilevered slab
  [380, 181],
  [420, 166],
  [460, 150],
  [500, 134],          // apex of roof slab
  [540, 143],
  [580, 154],
  [620, 165],
  [660, 176],
  [700, 186],
  [740, 197],
  [780, 208],
  [820, 219],
  [860, 230],
  [900, 241],
  [940, 252],
  [960, 257],
  [975, 252],          // glass balustrade starts (top of railing ~238)
  [1040, 240],
  [1040, 265],         // step down to concrete wing roof
  [1200, 258],
  [1200, 300],
];

(async () => {
  // 1) Build an SVG mask: white = keep (house), black = transparent (sky)
  const pts = roofline.map(([x, y]) => `${x},${y}`).join(" ");
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <path d="M ${pts} L ${W},${H} L 0,${H} Z" fill="#fff"/>
  </svg>`;

  // 2) Apply the mask as the alpha channel of the original photo
  const mask = await sharp(Buffer.from(svg)).blur(1.2).png().toBuffer();
  const { data, info } = await sharp("public/images/hero-villa.png")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const m = await sharp(mask).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  const mc = m.info.channels;

  for (let i = 0, p = 0; i < info.width * info.height; i++, p += info.channels) {
    const o = i * 4;
    out[o] = data[p];
    out[o + 1] = data[p + 1];
    out[o + 2] = data[p + 2];
    out[o + 3] = m.data[i * mc]; // alpha from mask luminance
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .png({ compressionLevel: 9 })
    .toFile("public/images/hero-villa-cutout.png");

  console.log("written");
})();
