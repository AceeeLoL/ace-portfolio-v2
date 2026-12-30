import {Children,useEffect,useRef,useState,type ReactNode} from 'react'
import {profile,projects} from './content'

const number=(i:number)=>String(i+1).padStart(2,'0')
const clamp=(n:number)=>Math.max(0,Math.min(1,n))
const ease=(t:number)=>t*t*(3-2*t)

// Each half of the timeline has a short hold at both ends.
function scrub(value:number){
 const first=Math.floor(value)
 return first+ease(clamp((value-first-.22)/.56))
}

function stageElements(stage:HTMLElement){
 const bridge=stage.querySelector<SVGSVGElement>('.bridge')!
 return {bridge,platter:stage.querySelector<SVGGElement>('.platter')!,
   playhead:stage.querySelectorAll<SVGElement>('.played-area,.vinyl .needle'),
   exposure:stage.querySelector<HTMLElement>('.exposure')!,layers:stage.querySelectorAll<HTMLElement>('.art-layer'),
   core:bridge.querySelector('path')!,group:bridge.querySelector('g')!,
   rings:bridge.querySelectorAll('ellipse')}
}

function morph({platter,playhead,exposure,bridge,layers,core,group,rings}:ReturnType<typeof stageElements>,value:number){
 const t=value>1?value-1:value
 const bend=Math.sin(t*Math.PI)
 const before=value<=1
 const record=ease(clamp((value-1.42)/.58))
 platter.style.transform='rotate('+(record-1)*195+'deg)'
 playhead.forEach(el=>el.style.transform='translateX('+(record-1)*600+'px)')
 exposure.style.setProperty('--align',(1-clamp(Math.abs(value-1)*2)).toString())
 layers.forEach((layer,i)=>{
   const distance=value-i
   layer.style.opacity=String(1-ease(clamp(Math.abs(distance)*1.65)))
   layer.style.transform='scale('+(1-.16*clamp(Math.abs(distance)))+')'
 })
 bridge.style.opacity=String(ease(clamp(bend*1.15)))
 if(bend<.001)return
 const x=before?67+40*t:107-40*t
 const y=before?32+75*t:x
 const a=x*.5523*(before?t:1),b=y*.5523*(before?t:1)
 core.setAttribute('d',`M${-x} 0 C${-x} ${-b} ${-a} ${-y} 0 ${-y} S${x} ${-b} ${x} 0 S${a} ${y} 0 ${y} S${-x} ${b} ${-x} 0Z`)
 const cx=before?320+12*t:332-12*t
 const cy=before?130+82*t:212+3*t
 group.setAttribute('transform',`translate(${cx} ${cy})`)
 const tilt=before?-17*t:-17*(1-t)
 rings.forEach((ring,i)=>{
   const r=before?82+12*i+40*t:122+12*i
   ring.setAttribute('rx',String(r))
   ring.setAttribute('ry',String(r*(before?.43-.17*t:.26+.74*t)))
   ring.setAttribute('transform','rotate('+tilt+')')
 })
}

export default function WorkIndex({children}:{children:ReactNode}){
 const section=useRef<HTMLElement>(null)
 const stage=useRef<HTMLElement>(null)
 const select=useRef<(index:number|null)=>void>(()=>{})
 const [current,setCurrent]=useState(0)
 useEffect(()=>{
   const work=section.current!,art=stageElements(stage.current!)
   const track=work.querySelector<HTMLElement>('.track')!
   const panel=work.querySelector<HTMLElement>('.work-panel')!
   const reduced=matchMedia('(prefers-reduced-motion: reduce)')
   let frame=0,timer=0,last=0,value=0,target=-1,manual:number|null=null,progress=0
   function tick(now:number){
     frame=0
     const dt=last?Math.min(50,now-last):16
     last=now
     value+=(target-value)*(1-Math.exp(-dt/94))
     if(reduced.matches||Math.abs(value-target)<.001)value=target
     morph(art,value)
     track.style.setProperty('--progress',String(value/(projects.length-1)))
     if(value!==target)frame=requestAnimationFrame(tick)
     else last=0
   }
   function go(to:number){
     if(to===target)return
     if(Math.round(to)!==Math.round(target))setCurrent(Math.round(to))
     target=to
     if(!frame)frame=requestAnimationFrame(tick)
   }
   let scrollFrame=0
   function queue(){if(!scrollFrame)scrollFrame=requestAnimationFrame(update)}
   function update(){
     scrollFrame=0
     const box=work.getBoundingClientRect()
     if(box.top>innerHeight||box.bottom<0){
       clearTimeout(timer)
       return
     }
     const distance=work.offsetHeight-panel.offsetHeight
     if(distance<1)return
     progress=clamp(-box.top/distance)*(projects.length-1)
     manual=null
     clearTimeout(timer)
     go(scrub(progress))
     if(progress>0&&progress<projects.length-1)
       timer=window.setTimeout(()=>{if(manual===null)go(Math.round(progress))},240)
   }
   select.current=i=>{
     if(i!==null && innerHeight>550 && work.getBoundingClientRect().top>innerHeight*.12){
       work.querySelectorAll<HTMLElement>(".work-anchor")[i].scrollIntoView()
       return
     }
     if(i===null&&manual===null)return
     manual=i
     go(i??Math.round(progress))
   }
   window.addEventListener('scroll',queue,{passive:true})
   window.addEventListener('resize',update)
   reduced.addEventListener('change',update)
   update()
   return ()=>{
     cancelAnimationFrame(frame)
     clearTimeout(timer)
     cancelAnimationFrame(scrollFrame)
     window.removeEventListener('scroll',queue)
     window.removeEventListener('resize',update)
     reduced.removeEventListener('change',update)
   }
 },[])
 return <section id="work" ref={section} aria-labelledby="work-title" tabIndex={-1}>
   <div className="anchors">{projects.map(({id},i)=><div key={id} className="work-anchor" id={id} style={{top:100*i/(projects.length-1)+'%'}}/>)}</div>
   <div className="work-panel">
     <div className="chapter">
       <h2 id="work-title">Selected <i>Work</i></h2>
       <div className="track" aria-hidden="true"><i/></div>
       <span>{number(current)} / {number(projects.length-1)}</span>
     </div>
     <div className="work-layout" onPointerLeave={e=>{
         if(e.pointerType==='mouse'&&!e.currentTarget.contains(document.activeElement))select.current(null)
       }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))select.current(null)}}>
       <div className="directory">
       {projects.map(({id,name,stack,slug,description},i)=>
         <article key={id} className="entry" data-selected={i===current}
           onPointerMove={e=>{if(e.pointerType==='mouse'&&current!==i&&section.current!.getBoundingClientRect().top<innerHeight*.12)select.current(i)}}
           onFocus={event=>{if(event.target.matches(":focus-visible"))select.current(i)}}>
           <button type="button" aria-pressed={i===current} aria-controls="art-stage" onClick={()=>select.current(i)}>
             <span className="serial">{number(i)}</span>
             <span className="project-name">{name}</span>
             <span className="tools">{stack}</span>
           </button>
           <a href={profile.github+'/'+slug} aria-label={'View '+name+' on GitHub'} title="View on GitHub"><span>↗</span>GitHub</a>
           <div className="summary" aria-hidden={i!==current}><div><p>{description}</p></div></div>
         </article>
       )}
       </div>
       <figure data-field="" className="spread" ref={stage} id="art-stage">
         <div className="stage" data-subject={projects[current].name}>
           {Children.map(children,(child,i)=><div className="art-layer" inert={current!==i} aria-hidden={current!==i}>{child}</div>)}
           <svg className="bridge" viewBox="0 0 640 530" aria-hidden="true">
            <g><path fill="var(--sun)"/>
            {Array.from({length:7},(_,i)=><ellipse key={i} fill="none" stroke="currentColor" opacity={.65-i*.065}/>)}</g>
           </svg>
         </div>
         <figcaption key={current}>Fig. {number(current+2)}　/　{projects[current].caption}</figcaption>
       </figure>
     </div>
   </div>
 </section>
}







