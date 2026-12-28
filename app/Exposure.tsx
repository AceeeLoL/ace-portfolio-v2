import {useRef} from 'react'

export default function Exposure(){
 const root=useRef<HTMLDivElement>(null)
 function blend(value:number){
   const style=root.current!.style
   style.setProperty('--mix',String(value/100))
   style.setProperty('--shift',value-50+'%')
 }
 function reset(){blend(50)}
 return <div className="exposure" ref={root}>
   <div className="negative lake"><span>A / Basin</span></div>
   <div className="negative planet"><span>B / Orbit</span></div>
   <div className="alignment"><i/><i/><i/><i/></div>
   <div className="balance"><span>A</span><i/><span>B</span></div>
   <input type="range" min="0" max="100" defaultValue="50" aria-label="Illustration: blend the mountain lake and ringed planet"
     onInput={event=>blend(event.currentTarget.valueAsNumber)}
     onPointerMove={event=>{
       if(event.pointerType!=='mouse'||event.buttons)return
       const box=event.currentTarget.getBoundingClientRect()
       const value=Math.round(100*(event.clientX-box.left)/box.width)
       event.currentTarget.value=String(value)
       blend(value)
     }}
     onPointerLeave={event=>{
       if(event.pointerType==='mouse'&&!event.buttons){
         event.currentTarget.value='50'
         reset()
       }
     }}
     onBlur={event=>{event.currentTarget.value='50';reset()}}/>
 </div>
}
