const sharp = require("sharp");
(async()=>{
// simulate: photo + black giant text behind + cutout on top
const text = `<svg width="1376" height="768">
  <text x="60" y="430" font-family="Georgia, serif" font-size="330" font-weight="bold" fill="#111111" letter-spacing="-14">Home</text>
</svg>`;
await sharp("public/images/hero-villa.png")
  .composite([
    { input: Buffer.from(text), top: 0, left: 0 },
    { input: "public/images/hero-villa-cutout.png", top: 0, left: 0 },
  ])
  .png().toFile(".tmp-assets/compose.png");
console.log("ok");
})();
