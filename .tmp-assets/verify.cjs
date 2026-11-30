const sharp = require("sharp");
(async()=>{
const {data,info}=await sharp("public/images/hero-villa.png").blur(1).raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,c=info.channels;
const lum=(x,y)=>{const i=(y*W+x)*c;return Math.round(0.299*data[i]+0.587*data[i+1]+0.114*data[i+2])};
// scan for roof top edge along columns, using "sky-bright then structure" detection with strong drop
for(const x of [340,356,380,420,460,500,540,580,620,660,700,740,780,820,860,900,940,960,980,1000,1020,1040,1100,1150,1200,1240]){
  // print window around expected roof y
  const found=[];
  for(let y=100;y<300;y+=4){ found.push(y+":"+lum(x,y)); }
  // detect first y where lum<140 after being >150
  let top=-1;
  for(let y=110;y<290;y++){
    if(lum(x,y-8)>145 && lum(x,y)<135){ top=y; break; }
  }
  console.log("x="+x, "top="+top);
}
})();
