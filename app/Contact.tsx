import {basePath} from './basePath'
import Signature from './Signature'
import {Observatory} from './Plates'
import {useEffect,useRef,useState} from 'react'
import {profile} from './content'
import './contact.css'

export function ContactLinks(){
 const [message,setMessage]=useState('')
 const timer=useRef<number>(0)
 const email=useRef<HTMLAnchorElement>(null)
 useEffect(()=>()=>clearTimeout(timer.current),[])
 async function copy(){
   clearTimeout(timer.current)
   try{
     await navigator.clipboard.writeText(profile.email)
     setMessage('Copied ✓')
   }catch{
     const range=document.createRange()
     range.selectNodeContents(email.current!)
     const selection=window.getSelection()
     selection?.removeAllRanges()
     selection?.addRange(range)
     setMessage('Copy manually')
   }
   timer.current=window.setTimeout(()=>setMessage(''),3000)
 }
 return <div className="contact-links">
   <div className="email-row">
     <a ref={email} href={'mailto:'+profile.email}>{profile.email}</a>
     <button onClick={copy} aria-live="polite">{message||'Copy email'}</button>
   </div>
   <div className="social-links">
     <a href={profile.github}>GitHub ↗</a>
     <a href={profile.linkedin}>LinkedIn ↗</a>
     <a href={basePath+"/resume/"}>Résumé ↗</a>
   </div>
 </div>
}

export default function Contact(){
 return <section data-field="" id="contact" tabIndex={-1} aria-labelledby="contact-title">
   <div className="sky" aria-hidden="true"><i className="meteor"/></div>
   <div className="coast" aria-hidden="true">
     <div className="low-moon" data-subject="Moon"/>
     <Observatory/>
     <div className="bay"><i/><i/><i/></div>
     <div className="shore"/>
   </div>
   <div className="contact-copy">
     <div className="status">{profile.contactPrompt}</div>
     <h2 id="contact-title">Get in touch<span>.</span></h2>
     <ContactLinks/>
     <Signature/>
   </div>
   <footer className="colophon">
     <span>© {profile.name}</span>
     <span className="figure">Naga City, PH</span>
     <a href="#top">Back to top ↑</a>
   </footer>
 </section>
}
