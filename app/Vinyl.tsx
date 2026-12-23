import './vinyl.css'

// A deterministic decorative signal, independent of audio or listening data.
const bars = Array.from({length:151}, (_,i)=>{
 const envelope = Math.sin(Math.PI*i/150) ** .55
 const beat = Math.abs(Math.sin(i*.19)+.6*Math.cos(i*.33)+.37*Math.sin(i*2.7))
 const amplitude = Math.round(2+19*envelope*beat)
 return 'M'+(20+i*4)+' '+(468-amplitude)+'v'+amplitude*2
})

const grooves=Array.from({length:69},(_,i)=>{
 const radius=73+i*1.74
 const gap=i%16===0
 const destination=[143,148,191,197][Math.floor(i*4/69)]
 return <g key={i} style={{transform:`scale(calc(1 + var(--converge,0) * ${destination/radius-1}))`}} fill="none" stroke="currentColor">
   <circle r={radius} opacity={gap?.9:.28} strokeWidth={gap?1.2:.65}/>
   <circle r={radius} pathLength="360" strokeDasharray="19 13 5 126 25 8 7 157"
     strokeDashoffset={Math.round(Math.sin(i*17)*7+i*.15)} strokeWidth=".95" opacity=".85"/>
 </g>
})

export default function Vinyl(){
 return <svg className="vinyl" viewBox="0 0 640 530" role="img"
   aria-label="An engraved vinyl record with a vermilion label above an illustrative waveform">
  <defs>
   <path id="label-arc" d="M-49 0a49 49 0 1 1 98 0a49 49 0 1 1 -98 0"/>
   <g id="wave" strokeWidth="2.2">
    {Array.from({length:10},(_,i)=><path key={i} className="frequency" style={{animationDelay:(-i*.37)+"s"}} d={bars.slice(i*16,i*16+16).join(" ")}/>)}
   </g>
   <clipPath id="played"><rect className="played-area" x="20" y="423" width="600" height="90"/></clipPath>
  </defs>
  <g className="sleeve"><g fill="none" stroke="currentColor">
   <path d="M14 215h612M320 3v424" strokeDasharray="3 6" opacity=".5"/>
   <circle cx="320" cy="215" r="211" strokeDasharray="1 5" opacity=".6"/>
   <ellipse cx="320" cy="215" rx="316" ry="91" transform="rotate(-19 320 215)" opacity=".45"/>
   <path d="M29 87h62l51 51M611 330h-60l-55 -55" opacity=".65"/>
  </g>
  <g fontFamily="monospace" fontSize="14" fill="currentColor">
   <text x="29" y="77">SIDE A</text>
   <text x="611" y="352" textAnchor="end">33 ⅓ RPM</text>
  </g>
  </g><g transform="translate(320 215)"><g className="carry">
   <g className="platter"><g className="revolve">
    <circle r="197" fill="var(--bg)" stroke="currentColor" strokeWidth="2"/>
    <g className="grooves">{grooves}</g>
    <circle r="67" fill="var(--sun)"/>
    <g className="record-type" fill="var(--bg)" textAnchor="middle">
     <text fontFamily="monospace" fontSize="12" letterSpacing="2">
      <textPath href="#label-arc" startOffset="25%">SPOTI-SCRAPE</textPath>
     </text>
     <path d="M-35 0h70M0-35v70M-25-25l50 50M25-25l-50 50" stroke="var(--bg)" strokeWidth="2"/>
     <circle r="11"/><circle r="5" fill="var(--ink)"/>
     <text y="54" fontSize="12" fontFamily="monospace">Nº 03</text></g>
    </g>
   </g>
  </g>
  </g><g className="sleeve"><use href="#wave" stroke="currentColor" opacity=".48"/>
  <use href="#wave" stroke="var(--sun)" clipPath="url(#played)"/>
  <path className="needle" stroke="currentColor" fill="currentColor" d="M620 422v92m-5-92h10l-5 8Z"/></g>
 </svg>
}



