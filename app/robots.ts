import {profile} from './content'

export const dynamic='force-static'

export default function robots(){
 return {rules:{userAgent:'*',allow:'/'},sitemap:profile.website+'/sitemap.xml'}
}
