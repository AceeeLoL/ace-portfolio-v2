import {useRef} from 'react'

function Analysis(){
 return <div className="analysis" aria-hidden="true">
   <div className="analysis-key">
     <span>Boundary</span><span>Light · ΔL</span><span>Color · ΔE</span>
   </div>
   <div className="analysis-window">
     <div className="readings">
       {/* Match the planet and ring geometry in art/composite.py. */}
       <svg viewBox="0 0 1440 960" fill="none" stroke="currentColor" strokeWidth="4">
         <g transform="translate(760 360) rotate(-16.26)">
           <circle r="287"/>
           <path d="M-625 0a625 142 0 0 1 365 -129M260 -129A625 142 0 1 1 -625 0"/>
           <path d="M-348 0a348 79 0 0 0 696 0"/>
         </g>
       </svg>
       <div className="light-study">
         <div className="negative lake"/><div className="negative planet"/>
       </div>
       <div className="ink-study">
         {['--ink','--sun'].map(ink=><div key={ink}>
           {[20,40,60,80,100].map(tone=><b key={tone} style={{backgroundColor:`color-mix(in srgb,var(${ink}) ${tone}%,var(--bg))`}}/>)}
         </div>)}
       </div>
     </div>
     <div className="reader"/>
   </div>
 </div>
}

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
   <div className="alignment"><i/><i/><i/><i/><Analysis/></div>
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
