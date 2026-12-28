import {about,profile,projects,records} from '../content'

export const contacts=[
 {text:profile.email,href:'mailto:'+profile.email},
 ...[profile.website,profile.github,profile.linkedin].map(href=>({
   text:href.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''),href
 }))
]
type Entry={title:string,detail:string,href?:string}
type Section={heading:string,entries:Entry[],compact?:boolean}
export const sections:Section[]=[
 {heading:'Projects',entries:[...projects].sort((a,b)=>a.resumeOrder-b.resumeOrder).map(project=>({
   title:project.name+' — '+project.stack,detail:project.description,
   href:profile.github+'/'+project.slug
 }))},
 ...records.map(group=>({
   heading:group.category,
   entries:group.entries.map(({title,year,detail})=>({
     title:year?`${title} (${year})`:title,detail
   }))
 })),
 {heading:'Technical skills',compact:true,entries:about.skills.map(([title,detail])=>({title,detail}))}
].filter(section=>section.entries.length)
