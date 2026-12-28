import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

const mix=(a:number,b:number,t:number)=>a+(b-a)*t
function ease(p:number,start:number,end:number){
 const t=Math.max(0,Math.min(1,(p-start)/(end-start)))
 return t*t*(3-2*t)
}

export function connectPlates(pair:HTMLElement){
 gsap.registerPlugin(ScrollTrigger)
 const chip=pair.querySelector<SVGSVGElement>('.processor')!
 const chart=pair.querySelector<SVGSVGElement>('.transit')!
 const flight=pair.querySelector<SVGSVGElement>('.plate-flight')!
 const core=flight.querySelector('.flying-core')!
 const traces=flight.querySelectorAll<SVGPathElement>('g path')
 const media=gsap.matchMedia()
 media.add('(prefers-reduced-motion: no-preference)',()=>{
   const state={progress:0}
   let x0=0,y0=0,x1=0,y1=0,s0=1,s1=1,rail=0
   function measure(){
     const box=pair.getBoundingClientRect()
     const a=chip.getBoundingClientRect(),b=chart.getBoundingClientRect()
     x0=a.left+a.width/2-box.left
     y0=a.top+a.height/2-box.top
     x1=b.left+b.width/2-box.left
     y1=b.top+b.height/2-box.top
     s0=a.width/380
     s1=b.width/300
     rail=innerWidth<=760?a.right-box.left-8:0
   }
   function draw(){
     const p=state.progress
     pair.toggleAttribute('data-retract',p>.001)
     const collapse=ease(p,0,.29),round=ease(p,.21,.72)
     const depart=ease(p,.18,.34),land=ease(p,.68,.86)
     const travel=ease(p,.22,.79)
     const edge=rail?ease(p,.16,.34)*(1-ease(p,.66,.84)):0
     const x=mix(mix(x0,x1,travel),rail,edge)
     const y=mix(y0-48*s0*(1-collapse),y1,travel)
     const scale=mix(mix(s0,s1,round),.09,edge)
     const set=(key:string,v:number,unit='')=>pair.style.setProperty('--'+key,v.toFixed(4)+unit)
     set('base-shift',-53*collapse,'px')
     set('lid-shift',48*collapse,'px')
     set('metal',1-depart)
     set('connections',1-ease(p,.001,.15))
     set('traces',1-ease(p,.15,.26))
     set('world',land)
     set('world-size',mix(.89,1,land))
     set('arc',1-ease(p,.76,.99))
     flight.style.opacity=String(ease(p,.09,.21)*(1-ease(p,.71,.86)))
     if(p<=.09||p>=.86)return
     flight.style.transform=`translate3d(${x-160}px,${y-160}px,0) scale(${scale})`
     // The chip's projected square rounds into a circle using four cubic arcs.
     const w=mix(70.4,65,round),h=mix(33.6,65,round)
     const a=.552285*w*round,b=.552285*h*round
     core.setAttribute('d',`M0 ${-h}C${a} ${-h} ${w} ${-b} ${w} 0 S${a} ${h} 0 ${h} S${-w} ${b} ${-w} 0 S${-a} ${-h} 0 ${-h}Z`)
     traces.forEach((trace,i)=>{
       const t=ease(p,.18+i*.035,.7+i*.035)
       const rx=mix(82+i*13,142-i*8,t),ry=mix(39+i*6,34+i*12,t)
       const u=.552285*rx*t,v=.552285*ry*t
       trace.setAttribute('d',`M0 ${-ry} C${u} ${-ry} ${rx} ${-v} ${rx} 0 S${u} ${ry} 0 ${ry} S${-rx} ${v} ${-rx} 0 S${-u} ${-ry} 0 ${-ry}Z`)
       trace.setAttribute('transform',`rotate(${-16*t})`)
     })
   }
   measure()
   draw()
   pair.setAttribute('data-flight','')
   gsap.to(state,{progress:1,ease:'none',onUpdate:draw,scrollTrigger:{
     trigger:pair,endTrigger:pair.querySelector('#records'),
     start:()=>`top ${getComputedStyle(pair.querySelector('#toolkit')!).scrollMarginTop}`,
     end:'top 16%',scrub:.19,
     onRefresh:()=>{measure();draw()}
   }})
   return ()=>{
     pair.removeAttribute('data-flight')
     pair.removeAttribute('data-retract')
     flight.style.opacity='0'
     for(const key of ['base-shift','lid-shift','metal','connections','traces','world','world-size','arc'])pair.style.removeProperty('--'+key)
   }
 })
 return ()=>media.revert()
}
