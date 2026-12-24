import {basePath} from './basePath'
import './style.css'
export const metadata={title:'acelosa.dev'}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body>
 <script dangerouslySetInnerHTML={{__html:`
 try{
 const d=document.documentElement
 if('IntersectionObserver' in window && !location.hash){
   d.setAttribute('data-defer-art','')
   const fallback=window.setTimeout(()=>d.removeAttribute('data-defer-art'),10000)
   window.addEventListener('art-observed',()=>clearTimeout(fallback),{once:true})
 }
 if(localStorage.ambient==='off')d.setAttribute('data-paused','')
 if(localStorage.theme==='light')d.dataset.theme='light'
 const preview=${process.env.NODE_ENV==='development'?"new URLSearchParams(location.search).get('intro')==='1'":'false'}
 if(location.pathname===${JSON.stringify(basePath+'/')}&&!location.hash&&(preview||!localStorage.printed)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 d.classList.add('printing')
 window.printEnd=setTimeout(()=>d.classList.remove('printing'),2200)
 if(!preview)localStorage.printed='yes'
 }
 }catch{}
 `}}/>{children}</body></html>
}


