const sharp = require("sharp");
const W=1376,H=768;
// same silhouette polygon, inverted -> sky layer (house area filled with gradient continuation)
const roofline = [
  [0, 460],[340, 192],[356, 189],[380, 181],[420, 166],[460, 150],[500, 134],
  [540, 143],[580, 154],[620, 165],[660, 176],[700, 186],[740, 197],[780, 208],
  [820, 219],[860, 230],[900, 241],[940, 252],[960, 257],[975, 252],[1040, 240],
  [1040, 265],[1200, 258],[1200, 300],
];
(async()=>{
  const pts = roofline.map(([x,y])=>`${x},${y}`).join(" ");
  // sky silhouette polygon = region ABOVE the roofline (sky), plus below-right filler
  const skySvg = `<svg width="${W}" height="${H}"><path d="M 0,0 L ${W},0 L ${W},240 L 1040,240 L 1040,265 L 1200,258 L 1200,300 L ${W},300 L ${W},0 Z" fill="#000"/></svg>`;
  // Build sky by stretching a heavily blurred version of the original photo
  const blurred = await sharp("public/images/hero-villa.png").blur(28).png().toBuffer();
  await sharp(blurred)
    .composite([{ input: Buffer.from(`<svg width="${W}" height="${H}"><rect x="0" y="0" width="${W}" height="${H}" fill="none"/></svg>`) }])
    .png().toFile(".tmp-assets/skyblur.png");
  console.log("ok");
})();
