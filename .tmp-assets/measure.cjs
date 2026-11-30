const sharp = require("sharp");
(async()=>{
const {data,info}=await sharp(".tmp-assets/hero4.png").raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,c=info.channels;
console.log("shot",W,H);
const lum=(x,y)=>{const i=(y*W+x)*c;return 0.299*data[i]+0.587*data[i+1]+0.114*data[i+2]};
// dark-pixel density per 100px band in the sky region (above roofline) across x
for(let y=0;y<420;y+=60){
  let row=[];
  for(let x=0;x<W;x+=120){
    let dark=0,n=0;
    for(let yy=y;yy<y+60;yy+=4)for(let xx=x;xx<x+120;xx+=4){n++; if(lum(xx,yy)<70)dark++;}
    row.push(Math.round(100*dark/n)+"%");
  }
  console.log("y="+y, row.join(" "));
}
})();
