import {Processor} from './Plates'
import Identification from './Identification'
import {about} from './content'
import './about.css'

export default function About({eclipse,toggle}:{eclipse:boolean,toggle:()=>void}){
 return <section id="about" tabIndex={-1} aria-labelledby="about-heading">
  <div className="biography">
   <div className="bio-copy">
    <div className="kicker">02　/　About</div>
    <h2 id="about-heading">Hey, I’m Ace<span>.</span></h2>
    <p>{about.intro}</p><p>{about.story}</p><p>{about.personal}</p>
   </div>
   <figure className="signature">
    <div className="solar-slot" data-field="">
     <div className="about-sun">
      <button className="solar-toggle" aria-label="Toggle solar eclipse" aria-pressed={eclipse} onClick={toggle}><span/></button>
      <i aria-hidden="true" className="satellite"/>
      <Identification subject="solar" file="sun.png" caption={eclipse?'Solar eclipse':'Solar disc'}/>
     </div>
    </div>
    <figcaption>Fig. 02　/　Solar disc</figcaption>
   </figure>
  </div>
 </section>
}

export function Toolkit(){
 return <section id="toolkit" className="skills" tabIndex={-1}>
   <div className="tool-plate" data-field=""><h2>Technical toolkit</h2><Processor/></div>
   <dl>{about.skills.map(([field,tools])=><div key={field}><dt>{field}</dt><dd>{tools}</dd></div>)}</dl>
 </section>
}


