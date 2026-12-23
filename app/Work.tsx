import Exposure from './Exposure'
import WorkIndex from './WorkIndex'
import Vinyl from './Vinyl'

import './work.css'

const sequence=(n:number)=>Array.from({length:n},(_,i)=>i)

function Terminal({right=false}){
 return <g transform={right?'translate(640) scale(-1 1)':undefined}>
  <g transform="matrix(1 .44 0 1 62 199)" stroke="currentColor" strokeWidth="1.3" fill="var(--bg)">
   <g className="cabinet">
   <path d="M0 0l64 -57h106v103l-64 58H0Z"/>
   <path fill="url(#etch)" d="M106 0l64 -57v103l-64 58Z"/>
   <path fill="var(--ink)" d="M0 0l64 -57h106L106 0Z"/>
   {sequence(7).map(i=><path key={i} d={`M${120+i*5} ${1-i*4.5}v28`} strokeWidth="2.5"/>)}
   </g>
   <g className="bezel">
   <rect width="106" height="104" rx="4" fill="var(--ink)"/>
   <rect x="7" y="7" width="92" height="74" rx="7"/>
   <rect x="11" y="11" width="84" height="66" rx="10" fill="url(#etch)" opacity=".45"/>
   <g className="prompt"><g transform={right?"translate(106) scale(-1 1)":undefined}>
    <path d="M21 27l8 6 -8 6" stroke="var(--sun)" strokeWidth="4" fill="none"/>
    <text className={right?"command reply":"command"} x="35" y="39" fontFamily="monospace" fontSize="17" fill="var(--sun)" stroke="none">{right?"recv":"send"}</text>
    <path className="caret" d="M20 59h11" strokeWidth="3" stroke="var(--sun)"/>
   </g></g>
   <path d="M16 91h51" stroke="var(--bg)" strokeWidth="3"/>
   <circle cx="90" cy="92" r="4" fill="var(--sun)" stroke="var(--bg)"/>
   </g>
   <g className="keyboard">
   <path d="M0 105l-37 35v6H69l37-35v-6Z"/>
   <path d="M-37 140H69l37-35H0Z" fill="var(--ink)"/>
   <g transform="matrix(1 0 -1 1 1 109)" fill="var(--bg)" stroke="none">
   {sequence(4).map(i=><rect key={i} y={i*7} width="96" height="5" stroke="var(--bg)" strokeDasharray="6 2" fill="none" strokeWidth="5"/>)}
   </g>
   </g>
  </g>
 </g>
}
function Network(){
 return <svg className="network" viewBox="0 0 640 490" role="img" aria-label="Two player terminals exchange moves through a central TCP server">
 <defs>
  <pattern id="etch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H4" stroke="currentColor" strokeWidth="1.1"/></pattern>
 </defs>
 <g className="blueprint" stroke="currentColor" fill="none">
 {sequence(19).map(i=><path key={i} opacity={i%3===0?.38:.15} d={`M${20+i*16.67} ${306-i*8}l300 144 M${620-i*16.67} ${306-i*8}l-300 144`}/>)}
 <ellipse cx="320" cy="284" rx="309" ry="142" strokeDasharray="2 6" opacity=".65"/>
 <path d="M320 33V461M8 284H632" strokeDasharray="6 6" opacity=".45"/>
 {sequence(5).map(i=><ellipse key={i} cx="320" cy="202" rx={89+i*14} ry={40+i*7} opacity={.6-i*.1}/>)}
 </g>
 <g fill="none" stroke="var(--sun)" strokeWidth="2">
 <path className="branch" pathLength="1" d="M143 310L242 358 320 320"/>
 <path className="branch" pathLength="1" d="M497 310L398 358 320 320"/>
 <path className="trunk" pathLength="1" d="M320 320V216"/>
 <g className="online">
 <path className="signal" d="M143 310L242 358 320 320V216M497 310L398 358 320 320" stroke="var(--ink)" strokeWidth="4" strokeDasharray="12 80"/>
 </g>
 </g>
 <g className="server-stack">
 {sequence(5).map(i=><g key={i} transform={`translate(320 ${202-i*23})`} stroke="var(--sun)" strokeWidth="1.5">
 <g className="rack" style={{animationRange:"entry "+(10+i*6)+"% entry "+(36+i*6)+"%"}}>
 <path fill="var(--bg)" d="M-67 0L0 -32 67 0V17L0 49 -67 17Z"/>
 <path fill="var(--sun)" d="M-67 0L0 -32 67 0 0 32Z"/>
 <path d="M0 32V49M-59 12l35 17M43 20l5 -2m4 -2 6 -3" strokeWidth="3"/>
 </g></g>)}
 </g>
 <Terminal/><Terminal right/>
 <g className="online" fontSize="14" fontFamily="monospace" fill="currentColor" textAnchor="middle" letterSpacing="1">
 <text x="320" y="36">TCP SERVER</text>
 <text x="110" y="416">CLIENT / A</text><text x="530" y="416">CLIENT / B</text>
 </g>
 <g className="online" stroke="var(--sun)" strokeWidth="1.5"><path d="M320 45v21M110 389v12M530 389v12M310 450h20M320 440v20"/></g>
 </svg>
}

export default function Work(){
 return <WorkIndex>
   <div className="plate">
     <Network/>
     {['Client A','TCP server','Client B'].map((label,i)=>
       <button key={label} data-subject={label} className={'probe node-'+i} aria-label={label} type="button">
         <span>{['Player 01','Move sync','Player 02'][i]}</span>
       </button>
     )}
   </div>
   <Exposure/>
   <Vinyl/>
 </WorkIndex>
}
