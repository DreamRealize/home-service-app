const sharp = require("sharp");
(async()=>{
const W=1376,H=768;
await sharp("public/images/hero-villa.png").extract({left:0,top:0,width:W,height:480}).resize(1376,480).png().toFile(".tmp-assets/roof.png");
console.log("ok");
})();
