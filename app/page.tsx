'use client'
import './descent.css'
import './polish.css'
import Finder from './Finder'
import Identification from './Identification'
import SolarTransfer from './SolarTransfer'
import {useEffect,useRef,useState} from 'react'
import Navigation from './Navigation'
import Engraving from './Engraving'
import Work from './Work'
import Records from './Records'
import PlateTransition from './PlateTransition'
import Contact,{ContactLinks} from './Contact'
import About,{Toolkit} from './About'
import {profile} from './content'
declare global { interface Window { printEnd?:number } }

function finish(){
 clearTimeout(window.printEnd)
 document.documentElement.classList.remove('printing')
}
export default function Home(){
 const [panel,setPanel]=useState('')
 const dialog=useRef<HTMLDialogElement>(null)
 const [eclipse,setEclipse]=useState(false)
 useEffect(()=>{
   if(!document.documentElement.classList.contains('printing'))return
   const key=(e:KeyboardEvent)=>{if(e.key==='Escape')skip()}
   const events=['wheel','touchmove','scroll']
   function cleanup(){
     events.forEach(event=>window.removeEventListener(event,skip))
     window.removeEventListener('keydown',key)
     clearTimeout(timer)
   }
   function skip(){finish();cleanup()}
   const timer=window.setTimeout(cleanup,2200)
   events.forEach(event=>window.addEventListener(event,skip,{passive:true}))
   window.addEventListener('keydown',key)
   return cleanup
 },[])
 function open(title:string){finish();setPanel(title);dialog.current?.showModal()}
 function theme(){
   finish()
   const root=document.documentElement
   const apply = () => {
     root.dataset.theme=root.dataset.theme==='light'?'dark':'light'
     try{localStorage.theme=root.dataset.theme}catch{}
   }
   if(!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches){
     apply()
     return
   }
   const sun=document.querySelector('.orbit')!.getBoundingClientRect()
   root.style.setProperty('--origin',sun.bottom<0?'95% 5%':(sun.left+sun.width/2)+'px '+(sun.top+sun.height/2)+'px')
   document.startViewTransition(apply)
 }
 return <main id="top" tabIndex={-1}>
 <Navigation finish={finish} contact={()=>open("Contact")} theme={theme}/>

 <Finder/>
 <div className="hero" data-field="">
 <div className="sky" aria-hidden="true"><i className="meteor"/></div>
 <div className="register" aria-hidden="true">+</div>
 <button className="skip" onClick={finish}>Skip intro ↗</button>
 <div className="scene">
 <button className="orbit" aria-label="Toggle solar eclipse" aria-pressed={eclipse} onClick={()=>setEclipse(!eclipse)}><span/></button>
 
 <div className="terrain"><div className="ridge-ink"/></div>
 <div className="terrain ledge"><div className="ridge-ink"/></div><Engraving/>
 <Identification subject="sun" file="sun.png" caption={eclipse?'Solar eclipse':'Solar disc'}/>
 <button className="target summit" aria-label="Mayon-inspired mountain" />
 <Identification subject="summit" file="mayon.webp" caption="Mayon · Bicol"/>
 </div>
 <section>
 <div className="status">{profile.availability}</div>
 
 <h1>{profile.name}</h1><p>{profile.role}</p>
 <div className="actions"><a href="#work" onClick={finish}>View work <b>↓</b></a><button onClick={()=>open('Contact')}>Get in touch <b>↗</b></button></div>
 </section>
 <footer><span>✛　 Naga City, PH <i> /　13.62° N　123.18° E</i></span>
 <span className="figure">Fig. 01　—　Bicol Highlands　✛</span></footer>
 </div>

 <SolarTransfer/>
 <About eclipse={eclipse} toggle={()=>setEclipse(!eclipse)}/>
 <Work/>
 <PlateTransition>
   <Toolkit/>
   <Records/>
 </PlateTransition>
 <Contact/>
 <dialog aria-labelledby="contact-dialog-title" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
 <article><button className="close" aria-label="Close" onClick={()=>dialog.current?.close()}>×</button>
 <h2 id="contact-dialog-title">{panel}</h2>
 <ContactLinks/>
 </article></dialog>
 </main>
}












