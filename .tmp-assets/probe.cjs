const sharp = require("sharp");
(async()=>{
const meta = await sharp("public/images/hero-villa.png").metadata();
console.log("meta", meta.width, meta.height, meta.format);
const {data,info}=await sharp("public/images/hero-villa.png").raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,c=info.channels;
const px=(x,y)=>{const i=(y*W+x)*c;return [data[i],data[i+1],data[i+2]]};
for(const x of [30,200,400,700,1000,1350]){
  let row=[];
  for(let y=0;y<340;y+=40){const p=px(x,y);row.push(y+":"+p.join(","))}
  console.log("x="+x, row.join(" | "));
}
})();
