'use client';
import {facebookLine} from '@/lib/phone-lines';
import Image from 'next/image';
import {SmsConsent} from './sms-consent';
import {useEffect,useRef,useState} from 'react';
import './gutter-estimate-steps.css';
const concreteProjects = [
  ['Driveway','/concrete-landing/concrete-driveway-hero.webp'],
  ['Patio','/concrete-landing/stamped-concrete-patio.webp'],
  ['Sidewalk','/concrete-choices/sidewalk.webp'],
  ['Walkway','/concrete-choices/walkway.webp'],
  ['Shop slab','/concrete-projects/shop-slab-finishing.webp'],
  ['Foundation','/concrete-choices/foundation.webp'],
  ['Stamped / decorative concrete','/concrete-choices/stamped.webp'],
  ['Commercial Concrete / Bid Request','/concrete-projects/concrete-pump-pour.webp'],
  ['Other / Not sure','/concrete-choices/other.webp'],
] as const;
const needsProjectContact=(project:string|undefined)=>project==='Commercial Concrete / Bid Request'||project==='Other / Not sure';
const keys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','msclkid'];
 const titles=['Is your property in Dallas-Fort Worth or a nearby community?','Are you the homeowner?','What can we help you with?','When would you like it done?','Where should we send your free estimate?'];
function ProjectPhoto(){
 const [filename,setFilename]=useState('');
 const [problem,setProblem]=useState('');
 const picker=useRef<HTMLInputElement>(null);
 return <div className="concrete-attachment">
   <label htmlFor="concrete-photo">Project photo or shop plans <span>(optional)</span></label>
   <p id="photo-info">Add one photo of the site or a screenshot of your plans. JPG, PNG or WebP up to 8 MB.</p>
   <input id="concrete-photo" ref={picker} type="file" name="photo" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
    aria-describedby="photo-info" onChange={e=>{
      const input=e.currentTarget,file=input.files?.[0];
      const warning=!file?'':!['image/jpeg','image/png','image/webp'].includes(file.type)
       ?'Choose a JPG, PNG or WebP image. For a PDF, upload a screenshot instead.'
       :file.size>8*1024*1024||!file.size?'Choose a nonempty image up to 8 MB.':'';
      if(warning)input.value='';
      setFilename(warning?'':file?.name||'');
      setProblem(warning);
    }}/>
   {problem&&<p role="alert">{problem}</p>}
   {filename&&<button type="button" onClick={()=>{
     if(picker.current)picker.current.value='';
     setFilename('');picker.current?.focus();
   }}>Remove image</button>}
 </div>
}
export function GutterEstimateSteps({campaign,projectKind='gutters'}:{campaign:string;projectKind?:'gutters'|'concrete'|'fencing'}){
 const ref=useRef<HTMLFormElement>(null);
 const [step,setStep]=useState(0);
 const [values,setValues]=useState<Record<string,string>>({});
 const [sending,setSending]=useState(false);
 const [error,setError]=useState(false);
 const [startedAt]=useState(()=>Date.now());
 const [returnTo,setReturnTo]=useState('/'+campaign);
 const [attribution,setAttribution]=useState<Record<string,string>>({});
 useEffect(()=>{const url=new URL(window.location.href);setError(url.searchParams.get('estimate_status')==='error');url.searchParams.delete('estimate_status');setReturnTo(url.pathname+url.search);setAttribution(Object.fromEntries(keys.map(key=>[key,url.searchParams.get(key)||''])));},[]);
 const concrete=projectKind==='concrete';
 const projectContact=concrete&&needsProjectContact(values.project_type);
 function update(name:string,value:string){setValues(old=>{
   if(concrete&&name==='project_type'&&needsProjectContact(old.project_type)!==needsProjectContact(value)){
     return {...old,homeowner:'',project_contact:'',[name]:value};
   }
   return {...old,[name]:value};
 });}
 function go(next:number){setStep(next);requestAnimationFrame(()=>ref.current?.querySelector<HTMLElement>('.rae-wizard-title')?.focus());}
 function advance(){
   if(sending)return;
   const fields=Array.from(ref.current?.querySelectorAll<HTMLInputElement>('fieldset:not([hidden]) input')||[]);
   const invalid=fields.find(field=>!field.checkValidity());
   if(invalid){invalid.reportValidity();return;}
   go(step+1);
 }
 function field(label:string,name:string,type='text',autoComplete?:string){return <label className="rae-wizard-field">{label}<input name={name} type={type} autoComplete={autoComplete} placeholder={name==='phone'?'(817) 555-0123':name==='email'?'you@example.com':label} required value={values[name]||''} onChange={e=>update(name,e.target.value)} minLength={name==='phone'?7:name==='address'?3:1} maxLength={type==='email'?254:160}/></label>;}
 function choices(name:string,options:string[]){return <div className="rae-wizard-choices">{options.map(option=><label key={option} className={'rae-wizard-choice '+(values[name]===option?'rae-wizard-selected':'')}><input type="radio" name={name} value={option} checked={values[name]===option} onChange={()=>update(name,option)} required/><span>{option}</span></label>)}</div>;}
 return <form ref={ref} className="rae-wizard" name={campaign.replaceAll('-','_')} method="post" action="/api/estimate" encType="multipart/form-data" onKeyDownCapture={event=>{
   if(step<4&&event.key==='Enter'&&event.target instanceof HTMLInputElement){event.preventDefault();advance();}
 }} onSubmit={event=>{
   if(sending){event.preventDefault();return;}
   const fields=Array.from(ref.current?.querySelectorAll<HTMLInputElement>('fieldset:not([hidden]) input')||[]);
   const invalid=fields.find(field=>!field.checkValidity());
   if(invalid){event.preventDefault();invalid.reportValidity();return;}
   if(step<4){event.preventDefault();return;}
   setSending(true);
 }}>
 <p className="rae-wizard-intro">Your free estimate starts here.</p>
 <div className="rae-wizard-progress" role="progressbar" aria-label="Estimate progress" aria-valuemin={0} aria-valuemax={5} aria-valuenow={step+1}><span style={{width:((step+1)*20)+'%'}}/></div>
 <p className="rae-wizard-step" aria-live="polite">Step {step+1} of 5</p>
 <h3 className="rae-wizard-title" tabIndex={-1}>{projectKind==='concrete' ? ['What project are you working on?', projectContact?'Are you the main point of contact for this project?':'Are you the homeowner?', 'Is your project located in DFW?', 'When would you like to get started?', 'How can we reach you?'][step] : titles[step]}</h3>

 <p className="rae-wizard-hint">{projectKind==='concrete' ? ['Pick the closest match. If you’re unsure, we’ll help you decide.', projectContact?'Let us know who’s coordinating the project.':'Let us know if you own the property.', 'We serve DFW and nearby communities.', 'An approximate timeline is fine.', 'Add your contact details and the location of the project.'][step] : 'Choose an answer below. Your contact details come at the end.'}</p>
 {[...(concrete?['project','role','area']:['area','role','project'])].map(section=>section==='area' ? (
 <fieldset key="area" hidden={step!==(concrete?2:0)}><legend className="rae-wizard-sr">Service area</legend>{choices('service_area',['Yes','Not sure / Nearby','No'])}</fieldset>
 ) : section==='role' ? (
 <fieldset key="role" hidden={step!==1}><legend className="rae-wizard-sr">{projectContact?'Project contact':'Homeowner'}</legend>{projectContact?choices('project_contact',['Yes','No / Helping coordinate']):choices('homeowner',['Yes','No / Helping the owner'])}</fieldset>
 ) : (
 <fieldset key="project" hidden={step!==(concrete?0:2)}><legend className="rae-wizard-sr">{projectKind==='gutters'?'Gutter':projectKind==='concrete'?'Concrete':'Fence'} project</legend>{projectKind==='concrete' ? (
   <div className="concrete-photos">
     {concreteProjects.map(([label,src])=>(
       <label key={label}>
         <Image src={src} alt="" fill sizes="(max-width:600px) 42vw, 245px"/>
         <input type="radio" name="project_type" value={label} required
           checked={values.project_type===label} onChange={()=>update('project_type',label)}/>
         <span>{label}</span>
       </label>
     ))}
   </div>
 ) : choices('project_type',projectKind==='fencing'?['Wood Fencing','Wrought Iron Fencing','Chain Link','Pipe Fencing','Gates','Other']:['New seamless gutters','Gutter replacement','Gutter guards','Gutter repair','Gutter cleaning','Not sure / Need advice'])}</fieldset>
 ))}
 <fieldset hidden={step!==3}><legend className="rae-wizard-sr">Timeline</legend>{choices('project_timeline',['As soon as possible','Within a month','1 to 3 months','Just planning / Getting prices'])}</fieldset>
 <fieldset hidden={step!==4}><legend className="rae-wizard-sr">Your contact information</legend><div className="rae-wizard-names">{field('First name','first_name','text','given-name')}{field('Last name','last_name','text','family-name')}</div>{field('Phone number','phone','tel','tel')}{field('Email address','email','email','email')}{field('Property address or ZIP','address','text','street-address')}{projectKind==='concrete'&&<ProjectPhoto/>}</fieldset>
 {step===4&&<SmsConsent/>}
 <div className="rae-wizard-actions">{step>0&&<button type="button" className="rae-wizard-back" disabled={sending} onClick={()=>go(step-1)}>Back</button>}<button className="rae-wizard-next" type={step<4?'button':'submit'} onClick={step<4?advance:undefined} disabled={sending}>{sending?'Sending…':step<4?'Next →':'Get My Free Estimate'}</button></div>
 <input type="hidden" name="name" value={((values.first_name||'')+' '+(values.last_name||'')).trim()}/>
 <input type="hidden" name="service" value={values.project_type||''}/>
 <input type="hidden" name="message" value={'Campaign: '+campaign+'. Project: '+(values.project_type||'')+'. Service area: '+(values.service_area||'')+'. '+(projectContact?'Main project contact: '+(values.project_contact||''):'Homeowner: '+(values.homeowner||''))+'. Timeline: '+(values.project_timeline||'')+'.'}/>
 <input type="hidden" name="contact" value="Phone"/><input type="hidden" name="startedAt" value={startedAt}/><input type="hidden" name="return_to" value={returnTo}/><input type="hidden" name="landing_page" value={campaign}/>
 {keys.map(key=><input type="hidden" key={key} name={key} value={attribution[key]||''}/>)}
 <div className="rae-wizard-sr" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
 {error&&<p role="alert">We couldn’t send your request. Please try again or call {facebookLine.phone}.</p>}
 <p className="rae-wizard-note">Submitting requests an estimate; SMS consent is optional and collected separately above.{campaign==='seamless-gutters-10-off'?' The 10% offer applies to eligible seamless gutter installation and replacement; offer terms apply.':''}</p>
 </form>;
}
