import {Processor} from './Plates'
import Identification from './Identification'
import {about,profile,projects} from './content'
import './about.css'
import {useEffect,useRef} from 'react'
import './circuits.css'

export default function About({eclipse,toggle}:{eclipse:boolean,toggle:()=>void}){
 const featured=projects.find(project=>project.resumeOrder===1)
 const parts=featured?about.story.split(featured.name):[about.story]
 return <section id="about" tabIndex={-1} aria-labelledby="about-heading">
  <div className="biography">
   <div className="bio-copy">
    <div className="kicker">02　/　About</div>
    <h2 id="about-heading">Hey, I’m {profile.nickname}<span>.</span></h2>
    <p>{about.intro}</p>
    <p>{featured&&parts.length===2?<>{parts[0]}<a href={'#'+featured.id}>{featured.name}</a>{parts[1]}</>:about.story}</p>
   </div>
   <figure className="signature">
    <div className="solar-slot" data-field="">
     <div className="about-sun">
      <button className="solar-toggle" aria-label="Toggle solar eclipse" aria-pressed={eclipse} onClick={toggle}><span/></button>
      <i aria-hidden="true" className="satellite"/>
      <Identification subject="solar" file="sun.png" caption={eclipse?'Solar eclipse':'Solar disc'}/>
     </div>
    </div>
    <figcaption>Fig. 02　/　Solar disc</figcaption>
   </figure>
  </div>
 </section>
}

export function Toolkit(){
 const root=useRef<HTMLElement>(null)
 useEffect(()=>{
   const section=root.current!
   const chip=section.querySelector<SVGSVGElement>('.processor')!
   const rows=Array.from(section.querySelectorAll<HTMLElement>('dl>div'))
   const phone=matchMedia('(max-width:760px)')
   function route(){
     const box=chip.getBoundingClientRect()
     const mobile=phone.matches
     const layouts=rows.map((row,i)=>{
       const rect=row.querySelector('.circuit')!.getBoundingClientRect()
       const label=row.querySelector('dt')!.getBoundingClientRect()
       // Use the outer contacts on the engraved chip, in SVG viewBox units.
       const x=box.left-rect.left+box.width*(mobile?16:364)/380
       const y=box.top-rect.top+box.height*(103+(mobile?1:-1)*(1-i)*14)/290
       const end=label.left-rect.left-(mobile?10:16)
       const mid=label.top-rect.top+label.height/2
       if(mobile){
         const lane=17-i*7
         const bend=box.bottom-rect.top+2+(2-i)*5
         return {d:`M${x} ${y}h${-3-i*5}l-4 4V${bend-4}l-4 4H${lane+5}l-5 5V${mid-5}l5 5H${end}`,end,mid}
       }
       const turn=x+(end-x)*[.24,.53,.3][i]
       const rise=Math.min(14,Math.abs(mid-y)/2,(end-x)*.16)
       const dy=Math.sign(mid-y)*rise
       return {d:`M${x} ${y}H${turn}l${rise} ${dy}V${mid-dy}l${rise} ${dy}H${end}`,end,mid}
     })
     rows.forEach((row,i)=>{
       const {d,end,mid}=layouts[i]
       row.querySelector('path')!.setAttribute('d',d)
       const pad=row.querySelector('circle')!
       pad.setAttribute('cx',String(end))
       pad.setAttribute('cy',String(mid))
     })
     section.setAttribute('data-wired','')
   }
   const observer=new ResizeObserver(route)
   for(const el of [section,chip,...rows])observer.observe(el)
   phone.addEventListener('change',route)
   return ()=>{observer.disconnect();phone.removeEventListener('change',route)}
 },[])
 return <section ref={root} id="toolkit" className="skills" aria-labelledby="toolkit-heading" tabIndex={-1}>
   <div className="tool-plate">
     <h2 id="toolkit-heading">Toolkit</h2>
     <div data-field=""><Processor/></div>
   </div>
   <dl>{about.toolkit.map(([field,tools],i)=><div key={field}>
     <svg className="circuit" aria-hidden="true" width="1" height="1" fill="none">
       <path id={'trace-'+i} pathLength="1"/>
       <use href={'#trace-'+i} className="trace-line"/>
       <use href={'#trace-'+i} className="trace-pulse" style={{animationDelay:(i*2.4-7.2)+'s'}}/>
       <circle r="3" strokeWidth="1.5"/>
     </svg>
     <dt tabIndex={0} aria-describedby={'tools-'+i}>{field}</dt>
     <dd id={'tools-'+i}>{tools}</dd>
   </div>)}</dl>
 </section>
}


