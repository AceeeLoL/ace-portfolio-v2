const series=(count:number,fn:(i:number)=>React.ReactNode)=>Array.from({length:count},(_,i)=>fn(i))

export function Processor(){
 return <svg className="processor" data-subject="Processor" viewBox="-190 -145 380 290" fill="none" stroke="currentColor" aria-hidden="true">
   <defs>
     <pattern id="chip-shade" width="4" height="4" patternUnits="userSpaceOnUse">
       <path d="M0 0V4" strokeWidth="2"/>
     </pattern>
     <g id="chip-slab">
       <path d="M-122 0L0 58 122 0V12L0 70 -122 12Z" fill="var(--bg)"/>
       <path d="M-122 0L0 58 122 0V12L0 70 -122 12Z" fill="url(#chip-shade)"/>
       <path d="M-122 0L0 -58 122 0 0 58Z" fill="var(--bg)" strokeWidth="1.7"/>
       <path d="M-108 0L0 -51 108 0 0 51Z" strokeDasharray="2 3"/>
     </g>
   </defs>
   <path d="M-185 0H185M0 -142V142M-122 -85V94M122 -85V94" strokeDasharray="2 5" opacity=".48"/>
   <g className="chip-base" transform="translate(0 53)">
     <use href="#chip-slab"/>
     {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>{series(15,i=><g key={i} transform={'translate('+(i*7+8)+' '+(66-i*3.33)+')'}>
       <path d="M0 0v8l10 5"/>
     </g>)}</g>)}
   </g>
   <g className="chip-traces" stroke="var(--sun)" strokeWidth="1.5">
     {series(2,i=><g key={i} transform={i?'scale(-1 1)':''}>
       {series(5,j=><path className="bus" key={j} pathLength="1" d={`M${20+14*j} ${46-7*j}v-46l56 -28h${98-j*14}`}/>)}
       <circle cx="174" cy="-42" r="4" fill="var(--sun)"/>
     </g>)}
   </g>
   <g className="chip-lid">
     <use href="#chip-slab"/>
     <g transform="matrix(.88 .42 -.88 .42 0 0)">
       {series(4,i=><g key={i} transform={'rotate('+i*90+')'}>
         {series(11,j=><path key={j} d={`M${j*7-35} -56v13`} strokeWidth="3"/>)}
       </g>)}
       <rect x="-40" y="-40" width="80" height="80" fill="var(--sun)" stroke="none"/>
       {series(4,i=><path key={i} transform={'rotate('+i*90+')'} d="M-36 -36h70v14H-14v34h-22Z" stroke="var(--bg)" strokeWidth="2"/>)}
       <circle r="10" fill="var(--bg)" stroke="none"/>
     </g>
   </g>
   <path d="M-182 -106h12m-6 -6v12M170 104h12m-6 -6v12"/>
 </svg>
}

export function Observatory(){
 return <svg className="observatory" data-subject="Observatory" viewBox="0 0 600 570" stroke="currentColor" fill="none" aria-hidden="true">
   <defs>
     <pattern id="mesh" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
       <path d="M0 0V5" strokeWidth="2"/>
     </pattern>
     <g id="antenna">
       <path d="M-82 166L-22 0H22L82 166ZM-40 166L22 0M40 166L-22 0M-64 118H64M-43 58H43" strokeWidth="4"/>
       <path d="M-79 164L44 59H-44L79 164M-62 118L24 9M62 118L-24 9" strokeWidth="2"/>
       <path d="M-100 166H100v10H-100Z" fill="currentColor"/>
       <circle r="31" fill="var(--bg)" strokeWidth="5"/>
       <circle r="21" strokeDasharray="2 4" strokeWidth="6"/>
       <g transform="rotate(-36) translate(0 -122)">
         <path d="M-186 0Q0 238 186 0Q0 140 -186 0" fill="url(#mesh)" strokeWidth="3"/>
         {series(19,i=>{
           const x=(i-9)*19
           const k=1-x*x/(186*186)
           return <path key={i} d={`M${x} ${69*k}L${x*.94} ${120*k}L${x+13} ${69*k}`} strokeWidth="1.6"/>
         })}
         <ellipse rx="186" ry="69" fill="var(--bg)" strokeWidth="4"/>
         {series(14,i=><ellipse key={i} rx={12+i*12} ry={4.5+i*4.45} opacity=".65"/>)}
         {series(25,i=><path key={i} d={`M-186 0Q0 ${(i-12)*11} 186 0`} opacity=".55"/>)}
         <path d="M-138 45L0 -128 138 45M0 -128V65M-113 -54L0 -128 113 -54" strokeWidth="4" stroke="var(--bg)"/>
         <path d="M-138 45L0 -128 138 45M0 -128V65M-113 -54L0 -128 113 -54" strokeWidth="2"/>
         <path d="M-10 -142H10V-116H-10Z" fill="var(--sun)" stroke="var(--bg)"/>
         <circle cy="-144" r="5" fill="var(--sun)" stroke="none"/>
       </g>
     </g>
   </defs>
   <g opacity=".45">
     <circle cx="310" cy="259" r="222" strokeDasharray="1 5" strokeWidth="5"/>
     <circle cx="310" cy="259" r="214"/>
     <path d="M310 8V530M40 259H576" strokeDasharray="2 6"/>
   </g>
   <g transform="translate(360 347)">
     <use href="#antenna"/>
     <g transform="rotate(-36) translate(0 -266)" stroke="var(--sun)" strokeWidth="2">
       {series(4,i=><path key={i} className="radio-wave" style={{animationDelay:i*.35+'s'}} d={`M${-14-i*10} ${-18-i*14}q${14+i*10} ${-11-i*7} ${28+20*i} 0`}/>)}
     </g>
   </g>
   <use href="#antenna" transform="translate(111 453) scale(.4)"/>
   <use href="#antenna" transform="translate(532 479) scale(.25)"/>
   <path d="M66 523H579L553 533H104Z" fill="var(--bg)" strokeWidth="2"/>
   <path d="M104 533H553M160 540H473M230 546H424" strokeWidth="2" opacity=".6"/>
   <path d="M470 98h30m-15 -15v30M59 179h14m-7-7v14M104 352h20m-10-10v20" strokeWidth="2"/>
 </svg>
}
