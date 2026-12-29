import {basePath} from './basePath'
import {records} from './content'
import './records.css'

function Marker({index}:{index:number}){
 return <g className={'archive-marker marker-'+index}>
   <circle className="halo" r="12" fill="var(--bg)" stroke="var(--sun)"/>
   {index===0?<circle r="5" fill="var(--bg)" strokeWidth="2"/>:
     <path d="M0 -7L7 0 0 7 -7 0Z" fill="var(--sun)" stroke="var(--bg)" strokeWidth="1.5"/>}
 </g>
}

function Transit({count}:{count:number}){
 return <svg className="transit" data-subject="Orbital chart" viewBox="0 -42 300 220" aria-hidden="true" fill="none" stroke="currentColor">
   <defs>
     <pattern id="record-hatch" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
       <path d="M0 0V3" strokeWidth="1.6"/>
     </pattern>
   </defs>
   <circle cx="150" cy="68" r="94" pathLength="360" strokeDasharray=".55 2.45" strokeWidth="4"/>
   <circle cx="150" cy="68" r="97" pathLength="360" strokeDasharray=".65 14.35" strokeWidth="10"/>
   <g className="chart-scale" fill="currentColor" stroke="none" textAnchor="middle" fontSize="9" fontFamily="monospace">
     <text x="30" y="62">180°</text>
     <text x="270" y="80">0°</text>
   </g>
   <circle cx="150" cy="68" r="88" opacity=".55"/>
   <path d="M0 68H300M150 -36V172M44 51L70 1 120 -18M180 153L226 120 266 135" strokeDasharray="1 4"/>
   {[[44,51],[70,1],[120,-18],[180,153],[226,120],[266,135]].map(([x,y])=>
     <circle key={x} cx={x} cy={y} r="2.5" fill="currentColor"/>)}
   <g className="planet-body"><g transform="rotate(-16 150 68)">
     <ellipse cx="150" cy="68" rx="142" ry="34" strokeOpacity=".45"/>
     <ellipse cx="150" cy="68" rx="141" ry="32" strokeDasharray="1 4"/>
     <path d="M15 68a135 29 0 0 1 270 0" strokeWidth=".7" opacity=".5"/>
     <g transform="translate(150 68)"><g id="orbital-bezel" strokeWidth=".8">
       <circle r="70" opacity=".55"/>
       <circle r="68" pathLength="48" strokeDasharray=".12 .88" strokeWidth="2.5"/>
       {[0,90,180,270].map(angle=><g key={angle} transform={`rotate(${angle})`}>
         <path d="M-5 -73H-2L0 -70 2 -73H5M0 -74V-82"/>
         <path d="M-2 -77H2" strokeWidth="1.5"/>
       </g>)}
     </g></g>
     <circle cx="150" cy="68" r="66" fill="var(--bg)"/>
     <circle cx="150" cy="68" r="63" fill="url(#record-hatch)" stroke="none"/>
     <path d="M150 5a63 63 0 0 1 0 126a32 63 0 0 0 0-126" fill="currentColor"/>
     {Array.from({length:9},(_,i)=><ellipse key={i} cx="150" cy="68" rx={6+i*7} ry="62" stroke="var(--bg)" opacity=".6"/>)}
     {[-42,-21,0,21,42].map(y=><ellipse key={y} cx="150" cy={68+y} rx={Math.sqrt(62**2-y**2)} ry="6" opacity=".42" strokeWidth=".7"/>)}
     <path d="M8 68a142 34 0 0 0 284 0" stroke="var(--bg)" strokeWidth="7"/>
     <path d="M15 68a135 29 0 0 0 270 0M8 68a142 37 0 0 0 284 0" strokeWidth=".8" opacity=".65"/>
     <path className="transit-arc" pathLength="1" d="M8 68a142 34 0 0 0 284 0" stroke="var(--sun)" strokeWidth="2"/>
     {count>1&&<g transform="translate(150 68)"><g className="inner-orbit"><Marker index={1}/></g></g>}
   </g></g>
   <g transform="translate(150 68)"><g className="outer-orbit"><g transform="translate(0 -88)"><Marker index={0}/></g></g></g>
   <path d="M24 33h12m-6-6v12M263 107h12m-6-6v12"/>
 </svg>
}

export default function Records(){
 const groups=records.filter(group=>group.entries.length)
 if(!groups.length)return null
 return <section id="records" tabIndex={-1} aria-labelledby="records-heading">
   <div data-field="">
     <h2 id="records-heading">Records</h2>
     <Transit count={groups.length}/>
     <div className="resume-links"><a href={basePath+"/resume/"}>View résumé ↗</a><a href={basePath+"/Luigi-Ace-Losa-Resume.pdf"} download>Download PDF ↓</a></div>
   </div>
   <div>
     {groups.map(({category,entries},i)=><section className="record-group" key={category} tabIndex={0} aria-labelledby={'archive-'+i}>
       <h3 id={'archive-'+i}><i aria-hidden="true"/>{category}</h3>
       <div>{entries.map(({title,year,detail})=><article key={title}>
         {year!=null&&<time dateTime={String(year)}>{year}</time>}
         <h4>{title}</h4>
         <p>{detail}</p>
       </article>)}</div>
     </section>)}
   </div>
 </section>
}
