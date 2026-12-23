import {basePath} from './basePath'
import {records} from './content'
import './records.css'

function Transit(){
 return <svg className="transit" data-subject="Orbital chart" viewBox="0 -42 300 220" aria-hidden="true" fill="none" stroke="currentColor">
   <defs>
     <pattern id="record-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
       <path d="M0 0V3" strokeWidth="1.6"/>
     </pattern>
   </defs>
   <circle cx="150" cy="68" r="94" strokeDasharray="1 4" strokeWidth="4"/>
   <circle cx="150" cy="68" r="88" opacity=".55"/>
   <path d="M0 68H300M150 -36V172M44 51L70 1 120 -18M180 153L226 120 266 135" strokeDasharray="1 4"/>
   {[[44,51],[70,1],[120,-18],[180,153],[226,120],[266,135]].map(([x,y])=>
     <circle key={x} cx={x} cy={y} r="2.5" fill="currentColor"/>)}
   <g transform="rotate(-16 150 68)">
     <ellipse cx="150" cy="68" rx="142" ry="34" strokeOpacity=".45"/>
     <ellipse cx="150" cy="68" rx="141" ry="32" strokeDasharray="1 4"/>
     <circle cx="150" cy="68" r="66" fill="var(--bg)"/>
     <circle cx="150" cy="68" r="63" fill="url(#record-hatch)" stroke="none"/>
     <path d="M150 5a63 63 0 0 1 0 126a32 63 0 0 0 0-126" fill="currentColor"/>
     {Array.from({length:9},(_,i)=><ellipse key={i} cx="150" cy="68" rx={6+i*7} ry="62" stroke="var(--bg)" opacity=".6"/>)}
     <path d="M8 68a142 34 0 0 0 284 0" stroke="var(--bg)" strokeWidth="7"/>
     <path className="transit-arc" pathLength="1" d="M8 68a142 34 0 0 0 284 0" stroke="var(--sun)" strokeWidth="2"/>
     <circle cx="235.2" cy="95.2" r="7" fill="var(--sun)" stroke="var(--bg)" strokeWidth="2"/>
   </g>
   <path d="M24 33h12m-6-6v12M263 107h12m-6-6v12"/>
 </svg>
}

export default function Records(){
 const groups=records.filter(group=>group.entries.length)
 if(!groups.length)return null
 return <section id="records" tabIndex={-1} aria-labelledby="records-heading">
   <div data-field="">
     <h2 id="records-heading">Records</h2>
     <Transit/>
     <div className="resume-links"><a href={basePath+"/resume/"}>View résumé ↗</a><a href={basePath+"/Luigi-Ace-Losa-Resume.pdf"} download>Download PDF ↓</a></div>
   </div>
   <div>
     {groups.map(({category,entries})=><section className="record-group" key={category}>
       <h3>{category}</h3>
       <div>{entries.map(({title,year,detail})=><article key={title}>
         {year!=null&&<time dateTime={String(year)}>{year}</time>}
         <h4>{title}</h4>
         <p>{detail}</p>
       </article>)}</div>
     </section>)}
   </div>
 </section>
}
