import {profile} from './content'

// Original pen paths. Separate lifts keep the dots and crossbar in writing order.
const words=[
 {
   line:'M12 46 C-3 14 78 -4 64 20 C54 38 25 72 12 77 C-1 82 8 67 24 66 C43 65 53 82 72 72 C81 67 84 56 82 55 C77 55 66 77 75 74 C83 72 91 58 94 54 C90 63 82 80 99 66 L114 54 C107 65 98 79 115 68 L130 56 C139 48 148 56 140 60 C138 49 118 65 122 72 C125 78 140 60 145 54 C137 71 122 110 105 105 C91 98 151 70 167 53 C160 63 150 81 182 61 M118 44 l3 -4 M170 42 l3 -4',
   ink:'M64 17Q68 27 18 75Q52 46 64 17 M94 54Q76 79 91 72Q86 72 94 54 M145 54Q120 103 103 104Q125 110 145 54'
 },
 {
   line:'M169 80 C191 56 224 15 237 12 C245 10 213 75 230 73 L250 57 C253 48 240 53 237 63 C233 79 264 60 268 54 C270 48 260 54 257 61 C250 78 285 59 294 48 M180 60 Q208 50 241 48',
   ink:'M238 12 C239 19 208 88 233 73 C219 75 247 9 238 12 M249 52 Q229 66 241 70 Q236 63 249 52'
 },
 {
   line:'M282 38 C268 18 341 -5 331 16 C323 33 290 63 277 70 C265 77 273 63 286 61 C307 57 323 83 347 61 C357 51 351 45 343 51 C331 59 334 73 348 62 C357 55 349 49 359 52 Q368 56 376 46 C370 50 370 56 372 60 Q373 69 359 66 Q365 63 382 57 C390 45 402 51 398 54 C395 48 383 55 382 63 C380 74 399 55 403 49 C396 63 390 77 435 49',
   ink:'M332 12 C333 22 287 65 278 69 C297 61 340 17 332 12 M343 51 Q325 67 341 66 Q332 65 343 51 M375 47 Q368 52 371 61 Q373 67 361 66 Q379 70 373 55Z M403 49 Q386 69 403 65 Q394 65 403 49'
 }
]

export default function Signature(){
 return <svg className="signature-name" viewBox="0 0 445 112" role="img" aria-label={profile.name} fill="currentColor">
   {words.map(({line,ink},i)=><g key={i}>
     <mask id={'pen-'+i} maskUnits="userSpaceOnUse" x="0" y="0" width="445" height="112">
       <path className={'pen pen-'+i} d={line} pathLength="1" stroke="white" strokeWidth="12" fill="none" strokeLinecap="round"/>
     </mask>
     <g mask={'url(#pen-'+i+')'}>
       <path d={line} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/>
       <path d={ink}/>
     </g>
   </g>)}
   <path className="pen pen-finish" pathLength="1" d="M221 94 Q277 91 408 73 Q367 75 278 85 Q239 89 221 94" fill="var(--sun)"/>
 </svg>
}
