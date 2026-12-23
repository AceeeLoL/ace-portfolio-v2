import {useEffect,useRef} from 'react'

export default function Engraving(){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
   const surface=canvas.current!
   const pen=surface.getContext('2d')
   if(!pen)return
   const motion=matchMedia('(prefers-reduced-motion: reduce)')
   let w=1,h=1,frame=0,last=0,time=0
   function resize(){
     const ratio=Math.min(devicePixelRatio,1.5,1920/Math.max(1,surface.clientWidth))
     w=surface.clientWidth
     h=surface.clientHeight
     surface.width=w*ratio
     surface.height=h*ratio
     pen!.setTransform(ratio,0,0,ratio,0,0)
     draw()
   }
   function draw(){
     const ctx=pen!
     ctx.clearRect(0,0,w,h)
     ctx.strokeStyle='#efe6d5'
     ctx.lineWidth=.85
     // One continuous band of fine engraved clouds, tapering toward the sun.
     for(let i=0;i<66;i++){
       const t=i/65
       ctx.beginPath()
       ctx.globalAlpha=.32*Math.sin(t*Math.PI)**2
       for(let u=0;u<=w+5;u+=5){
         const a=u/w
         const ridge=Math.sin(12*a+time)*.026+Math.sin(26*a-time*.7)*.009
         let v=h*(.13+.37*t+.11*a+ridge*(1+Math.sin(t*6+3*a)))
         v+=2*Math.sin(u*.14+t*10+time)+Math.sin(u*.4+t*7)
         ctx.lineTo(u,v)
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
     if(visible&&!motion.matches&&!document.hidden&&!document.documentElement.matches('[data-paused],[data-scrolling],[data-menu-open]')){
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
   motion.addEventListener('change',start)
   document.addEventListener('visibilitychange',start)
   start()
   return ()=>{
     cancelAnimationFrame(frame)
     observer.disconnect()
     visibility.disconnect()
     pause.disconnect()
     motion.removeEventListener('change',start)
     document.removeEventListener('visibilitychange',start)
   }
 },[])
 return <canvas ref={canvas} className="engraving" aria-hidden="true"/>
}




