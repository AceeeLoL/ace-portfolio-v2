import {useEffect,useRef} from 'react'

export default function Finder(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{
   const frame=ref.current!
   const area=frame.parentElement!
   const enabled=matchMedia('(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference)')
   const events=new AbortController()
   const options={signal:events.signal}
   const name=frame.querySelector('b')!
   const caption=new MutationObserver(([entry])=>{
     const data=(entry.target as HTMLElement).dataset
     name.textContent=data.subject??data.caption??''
   })
   let locked:Element|null=null
   const search={width:108,height:32}
   type Bounds=typeof search & {x:number,y:number}
   let current:Bounds|null=null,from:Bounds|null=null
   let goal:Bounds,started=0,raf=0,last=0
   function draw(bounds:Bounds){
     const {x,y,width,height}=bounds
     if(frame.hasAttribute('data-plate')){
       frame.style.setProperty('--frame-x',(x-width/2)+'px')
       frame.style.setProperty('--frame-y',(y-height/2)+'px')
     }
     frame.style.transform=`translate3d(${x}px,${y}px,0)`
     if(width!==current?.width)frame.style.width=width+'px'
     if(height!==current?.height)frame.style.height=height+'px'
     current=bounds
   }
   function animate(now:number){
     raf=0
     if(!current)return
     const dt=last?Math.min(64,now-last):16
     last=now
     if(!from){
       // A short, frame-rate independent trail that settles when the mouse stops.
       const dx=goal.x-current.x,dy=goal.y-current.y
       if(Math.hypot(dx,dy)<.25){
         draw(goal)
         last=0
         return
       }
       const follow=1-Math.exp(-dt/58)
       draw({...goal,x:current.x+dx*follow,y:current.y+dy*follow})
       raf=requestAnimationFrame(animate)
       return
     }
     const t=Math.max(0,Math.min(1,(now-started)/(locked?440:380)))
     const ease=t*t*(3-2*t)
     const blend=(a:number,b:number)=>a+(b-a)*ease
     draw({x:blend(from.x,goal.x),y:blend(from.y,goal.y),
       width:blend(from.width,goal.width),height:blend(from.height,goal.height)})
     if(t<1)raf=requestAnimationFrame(animate)
     else {from=null;last=0}
   }
   let pending:PointerEvent|null=null,pointerFrame=0
   function hide(){
     cancelAnimationFrame(pointerFrame)
     pointerFrame=0
     pending=null
     if(!current)return
     cancelAnimationFrame(raf)
     raf=last=0
     caption.disconnect()
     current=from=null
     locked=null
     area.removeAttribute('data-search')
     frame.removeAttribute('data-lock')
     frame.removeAttribute('data-plate')
   }
   function move(event:PointerEvent){
     if(event.pointerType!=='mouse'||!enabled.matches){hide();return}
     pending=event
     if(!pointerFrame)pointerFrame=requestAnimationFrame(track)
   }
   function track(){
     pointerFrame=0
     if(!pending)return
     const event=pending
     pending=null
     const hit=event.target as Element
     const field=hit.closest('[data-field]')
     if(!hit.isConnected||!field||
        hit.closest('header,footer,dialog,a,input,button:not(.orbit,.target,.solar-toggle,.probe),.hero section,.contact-copy,h2,figcaption,.resume-links')||
        area.closest('main[data-imprint],main[data-transfer],.printing')){
       hide()
       return
     }
     const target=hit.closest('.orbit,.target,.solar-toggle,[data-subject]')
     if(target?.hasAttribute('data-subject')){
       frame.style.setProperty('--pointer-x',event.clientX+'px')
       frame.style.setProperty('--pointer-y',event.clientY+'px')
     }
     if(target&&target===locked)return
     const x=Math.max(56,Math.min(event.clientX,document.documentElement.clientWidth-56))
     const y=Math.max(18,Math.min(event.clientY,innerHeight-18))
     const rect=target?.getBoundingClientRect()
     if(!current){
       area.setAttribute('data-search','')
       draw({x,y,...search})
     }
     goal=rect?{x:rect.left+rect.width/2,y:rect.top+rect.height/2,width:rect.width,height:rect.height}:{x,y,...search}
     // During release the destination follows the mouse without restarting the clock.
     if(locked!==target){
       from=current
       started=performance.now()
       locked=target
       caption.disconnect()
       if(target){
         const info=target.hasAttribute('data-subject')?target as HTMLElement:
           target.matches('.orbit,.solar-toggle')
           ?field.querySelector<HTMLElement>('.sun-id,.solar-id')!
           :target.nextElementSibling as HTMLElement
         name.textContent=info.dataset.subject??info.dataset.caption!
         caption.observe(info,{attributes:true,attributeFilter:['data-caption','data-subject']})
       }
       frame.toggleAttribute('data-plate',!!target?.hasAttribute('data-subject'))
       frame.toggleAttribute('data-lock',!!target)
     }
     if(!raf)raf=requestAnimationFrame(animate)
   }
   area.addEventListener('pointermove',move,options)
   area.addEventListener('pointerleave',hide,options)
   area.addEventListener('pointercancel',hide,options)
   window.addEventListener('blur',hide,options)
   window.addEventListener('scroll',hide,{...options,passive:true})
   window.addEventListener('resize',hide,options)
   window.addEventListener('keydown',hide,options)
   enabled.addEventListener('change',hide,options)
   return ()=>{events.abort();hide()}
 },[])
 return <div ref={ref} className="finder" aria-hidden="true">
   <span><i/><em>SEARCHING</em><b/></span>
   <div className="finder-dot"/>
 </div>
}
