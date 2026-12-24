import {useEffect,useState} from 'react'
import './motion.css'

export default function MotionControl(){
 const [paused,setPaused]=useState(false)
 useEffect(()=>{
   const root=document.documentElement
   const nearby=new IntersectionObserver(entries=>{
     for(const entry of entries)if(entry.isIntersecting){
       entry.target.setAttribute('data-ready','')
       nearby.unobserve(entry.target)
     }
   },{rootMargin:'400px 0px'})
   document.querySelectorAll('#work,#contact').forEach(el=>nearby.observe(el))
   window.dispatchEvent(new Event('art-observed'))
   try{setPaused(localStorage.ambient==='off')}catch{}
   const visible=new IntersectionObserver(entries=>{
     for(const entry of entries) entry.target.toggleAttribute('data-visible',entry.isIntersecting && entry.intersectionRatio>=.18)
   },{threshold:[0,.18]})
   document.querySelectorAll('.hero,.spread,.signature,#toolkit,#records,#contact').forEach(el=>visible.observe(el))
   const hero=document.querySelector<HTMLElement>('.hero')!
   const sky=hero.querySelector<HTMLElement>('.sky')!
   const scene=hero.querySelector<HTMLElement>('.scene')!
   const reduced=matchMedia('(prefers-reduced-motion: reduce)')
   let frame=0,x=0,y=0
   function paint(){
     frame=0
     if(reduced.matches||root.matches('[data-scrolling],[data-paused]'))return
     const dx=x/innerWidth-.5
     scene.style.setProperty('--pan',dx*14+'px')
     sky.style.setProperty('--sky-x',-dx*32+'px')
     sky.style.setProperty('--sky-y',(0.5-y/innerHeight)*20+'px')
   }
   function drift(event:PointerEvent){
     if(event.pointerType!=='mouse'||reduced.matches||root.matches('[data-scrolling],[data-paused]'))return
     x=event.clientX
     y=event.clientY
     if(!frame)frame=requestAnimationFrame(paint)
   }
   function recenter(){
     cancelAnimationFrame(frame)
     frame=0
     scene.style.removeProperty('--pan')
     sky.style.removeProperty('--sky-x')
     sky.style.removeProperty('--sky-y')
   }
   hero.addEventListener('pointermove',drift)
   hero.addEventListener('pointerleave',recenter)
   // Resume from each loop's current frame after the scroll timeline settles.
   let timer:number
   function scrolling(){
     if(!root.hasAttribute('data-scrolling'))root.setAttribute('data-scrolling','')
     clearTimeout(timer)
     timer=window.setTimeout(()=>root.removeAttribute('data-scrolling'),180)
   }
   window.addEventListener('scroll',scrolling,{passive:true})
   function visibility(){root.toggleAttribute('data-background',document.hidden)}
   document.addEventListener('visibilitychange',visibility)
   visibility()
   return ()=>{
     visible.disconnect()
     nearby.disconnect()
     cancelAnimationFrame(frame)
     hero.removeEventListener('pointermove',drift)
     hero.removeEventListener('pointerleave',recenter)
     window.removeEventListener('scroll',scrolling)
     clearTimeout(timer)
     root.removeAttribute('data-scrolling')
     document.removeEventListener('visibilitychange',visibility)
   }
 },[])
 const action=paused?'Resume ambient motion':'Pause ambient motion'
 return <button className="motion-control" title={action} aria-label={action} onClick={()=>{
   document.documentElement.toggleAttribute('data-paused',!paused)
   try{localStorage.ambient=paused?'on':'off'}catch{}
   setPaused(!paused)
 }}>
 <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
 <path d={paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3ZM10 2h3v12h-3Z'}/>
 </svg></button>
}


