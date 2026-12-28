import {profile} from './content'

export const dynamic='force-static'

export default function sitemap(){
 return ['/', '/resume/'].map(path=>({url:profile.website+path}))
}
