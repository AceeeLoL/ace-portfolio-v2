import {useEffect,useRef} from 'react'

export default function Identification({subject,file,caption}:{subject:string,file:string,caption:string}){
 const frame=useRef<HTMLDivElement>(null)
 const coords=useRef<HTMLElement>(null)
 const size=useRef<HTMLElement>(null)
 useEffect(()=>{
   const box=frame.current!
   const target=box.parentElement!.querySelector<HTMLElement>(
     subject==='sun'?'.orbit':subject==='solar'?'.solar-toggle':'.'+subject
   )!
   let raf=0,x=0,y=0
   function track(event:PointerEvent){
     if(event.pointerType!=='mouse')return
     x=event.clientX
     y=event.clientY
     if(!raf)raf=requestAnimationFrame(paint)
   }
   function paint(){
     raf=0
     const rect=target.getBoundingClientRect()
     const dx=Math.round(x-rect.left),dy=Math.round(y-rect.top)
     box.style.setProperty('--ax',dx+'px')
     box.style.setProperty('--ay',dy+'px')
     const label='X '+dx+'   Y '+dy
     if(coords.current&&coords.current.textContent!==label)coords.current.textContent=label
     box.toggleAttribute('data-tracking',true)
   }
   function leave(){
     cancelAnimationFrame(raf)
     raf=0
     box.removeAttribute('data-tracking')
   }
   const events=new AbortController()
   const options={signal:events.signal}
   target.addEventListener('pointerenter',track,options)
   target.addEventListener('pointermove',track,options)
   target.addEventListener('pointerleave',leave,options)
   const observer=new ResizeObserver(([entry])=>{
     const {width,height}=entry.contentRect
     if(size.current)size.current.textContent=Math.round(width)+' × '+Math.round(height)+' px'
   })
   observer.observe(frame.current!)
   return ()=>{
     leave()
     events.abort()
     observer.disconnect()
   }
 },[])
 return <div ref={frame} className={'ident '+subject+'-id'} data-caption={caption} aria-hidden="true">
   <span>{file}</span>
   <i className="ticks"/><i className="scan"/>
   <i className="guides"/>
   <div className="readout"><div className="object-name">{caption}</div><small ref={size}/><small ref={coords} className="coordinates"/></div>
 </div>
}
