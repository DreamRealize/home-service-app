const sharp = require("sharp");
(async()=>{
const {data,info}=await sharp("public/images/hero-villa.png").blur(1).raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,c=info.channels;
const lum=(x,y)=>{const i=(y*W+x)*c;return 0.299*data[i]+0.587*data[i+1]+0.114*data[i+2]};
// vertical profile at candidate x: find first strong dark-to-anything transition from top
for(const x of [280,300,340,400,460,520,560,600,640,680,700,720,740,760,780,800,820,840,860,880,900,920,940]){
  let s=[];
  for(let y=90;y<300;y+=10) s.push(y+":"+Math.round(lum(x,y)));
  console.log("x="+x, s.join(" "));
}
})();
