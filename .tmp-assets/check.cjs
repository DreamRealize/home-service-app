const sharp = require("sharp");
(async()=>{
await sharp("public/images/hero-villa-cutout.png")
  .flatten({background:"#ff00ff"})
  .png().toFile(".tmp-assets/check.png");
console.log("ok");
})();
