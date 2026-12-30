import {useEffect,useRef} from 'react'

function smooth(t:number,from:number,to:number){
 const k=Math.max(0,Math.min(1,(t-from)/(to-from)))
 return k*k*(3-2*k)
}
const mix=(a:number,b:number,k:number)=>a+(b-a)*k

// Four cubic arcs: retract the handles to turn a disc into the rack's diamond.
function face(x:number,y:number,round:number){
 const a=x*.552285*round,b=y*.552285*round
 return `M${-x} 0 C${-x} ${-b} ${-a} ${-y} 0 ${-y}
 C${a} ${-y} ${x} ${-b} ${x} 0
 C${x} ${b} ${a} ${y} 0 ${y}
 C${-a} ${y} ${-x} ${b} ${-x} 0Z`
}

export default function SolarTransfer(){
 const ref=useRef<SVGSVGElement>(null)
 useEffect(()=>{
   const svg=ref.current!
   const main=svg.closest('main')!
   const hero=main.querySelector<HTMLElement>('.hero')!
   const scene=main.querySelector<HTMLElement>('.scene')!
   const sun=scene.querySelector<HTMLButtonElement>('.orbit')!
   const target=main.querySelector<SVGSVGElement>('.network')!
   const chapter=main.querySelector<HTMLElement>('#work .chapter')!
   const touch=matchMedia('(pointer: coarse)')
   const about=main.querySelector<HTMLElement>('#about')!
   const slot=about.querySelector<HTMLElement>('.solar-slot')!
   const disc=slot.querySelector<HTMLElement>('.about-sun')!
   const layers=Array.from(svg.querySelectorAll<SVGGElement>('.slice'),layer=>{
     const [side,top,detail]=Array.from(layer.children)
     return {layer,side,top,detail}
   })
   const rings=svg.querySelector<SVGGElement>('.transfer-rings')!
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   let frame=0,active=false
   function reset(){
     main.removeAttribute('data-imprint')
     main.removeAttribute('data-transfer')
     svg.style.display='none'
     active=false
   }
   // Ease wheel steps on the artwork only. The page and anchor links stay native.
   let position=window.scrollY,last=0
   function paint(now:number){
     frame=0
     const actual=window.scrollY
     const start=about.offsetTop
     const height=about.offsetHeight
     if(actual>start+height||motion.matches){
       if(active)reset()
       position=actual
       last=0
       return
     }
     const delta=actual-position
     const dt=last?Math.min(64,now-last):16
     const snap=touch.matches||Math.abs(delta)>innerHeight*.55||Math.abs(delta)<.35
     position=snap?actual:position+delta*(1-Math.exp(-dt/76))
     last=snap?0:now
     if(!snap)queue()
     const scroll=position
     const local=scroll-start
     const distance=Math.min(height,window.innerHeight)
     const departure=local-(height-distance)
     const t=departure/distance
     if(scroll<=0||(local>=0&&departure<=0)||t>=.94){
       if(active)reset()
       return
     }
     active=true
     const style=hero.style
     const h=window.innerHeight
     const rect=slot.getBoundingClientRect()
     const cx=rect.left+rect.width/2,cy=rect.top+rect.height/2
     const core=disc.offsetWidth/2
     if(local<0){
       const p=scroll/start
       const sx=sun.offsetLeft,sy=sun.offsetTop
       const radius=sun.offsetWidth/2
       const travel=smooth(p,0,.86)
       const x=mix(sx,cx,travel)
       const y=mix(sy,cy+actual-start,travel)+h*.065*Math.sin(Math.PI*p)
       const r=mix(radius,core,smooth(p,.28,.71))
       const handoff=smooth(p,.18,.27)
       main.removeAttribute('data-transfer')
       main.setAttribute('data-imprint',p<.25?'departing':'forming')
       svg.style.display='none'
       style.setProperty('--art-fade',String(1-smooth(p,.06,.34)))
       style.setProperty('--ridge-shift',smooth(p,0,.33)*h*.31+'px')
       style.setProperty('--ledge-shift',smooth(p,0,.33)*h*.16+'px')
       style.setProperty('--copy-fade',String(1-smooth(p,.04,.25)))
       style.setProperty('--disc-fade',String(1-smooth(p,.25,.31)))
       style.setProperty('--sun-transform',`translate3d(${x-sx}px,${y-sy+actual}px,0) scale(${r/radius})`)
       about.style.setProperty('--position',`translate(${x-cx}px,${y-cy}px) scale(${r/core})`)
       about.style.setProperty('--bio',String(smooth(p,.52,.89)))
       about.style.setProperty('--sun-strength',String(handoff))
       return
     }
     main.removeAttribute('data-imprint')
     const box=target.getBoundingClientRect()
     const k=box.width/640
     const sx=cx,sy=cy+departure+actual-scroll
     const radius=core
     const travel=smooth(t,0,.46)
     const land=smooth(t,.4,.9)
     const tilt=smooth(t,.24,.61)
     const split=smooth(t,.52,.86)
     const handoff=smooth(t,.24,.32)
     const x=mix(sx,box.left+320*k,smooth(t,.1,.9))
     const lift=h*.045*Math.sin(Math.PI*smooth(t,0,.46))
     // Aim at the settled rack instead of chasing it up from below the fold.
     const remaining=start+height-actual
     const destination=box.top+156*k-remaining*(1-smooth(t,.63,.93))
     const y=mix(mix(sy,h*.4,travel)-lift,destination,land)
     const size=mix(radius*(1-.25*travel),67*k,smooth(t,.26,.84))
     const depth=size*mix(1,32/67,tilt)
     const scale=size/67
     main.setAttribute('data-transfer',t<.25?'departing':t<.78?'forming':'landing')
     about.style.setProperty('--bio',String(1-smooth(t,.03,.21)))
     about.style.setProperty('--ring-strength',String(1-smooth(t,.05,.29)))
     about.style.setProperty('--sun-strength',String(1-handoff))
     about.style.setProperty('--position',`translate(${x-cx}px,${y-cy}px) scale(${size/core})`)
     chapter.style.setProperty('--ruler-fade',String(smooth(t,.72,.91)))
     svg.style.display=handoff?'block':'none'
     if(!handoff)return
     svg.style.opacity=String(handoff)
     svg.style.transform=`translate3d(${x}px,${y}px,0)`
     rings.setAttribute('transform',`scale(${size/67} ${depth/67}) rotate(${-28*(1-tilt)})`)
     rings.style.opacity=String((1-smooth(t,.5,.83))*.55)
     const outline=face(size,depth,1-tilt)
     layers.forEach(({layer,side,top,detail},i)=>{
       layer.setAttribute('transform',`translate(0 ${(2-i)*23*split*scale})`)
       layer.style.opacity=String(i===4?1:split)
       side.setAttribute('transform',`scale(${scale})`)
       side.setAttribute('opacity',String(split))
       top.setAttribute('d',outline)
       detail.setAttribute('transform',`scale(${scale})`)
       detail.setAttribute('opacity',String(split))
     })
   }
   function queue(){if(!frame)frame=requestAnimationFrame(paint)}
   const size=new ResizeObserver(queue)
   size.observe(hero)
   size.observe(about)
   size.observe(slot)
   size.observe(target)
   window.addEventListener('scroll',queue,{passive:true})
   window.addEventListener('resize',queue)
   motion.addEventListener('change',queue)
   paint(performance.now())
   return ()=>{
     cancelAnimationFrame(frame)
     size.disconnect()
     window.removeEventListener('scroll',queue)
     window.removeEventListener('resize',queue)
     motion.removeEventListener('change',queue)
     reset()
   }
 },[])
 return <svg className="solar-transfer" ref={ref} aria-hidden="true" width="1" height="1">
   <g className="transfer-rings" fill="none" stroke="currentColor" strokeWidth=".4">
     <circle r="83"/><ellipse rx="125" ry="35"/>
   </g>
   {Array.from({length:5},(_,i)=><g className="slice" key={i} stroke="var(--sun)" strokeWidth="1.5">
     <path fill="var(--bg)" d="M-67 0L0 -32 67 0V17L0 49 -67 17Z"/>
     <path fill="var(--sun)"/>
     <path fill="none" d="M0 32V49M-59 12l35 17M43 20l5 -2m4 -2 6 -3" strokeWidth="3"/>
   </g>)}
 </svg>
}

