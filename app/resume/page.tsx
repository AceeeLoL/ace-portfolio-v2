import {basePath} from '../basePath'
import {profile} from '../content'
import {contacts,sections} from './data'
import './resume.css'
import {pageMetadata} from '../seo'
export const metadata={
 ...pageMetadata('/resume/',profile.name+' | Résumé',
   `${profile.name} is seeking a software engineering internship. Read about Python and SQL coursework, Spotify API data collection and software projects, or download the PDF.`),
 title:profile.name+' — Résumé | acelosa.dev'
}


export default function Resume(){
 return <main className="resume">
   <div className="resume-bar">
     <a href={basePath+"/#records"}>← Portfolio</a>
     <a href={basePath+"/Luigi-Ace-Losa-Resume.pdf"} download>Download PDF ↓</a>
   </div>
   <h1>{profile.name}</h1>
   <p>{profile.role} · {profile.availability}</p>
   <p>{profile.summary}</p>
   <address>{contacts.map(({href,text})=><a key={href} href={href}>{text}</a>)}</address>
   {sections.map(({heading,entries,compact})=><section key={heading}>
     <h2>{heading}</h2>
     <div>{entries.map(({title,detail,href})=>compact?
       <p key={title}><strong>{title}</strong> — {detail}</p>:
       <article key={title}>
         <h3>{href?<a href={href}>{title} ↗</a>:title}</h3>
         <p>{detail}</p>
       </article>
     )}</div>
   </section>)}
 </main>
}
