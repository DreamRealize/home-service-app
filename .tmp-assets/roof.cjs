const sharp = require("sharp");
(async()=>{
const {data,info}=await sharp("public/images/hero-villa.png").blur(1.5).raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,c=info.channels;
const px=(x,y)=>{const i=(y*W+x)*c;return [data[i],data[i+1],data[i+2]]};
const lum=(p)=>0.299*p[0]+0.587*p[1]+0.114*p[2];
const res=[];
for(let x=0;x<W;x+=8){
  // sky brightness increases toward bottom-left horizon; the house is a strong dark vertical discontinuity
  let best=null,bestScore=-1;
  for(let y=40;y<420;y++){
    const a=px(x,y-6), b=px(x,y+6);
    // gradient of luminance across the column: house edge shows sharp change
    const d=Math.abs(lum(a)-lum(b));
    // also detect local darkness (house roof/walls are dark relative to sky)
    const dark = Math.max(0, (lum(px(x,y-14)) - lum(b)));
    const score = d + dark*0.35;
    if(score>bestScore){bestScore=score;best=y}
  }
  res.push([x,best]);
}
console.log(res.map(r=>r.join(":")).join(" "));
})();
