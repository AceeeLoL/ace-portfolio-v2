import {basePath} from './basePath'
import {useEffect,useRef,useState} from 'react'
import MotionControl from './MotionControl'
import {records} from './content'
import './navigation.css'

const chapters=[
 ['top','Opening'],['about','About'],['work','Selected Work'],
 ['toolkit','Toolkit'],['records','Records'],['contact','Contact']
].filter(([id])=>id!=='records'||records.some(group=>group.entries.length))
const number=(i:number)=>String(i+1).padStart(2,'0')

function Star(){
 return <svg aria-hidden="true" viewBox="0 0 48 48">{Array.from({length:12},(_,n)=><path key={n} fill="currentColor" transform={'rotate('+30*n+' 24 24)'} d="M22 24L23 1H25L26 24Z"/>)}</svg>
}

function Orrery({index}:{index:number}){
 return <svg className="orrery" viewBox="-210 -210 420 420" fill="none" stroke="currentColor" aria-hidden="true">
   <defs><pattern id="dial-ink" width="3" height="3" patternUnits="userSpaceOnUse">
     <path d="M0 0h3" stroke="var(--bg)" strokeWidth="1.4"/>
   </pattern></defs>
   <circle r="190" strokeDasharray="1 5" strokeWidth="5"/>
   <circle r="180" opacity=".45"/>
   <circle r="140" opacity=".65"/>
   <circle r="95" strokeDasharray="2 5"/>
   <path d="M-204 0H204M0-204V204" opacity=".35"/>
   <circle r="70" fill="var(--sun)" stroke="none"/>
   <circle r="70" fill="url(#dial-ink)" stroke="none"/>
   <ellipse rx="200" ry="32" transform="rotate(-26)" opacity=".7"/>
   {chapters.map(([id],i)=><circle key={id} cy="-140" r="4" fill="var(--bg)" transform={'rotate('+i*360/chapters.length+')'}/>)}
   <g className="needle" style={{transform:'rotate('+index*360/chapters.length+'deg)'}}>
     <path d="M0 -81V-179" stroke="var(--sun)"/>
     <circle cy="-140" r="11" fill="var(--sun)" stroke="var(--bg)" strokeWidth="3"/>
   </g>
 </svg>
}

export default function Navigation({finish,contact,theme}:{finish:()=>void,contact:()=>void,theme:()=>void}){
 const header=useRef<HTMLElement>(null)
 const menu=useRef<HTMLDialogElement>(null)
 const [active,setActive]=useState(0)
 const [preview,setPreview]=useState<number|null>(null)
 const [open,setOpen]=useState(false)
 const current=chapters[active][0]
 useEffect(()=>{
   const sections=chapters.map(([id])=>document.getElementById(id)!)
   let offsets:number[]=[]
   function measure(){
     offsets=sections.map(section=>section.getBoundingClientRect().top+scrollY)
     queue()
   }
   let previous=scrollY,frame=0
   function update(){
     frame=0
     const y=Math.max(0,scrollY)
     let index=0
     for(let i=1;i<sections.length;i++){
       if(offsets[i]>y+innerHeight*.37)break
       index=i
     }
     setActive(index)
     if(Math.abs(y-previous)<5&&y>60&&previous!==y)return
     if(y!==previous||y<=60)header.current!.classList.toggle('away',y>previous&&y>60)
     header.current!.classList.toggle('raised',y>60)
     previous=y
   }
   function queue(){if(!frame)frame=requestAnimationFrame(update)}
   const sizes=new ResizeObserver(measure)
   sections.forEach(section=>sizes.observe(section))
   measure()
   window.addEventListener('scroll',queue,{passive:true})
   window.addEventListener('resize',queue)
   return ()=>{
     cancelAnimationFrame(frame)
     sizes.disconnect()
     document.documentElement.removeAttribute('data-menu-open')
     window.removeEventListener('scroll',queue)
     window.removeEventListener('resize',queue)
   }
 },[])
 function show(){
   finish()
   setPreview(null)
   setOpen(true)
   menu.current!.showModal()
   document.documentElement.setAttribute('data-menu-open','')
 }
 function jump(id:string){
   menu.current!.close()
   document.getElementById(id)?.focus({preventScroll:true})
 }
 return <>
   <header ref={header}>
     <button className="brand" onClick={show} aria-haspopup="dialog" aria-expanded={open} aria-controls="chapters" aria-label="Open chapter menu">
       <Star/><span>Menu</span><span className="chapter-label" key={current}>{number(active)} / {chapters[active][1]}</span>
     </button>
     <nav aria-label="Shortcuts">
       <a href="#about" aria-current={current==='about'?'location':undefined} onClick={finish}>About</a>
       <a href="#work" aria-current={current==='work'?'location':undefined} onClick={finish}>Work</a>
       <button onClick={contact}>Contact</button>
     </nav>
     <MotionControl/>
     <button className="theme" onClick={theme} aria-label="Toggle light and dark theme" title="Switch theme">◐</button>
   </header>
   <div className="chapter-rail" aria-hidden="true">
     {chapters.map(([id])=><i key={id} className={id===current?'here':''}/>)}
   </div>
   <dialog id="chapters" ref={menu} aria-labelledby="chapters-title" onClose={()=>{setOpen(false);document.documentElement.removeAttribute('data-menu-open')}}>
     <div className="chapter-sheet">
       <div className="sheet-bar">
         <h2 id="chapters-title">Chapter index</h2>
         <button onClick={()=>menu.current!.close()}>Close ×</button>
       </div>
       <div className="sheet-body">
         <Orrery index={preview??active}/>
         <nav aria-label="Chapters" onPointerLeave={()=>setPreview(null)} onBlur={()=>setPreview(null)}>
           {chapters.map(([id,title],i)=><a href={'#'+id} key={id} aria-current={id===current?'location':undefined}
             onPointerEnter={()=>setPreview(i)} onFocus={()=>setPreview(i)}
             onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey)jump(id)}}>
             <span>{number(i)}</span>{id==='records'?'Education & experience':title}<span aria-hidden="true">{id===current?'●':'↘'}</span>
           </a>)}
         </nav>
       </div>
       <div className="sheet-bar"><span>Naga City, PH</span><a href={basePath+"/resume/"}>Résumé ↗</a></div>
     </div>
   </dialog>
 </>
}
