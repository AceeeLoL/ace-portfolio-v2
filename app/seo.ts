import type {Metadata} from 'next'
import {profile} from './content'

export function pageMetadata(path:string,title:string,description:string):Metadata{
 const url=profile.website+path
 const image={
   url:profile.website+'/portfolio-preview.jpg',width:1200,height:630,
   alt:profile.name+' — '+profile.focus+'. An engraved Bicol landscape under a vermilion sun.'
 }
 return {
   description,alternates:{canonical:url},
   openGraph:{type:'website',siteName:'acelosa.dev',title,url,description,images:[image]},
   twitter:{card:'summary_large_image',title,description,images:[image]}
 }
}

export const person={
 '@context':'https://schema.org','@type':'Person','@id':profile.website+'/#person',
 name:profile.name,alternateName:profile.nickname,url:profile.website+'/',
 sameAs:[profile.github,profile.linkedin]
}
