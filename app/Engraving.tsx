import {useEffect,useRef} from 'react'

export default function Engraving(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
   const surface=canvas.current!
   const pen=surface.getContext('2d')
   if(!pen)return
   // Keep the cloud engraving static on touch devices. The ridges still drift.
   const touch=matchMedia('(pointer: coarse)')
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   let w=1,h=1,frame=0,last=0,time=0
   let columns=0
   let points=new Float64Array(0),ridge=new Float64Array(0)
   function resize(){
     const ratio=Math.min(devicePixelRatio,1.5,1920/Math.max(1,surface.clientWidth))
     w=surface.clientWidth
     h=surface.clientHeight
     surface.width=w*ratio
     surface.height=h*ratio
     pen!.setTransform(ratio,0,0,ratio,0,0)
     if(!w||!h){columns=0;return}
     columns=Math.floor(w/5)+2
     ridge=new Float64Array(columns)
     points=new Float64Array(66*columns*4)
     // Cache the fixed geometry and the two components of sin(phase + time).
     let k=0
     for(let i=0;i<66;i++){
       const t=i/65
       for(let j=0;j<columns;j++){
         const u=j*5,a=u/w,phase=u*.14+t*10
         points[k++]=h*(.13+.37*t+.11*a)+Math.sin(u*.4+t*7)
         points[k++]=h*(1+Math.sin(t*6+3*a))
         points[k++]=2*Math.sin(phase)
         points[k++]=2*Math.cos(phase)
       }
     }
     draw()
   }
   function draw(){
     const ctx=pen!
     ctx.clearRect(0,0,w,h)
     ctx.strokeStyle='#efe6d5'
     ctx.lineWidth=.85
     const sin=Math.sin(time),cos=Math.cos(time)
     for(let j=0;j<columns;j++){
       const a=j*5/w
       ridge[j]=Math.sin(12*a+time)*.026+Math.sin(26*a-time*.7)*.009
     }
     let k=0
     // One continuous band of fine engraved clouds, tapering toward the sun.
     for(let i=0;i<66;i++){
       const t=i/65
       ctx.beginPath()
       ctx.globalAlpha=.32*Math.sin(t*Math.PI)**2
       for(let j=0;j<columns;j++,k+=4){
         const v=points[k]+points[k+1]*ridge[j]+points[k+2]*cos+points[k+3]*sin
         ctx.lineTo(j*5,v)
       }
       ctx.stroke()
     }
   }
   function tick(now:number){
     if(now-last>=(w<760?70:45)){
       time+=Math.min(now-last,60)*.00032
       last=now
       draw()
     }
     frame=requestAnimationFrame(tick)
   }
   let visible=false
   function start(){
     cancelAnimationFrame(frame)
     if(visible&&!touch.matches&&!motion.matches&&!document.hidden&&!document.documentElement.matches('[data-paused],[data-scrolling],[data-menu-open]')){
       last=performance.now()
       frame=requestAnimationFrame(tick)
     }
   }
   const pause=new MutationObserver(start)
   pause.observe(document.documentElement,{attributes:true,attributeFilter:['data-paused','data-scrolling','data-menu-open']})
   const visibility=new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting
     start()
   })
   visibility.observe(surface)
   const observer=new ResizeObserver(resize)
   observer.observe(surface)
   touch.addEventListener('change',start)
   motion.addEventListener('change',start)
   document.addEventListener('visibilitychange',start)
   start()
   return ()=>{
     cancelAnimationFrame(frame)
     observer.disconnect()
     visibility.disconnect()
     pause.disconnect()
     touch.removeEventListener('change',start)
     motion.removeEventListener('change',start)
     document.removeEventListener('visibilitychange',start)
   }
 },[])
 return <canvas ref={canvas} className="engraving" aria-hidden="true"/>
}




