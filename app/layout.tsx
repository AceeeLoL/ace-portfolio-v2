import {basePath} from './basePath'
import './style.css'
import {profile} from './content'
import {pageMetadata,person} from './seo'
export const metadata={
 ...pageMetadata('/',profile.name+' | '+profile.focus,
   `I’m ${profile.name}, a computer science student in Naga City seeking a software engineering internship. I work with Spotify data, image datasets and networked games.`),
 title:'acelosa.dev',
 authors:[{name:profile.name}],
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,'\\u003c')}}/>
 <script dangerouslySetInnerHTML={{__html:`
 try{
 const d=document.documentElement
 const home=location.pathname===${JSON.stringify(basePath+'/')}
 if(home && 'IntersectionObserver' in window && !location.hash){
   d.setAttribute('data-defer-art','')
   const fallback=window.setTimeout(()=>d.removeAttribute('data-defer-art'),10000)
   window.addEventListener('art-observed',()=>clearTimeout(fallback),{once:true})
 }
 if(localStorage.ambient==='off')d.setAttribute('data-paused','')
 if(localStorage.theme==='light')d.dataset.theme='light'
 const preview=${process.env.NODE_ENV==='development'?"new URLSearchParams(location.search).get('intro')==='1'":'false'}
 if(home&&!location.hash&&(preview||!localStorage.printed)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 d.classList.add('printing')
 window.printEnd=setTimeout(()=>d.classList.remove('printing'),2200)
 if(!preview)localStorage.printed='yes'
 }
 }catch{}
 `}}/>{children}</body></html>
}


