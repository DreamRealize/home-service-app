const sharp = require("sharp");
(async()=>{
// zoom roof region left block
await sharp("public/images/hero-villa.png").extract({left:250,top:80,width:520,height:280}).resize(1040,560,{kernel:"nearest"}).png().toFile(".tmp-assets/c1.png");
// zoom right wing
await sharp("public/images/hero-villa.png").extract({left:700,top:150,width:560,height:260}).resize(1120,520,{kernel:"nearest"}).png().toFile(".tmp-assets/c2.png");
console.log("ok");
})();
