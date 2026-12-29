import {useEffect,useRef,type ReactNode} from 'react'
import './plate-transition.css'

export default function PlateTransition({children}:{children:ReactNode}){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const pair=ref.current!
   if(!pair.querySelector('.transit'))return
   let dispose:(()=>void)|undefined
   let active=true
   const motion=matchMedia('(prefers-reduced-motion: no-preference)')
   const nearby=new IntersectionObserver(([entry])=>{
     if(!entry.isIntersecting||!motion.matches)return
     nearby.disconnect()
     import('./plateMotion').then(({connectPlates})=>{
       if(active)dispose=connectPlates(pair)
     }).catch(()=>{ /* Both engraved illustrations remain usable without the animation. */ })
   },{rootMargin:'100% 0px'})
   function observe(){if(motion.matches&&!dispose)nearby.observe(pair)}
   observe()
   motion.addEventListener('change',observe)
   return ()=>{
     active=false
     nearby.disconnect()
     motion.removeEventListener('change',observe)
     dispose?.()
   }
 },[])
 return <div className="plate-pair" ref={ref}>
   {children}
   <svg className="plate-flight" aria-hidden="true" viewBox="-160 -160 320 320" fill="none" stroke="var(--sun)">
     <defs>
       <pattern id="core-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(16)">
         <rect width="4" height="4" fill="var(--sun)" stroke="none"/>
         <path d="M0 0V4" stroke="var(--bg)" strokeWidth="1.8"/>
       </pattern>
     </defs>
     <path className="flying-core" fill="url(#core-hatch)"/>
     <use className="flight-dial" href="#orbital-bezel" stroke="currentColor"/>
     <g className="flight-meridians" stroke="var(--bg)" strokeWidth="1.5">
       {[10,26,42,56,63].map(r=><ellipse key={r} rx={r} ry="63"/>)}
     </g>
     <g className="flying-traces">
       {[0,1,2].map(i=><path key={i} strokeWidth={i===0?1.8:1} opacity={1-i*.3}/>)}
     </g>
   </svg>
 </div>
}
