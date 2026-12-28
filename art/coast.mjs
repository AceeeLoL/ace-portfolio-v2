// Reproducible engraving for the contact panorama. White ink is tinted by CSS.
import sharp from 'sharp'
let seed=2318
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2**32)
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="600" viewBox="0 0 1600 400" fill="none" stroke="white">'
const path=(d,alpha=1,width=1)=>svg+='<path d="'+d+'" opacity="'+alpha+'" stroke-width="'+width+'"/>'
const ridge=(points,base,strength)=>{
 let noise=0,idx=0
 for(let x=0;x<1660;x+=1.65){
   while(x>points[idx+1][0])idx++
   const [x0,y0]=points[idx],[x1,y1]=points[idx+1]
   noise=noise*.89+rand()*4-2
   const y=y0+(y1-y0)*(x-x0)/(x1-x0)+noise+Math.sin(x/17)*3
   const line=base-y
   if(line>0)path(`M${x} ${y}l${-line*.26} ${line}`,strength*(.18+rand()*.65),1.1)
 }
}
ridge([[-1,65],[94,92],[185,34],[252,75],[317,62],[420,138],[485,114],[590,157],[685,137],[742,155],[905,99],[1040,142],[1320,63],[1660,105]],184,.46)
ridge([[-1,112],[49,60],[190,146],[255,117],[445,179],[549,157],[630,183],[722,177],[966,134],[1220,92],[1660,105]],188,.76)
// Keep three interleaved sets of ink strokes behind a fixed shoreline.
const terrain=svg
const waves=['','','']
svg=''
for(let i=0;i<1850;i++){
 const y=190+rand()*200,x=rand()*1600
 path(`M${x} ${y}h${rand()*42+2}`,(.1+rand()*.55)*(390-y)/200,rand()*1.35+.3)
 waves[i%3]+=svg
 svg=''
}
for(let i=0;i<350;i++){
 const y=190+rand()*190
 path(`M${550+(rand()-.5)*(120+(y-190)*.85)} ${y}h${rand()*32}`,.85*(380-y)/190,1.3)
 waves[i%3]+=svg
 svg=''
}
svg=terrain
const coast='M0 198L72 192 100 202 158 212 246 237 375 251 280 267 245 304 34 341 0 376ZM1600 134L1500 115 1415 127 1110 133 1055 146 976 170 932 214 845 232 798 257 711 271 763 298 860 305 677 337 580 400H1600Z'
const bay='<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="318" viewBox="0 188 1000 212" fill="none" stroke="white">'
for(const [i,lines] of waves.entries()){
 await sharp(Buffer.from(bay+lines+'</svg>')).extractChannel('alpha').png().toFile('public/ripple-'+i+'.png')
}
await sharp(Buffer.from(bay+'<path fill="black" stroke="none" d="'+coast+'"/></svg>')).extractChannel('alpha').negate().png().toFile('public/bay.png')
svg+='<defs><clipPath id="coast"><path d="'+coast+'"/></clipPath></defs><g clip-path="url(#coast)"><rect width="1600" height="400" stroke="none" fill="black"/>'
for(let i=0;i<138;i++){
 let d=''
 for(let x=0;x<=1600;x+=5){
   const y=106+i*2.15+Math.sin(x*.042+i*.07)*5+Math.sin(x*.009+i*.048)*19+rand()*4
   d+=(x?'L':'M')+x+' '+y
 }
 path(d,.22+rand()*.6,.8)
}
svg+='</g></svg>'
const engraving=await sharp(Buffer.from(svg)).flatten({background:'#000'}).greyscale().png({palette:true,colours:64}).toBuffer()
await sharp(engraving).webp({lossless:true,effort:6}).toFile('public/coast.webp')
await sharp(engraving).resize(1600).webp({lossless:true,effort:6}).toFile('public/coast-mobile.webp')
