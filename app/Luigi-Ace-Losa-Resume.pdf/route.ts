import {PDFDocument,PDFName,PDFString,StandardFonts,PageSizes,rgb} from 'pdf-lib'
import {profile} from '../content'
import {contacts,sections} from '../resume/data'

export const dynamic='force-static'

export async function GET(){
 const doc=await PDFDocument.create()
 doc.setTitle(profile.name+' - Resume')
 doc.setAuthor(profile.name)
 doc.setLanguage('en')
 const regular=await doc.embedFont(StandardFonts.Helvetica)
 const bold=await doc.embedFont(StandardFonts.HelveticaBold)
 const [width,height]=PageSizes.A4
 const margin=46,available=width-2*margin
 let page=doc.addPage(PageSizes.A4),y=height-margin
 function reserve(space:number){
   if(y-space<margin){
     page=doc.addPage(PageSizes.A4)
     y=height-margin
   }
 }
 function wrap(text:string,size=11.5,font=regular){
   const lines:string[]=[]
   let line=''
   for(const word of text.split(/\s+/)){
     const next=line?line+' '+word:word
     if(font.widthOfTextAtSize(next,size)<=available){line=next;continue}
     if(line)lines.push(line)
     line=''
     for(const c of word){
       if(font.widthOfTextAtSize(line+c,size)>available){lines.push(line);line=''}
       line+=c
     }
   }
   if(line)lines.push(line)
   return lines
 }
 function print(text:string,size=11.5,font=regular,href?:string){
   reserve(size+5)
   y-=size
   page.drawText(text,{x:margin,y,font,size,color:rgb(.09,.09,.09)})
   if(href){
     const end=margin+font.widthOfTextAtSize(text,size)
     const link=doc.context.obj({
       Type:'Annot',Subtype:'Link',Rect:[margin,y-2,end,y+size],Border:[0,0,0],
       A:{Type:'Action',S:PDFName.of('URI'),URI:PDFString.of(href)}
     })
     page.node.addAnnot(doc.context.register(link))
   }
   y-=6
 }
 print(profile.name,26,bold)
 y-=10
 for(const line of wrap(profile.role+' | '+profile.availability,12))print(line,12)
 for(const line of wrap(profile.summary,11))print(line,11)
 y-=3
 for(const contact of contacts)print(contact.text,11,regular,contact.href)
 for(const section of sections){
   section.entries.forEach(({title,detail,href},index)=>{
     const titles=section.compact?[]:wrap(title,12,bold)
     const lines=wrap(section.compact?title+' - '+detail:detail)
     reserve((index===0?41:0)+18*titles.length+18*lines.length)
     if(index===0){
       y-=13
       print(section.heading.toUpperCase(),12,bold)
       page.drawLine({start:{x:margin,y},end:{x:width-margin,y},thickness:.6,color:rgb(.54,.54,.54)})
       y-=8
     }
     for(const line of titles)print(line,12,bold,href)
     for(const line of lines)print(line)
     y-=section.compact?3:7
   })
 }
 return new Response(new Uint8Array(await doc.save()),{headers:{
   'Content-Type':'application/pdf',
   'Content-Disposition':'attachment; filename="Luigi-Ace-Losa-Resume.pdf"'
 }})
}
