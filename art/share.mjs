// Run from the project root with Node 22.18+ after changing the profile or terrain.
import sharp from 'sharp'
import {profile} from '../app/content.ts'

const width=1200,height=630,ink='#efe6d5',sun='#ff5c28'
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;')
const svg=body=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" fill="${ink}">${body}</svg>`)
const plate=async name=>sharp('public/'+name+'.webp').resize(width,600)
 .extract({left:0,top:0,width,height:525}).png().toBuffer()
const stars=await sharp('public/stars.svg').resize(width,height).png().toBuffer()
const sky=svg(`
 <circle cx="887" cy="204" r="163" fill="none" stroke="${ink}" opacity=".45"/>
 <circle cx="887" cy="204" r="145" fill="${sun}"/>
 <path d="${Array.from({length:72},(_,i)=>{
   const y=4*i-142,x=Math.sqrt(145**2-y**2)
   return 'M'+(887-x)+' '+(204+y)+'h'+2*x
 }).join('')}" stroke="#101010" opacity=".44"/>
 <ellipse cx="887" cy="204" rx="248" ry="55" transform="rotate(-28 887 204)" stroke="${ink}" fill="none" opacity=".7"/>`)
const type=svg(`
 <g font-family="Courier New,monospace" font-weight="bold" font-size="21" letter-spacing="2">
   <circle cx="79" cy="81" r="7" fill="${sun}"/>
   <text x="101" y="88">ACELOSA.DEV</text>
 </g>
 <text x="66" y="209" font-family="Times New Roman,serif" font-style="italic" font-size="90" letter-spacing="-4">${escape(profile.name)}</text>
 <text x="72" y="265" font-family="Arial,sans-serif" font-size="26">${escape(profile.focus)}</text>`)
await sharp({create:{width,height,channels:3,background:'#101010'}})
 .composite([{input:stars},{input:sky},{input:await plate('range'),top:105,left:0},
   {input:await plate('ledge'),top:105,left:0},{input:type}])
 .jpeg({quality:92,mozjpeg:true}).toFile('public/portfolio-preview.jpg')
