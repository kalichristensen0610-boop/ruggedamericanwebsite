'use client';
import {officeLine} from '@/lib/phone-lines';
import {useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import {Check,ChevronLeft,ChevronRight,Upload,ShieldCheck,ClipboardCheck} from 'lucide-react';
import {SmsConsent} from './sms-consent';

const groups={
  Gutters:{image:'/landing-projects/white-brick-gutters.webp',options:['Gutter installation','Gutter repair','Gutter guards','Gutter cleaning','Gutters – not sure']},
  Concrete:{image:'/concrete-projects/residential-driveway-img-2177.webp',options:['Concrete driveway','Concrete patio','Concrete sidewalk','Concrete walkway','Concrete shop slab','Concrete foundation','Stamped or decorative concrete','Commercial Concrete / Bid Request','Concrete – other / not sure']},
  Roofing:{image:'/service-images/roofing-natural.webp',options:['Roofing inspection','Roofing cash bid','Roofing insurance assistance','Roofing – not sure']},
  Fencing:{image:'/service-images/fencing-natural.webp',options:['Fence installation','Fence replacement','Fence repair','Fencing – not sure']},
  'Patio Covers':{image:'/service-images/patio-cover-natural.webp',options:['Attached patio cover','Freestanding patio cover','Patio cover, tell us more']},
  'Metal Shops & Fabrication':{image:'/service-images/metal-shop-natural.webp',options:['Metal shop building','Workshop or storage building','Custom metal fabrication']},
  Painting:{image:'/service-images/exterior-painting.webp',options:['Exterior painting','Interior painting','Cabinet painting','Painting – not sure']},
  Other:{image:'/concrete-choices/other.webp',options:['Other exterior service','Not sure / need advice']},
} as const;
type Category=keyof typeof groups;
const categories=Object.keys(groups) as Category[];
const concreteImages=['/concrete-projects/residential-driveway-img-2177.webp','/concrete-projects/backyard-patio-finish.webp','/concrete-choices/sidewalk.webp','/concrete-choices/walkway.webp','/concrete-projects/shop-slab-finishing.webp','/concrete-choices/foundation.webp','/concrete-choices/stamped.webp','/concrete-projects/concrete-pump-pour.webp','/concrete-choices/other.webp'];
const timelines=['As soon as possible','Within a month','1–3 months','Just planning'];
const attributionKeys=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','msclkid'];
function categoryFor(service:string):Category|''{return categories.find(c=>c===service||groups[c].options.some(o=>o===service))||(/concrete|slab|driveway|foundation/i.test(service)?'Concrete':/gutter/i.test(service)?'Gutters':/roof/i.test(service)?'Roofing':/fenc/i.test(service)?'Fencing':/patio cover/i.test(service)?'Patio Covers':/metal|shop|fabrication/i.test(service)?'Metal Shops & Fabrication':/paint/i.test(service)?'Painting':'');}

export function EstimateForm({compact=false,fixedService}:{compact?:boolean;fixedService?:string}){
 const initialCategory=fixedService?categoryFor(fixedService):'';
 const specific=!!fixedService&&!!initialCategory&&groups[initialCategory].options.some(o=>o===fixedService)&&!['Patio cover, tell us more','Roofing inspection','Metal shop building'].includes(fixedService);
 const [category,setCategory]=useState<Category|''>(initialCategory);
 const [service,setService]=useState(specific?fixedService!:'');
 const [step,setStep]=useState(0);
 const [timeline,setTimeline]=useState('');
 const [details,setDetails]=useState('');
 const [fileName,setFileName]=useState('');
 const [photoError,setPhotoError]=useState('');
 const [contact,setContact]=useState('Phone');
 const [startedAt,setStartedAt]=useState(0);
 const [returnTo,setReturnTo]=useState('/');
 const [attribution,setAttribution]=useState<Record<string,string>>({});
 const [state,setState]=useState<'idle'|'sending'|'success'|'error'>('idle');
 const [error,setError]=useState('');
 const form=useRef<HTMLFormElement>(null);
 const heading=useRef<HTMLHeadingElement>(null);
 const file=useRef<HTMLInputElement>(null);
 const interacted=useRef(false);
 const sending=useRef(false);
 const [reviewReady,setReviewReady]=useState(false);
 useEffect(()=>{
   if(step!==3)return;
   const timer=window.setTimeout(()=>setReviewReady(true),500);
   return ()=>window.clearTimeout(timer);
 },[step]);
 const [fields,setFields]=useState({name:'',phone:'',email:'',address:''});
 useEffect(()=>{
   setStartedAt(Date.now());
   const url=new URL(window.location.href), result=url.searchParams.get('estimate_status');
   if(!fixedService){const requested=url.searchParams.get('service')||'';const c=categoryFor(requested);if(c){setCategory(c);if(groups[c].options.some(o=>o===requested))setService(requested);}}
   setAttribution(Object.fromEntries(attributionKeys.map(k=>[k,url.searchParams.get(k)||''])));
   url.searchParams.delete('estimate_status');setReturnTo(url.pathname+url.search);
   if(result==='error'){setState('error');setError(`We could not send your request. Please try again or call ${officeLine.phone}.`);}
   if(result==='success')setState('success');
   if(result)window.history.replaceState({},'',url.pathname+url.search+url.hash);
 },[fixedService]);
 useEffect(()=>{if(interacted.current&&heading.current){heading.current.focus({preventScroll:true});const rect=heading.current.getBoundingClientRect();if(rect.top<110||rect.bottom>window.innerHeight)heading.current.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});}},[step]);
 function go(next:number){interacted.current=true;setReviewReady(false);setStep(next);setError('');}
 function advance(){
   if(step===0&&(!category||!service)){setError('Choose the service you need to continue.');return;}
   if(step===1&&(!timeline||photoError)){setError(photoError||'Choose your preferred project timing.');return;}
   if(step===2){const invalid=Array.from(form.current?.querySelectorAll<HTMLInputElement>('[data-contact-field]')||[]).find(input=>!input.checkValidity());if(invalid){invalid.reportValidity();return;}}
   go(step+1);
 }
 const titles=['What can we help you with?','Tell us about your project.','Where can we reach you?','Review & choose text updates.'];
 const descriptions=['Choose a project to get started.','Share your timing, details and a picture if you have one.','Let us know how to reach you and where the work is needed.','Your request hasn’t been sent yet. Choose any texts you’d like, then tap Request my free estimate.'];
 return <form ref={form} name="estimate_request" id="estimate-form" className="rae-main-form rae-guided-form" method="post" action="/api/estimate" encType="multipart/form-data" noValidate={false}
 onKeyDown={e=>{if(e.key==='Enter'&&e.target instanceof HTMLInputElement&&e.target.type!=='file'){e.preventDefault();if(step<3&&!e.repeat)advance();}}} onSubmit={e=>{if(step!==3||!reviewReady||sending.current||!(e.nativeEvent as SubmitEvent).submitter?.hasAttribute('data-final-request')||state==='sending'||!startedAt||!service||!timeline){e.preventDefault();return;}sending.current=true;setState('sending');}}>
  <div className="guided-progress" aria-label={'Step '+(step+1)+' of 4'}><span>Step {step+1} of 4</span><span>{['Service','Project','Contact','Review'][step]}</span><div role="progressbar" aria-label="Estimate progress" aria-valuemin={0} aria-valuemax={4} aria-valuenow={step+1}><i style={{width:(step+1)*25+'%'}}/></div></div>
  <h4 ref={heading} tabIndex={-1} className="guided-title">{titles[step]}</h4>
  <p className="guided-description">{descriptions[step]}</p>
  <fieldset hidden={step!==0} className="guided-stage">
    <legend className="sr-only">Project type</legend>
    {!fixedService&&<div className="guided-cards">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setService('');setError('');}} className="guided-card"><Image src={groups[c].image} alt="" fill sizes="(max-width:640px) 42vw, 210px"/><span>{c}</span>{category===c&&<Check size={19} className="guided-check"/>}</button>)}</div>}
    {fixedService&&specific&&<div className="guided-fixed"><Check size={22}/><strong>{fixedService}</strong></div>}
    {category&&!specific&&<div className="guided-options-wrap"><p className="guided-label">{category==='Concrete'?'What kind of concrete project?':'Which service do you need?'}</p><div className={category==='Concrete'?'guided-cards guided-subcards':'guided-options'}>{groups[category].options.map((option,i)=><button type="button" aria-pressed={option===service} className={category==='Concrete'?'guided-card':'guided-option'} key={option} onClick={()=>{setService(option);setError('');}}>{category==='Concrete'&&<Image src={concreteImages[i]} alt="" fill sizes="(max-width:640px) 42vw, 180px"/>}<span>{option.replace(/^Concrete – /,'').replace(/^Concrete /,'').replace(/^./,c=>c.toUpperCase())}</span>{service===option&&<Check className="guided-check" size={17}/>}</button>)}</div></div>}
  </fieldset>
  <fieldset hidden={step!==1} className="guided-stage"><legend className="sr-only">Project details</legend><p className="guided-label">When would you like to get started?</p><div className="guided-options">{timelines.map(t=><button type="button" key={t} aria-pressed={timeline===t} className="guided-option" onClick={()=>{setTimeline(t);setError('');}}>{t}{timeline===t&&<Check size={17}/>}</button>)}</div>
  <label className="guided-field">Project details <span>(optional)</span><textarea value={details} onChange={e=>setDetails(e.target.value)} maxLength={4500} rows={3} placeholder="Dimensions, materials, problems or anything else you have in mind."/></label>
  <label className="guided-upload"><Upload size={23}/><span><strong>{fileName||'Add a project photo or plans'}</strong><small>JPG, PNG or WebP · up to 8 MB</small></span><input type="file" ref={file} name="photo" accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files?.[0];if(f&&(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>8*1024*1024)){setPhotoError('Choose a JPG, PNG or WebP up to 8 MB.');setFileName('');e.target.value='';}else{setPhotoError('');setFileName(f?.name||'');}}}/></label>{fileName&&<button type="button" className="guided-remove" onClick={()=>{if(file.current)file.current.value='';setFileName('');}}>Remove photo</button>}{photoError&&<p role="alert" className="guided-error">{photoError}</p>}
  </fieldset>
  <fieldset hidden={step!==2} className="guided-stage"><legend className="sr-only">Contact information</legend><div className="guided-fields">{([{name:'name',label:'Full name',type:'text',auto:'name',min:2,max:100},{name:'phone',label:'Phone number',type:'tel',auto:'tel',min:7,max:30},{name:'email',label:'Email address',type:'email',auto:'email',min:1,max:254},{name:'address',label:'Property address or ZIP',type:'text',auto:'street-address',min:3,max:160}] as const).map(f=><label className="guided-field" key={f.name}>{f.label}<input data-contact-field name={f.name} type={f.type} autoComplete={f.auto} value={fields[f.name]} onChange={e=>setFields({...fields,[f.name]:e.target.value})} minLength={f.min} maxLength={f.max} required={step>=2}/></label>)}</div><p className="guided-label">Preferred contact method</p><div className="guided-options guided-contact-options">{['Phone','Email','Text'].map(c=><button key={c} aria-pressed={c===contact} type="button" className="guided-option" onClick={()=>setContact(c)}>{c}</button>)}</div></fieldset>
  <fieldset hidden={step!==3} className="guided-stage"><legend className="sr-only">Review and text preferences</legend><SmsConsent/>
  <style>{`
    .rae-guided-form .rae-sms-consent{min-width:0;padding:clamp(10px,3vw,16px)!important}
    .rae-guided-form .rae-sms-consent label{padding:12px;border:2px solid #d7c9bb;border-radius:9px;background:#fffaf5;cursor:pointer}
    .rae-guided-form .rae-sms-consent label:has(:checked){border-color:#a13b17;background:#fff2e8}
    .rae-guided-form .rae-sms-consent label input[type=checkbox]{width:23px!important;height:23px!important;flex:0 0 23px!important;appearance:auto!important;cursor:pointer}
    .rae-guided-form .rae-sms-consent label span::before{display:block;font-size:17px;font-weight:700;color:#812e0e;margin-bottom:4px;line-height:1.25}
    .rae-guided-form .rae-sms-consent label:first-of-type span::before{content:"Estimate & appointment updates"}
    .rae-guided-form .guided-summary>div{min-width:0}
    @media(max-width:480px){.rae-guided-form .guided-actions{flex-direction:column-reverse;align-items:stretch}}
  `}</style>
  <div className="guided-summary"><ClipboardCheck size={26}/><div><strong>{service}</strong><p>{timeline} · {fields.address}</p><p>{fields.name} · {fields.phone}</p><p>{fields.email}</p>{details&&<p>{details}</p>}{fileName&&<p>Attachment: {fileName}</p>}</div></div></fieldset>
  <input type="hidden" name="service_category" value={category}/><input type="hidden" name="service" value={service}/><input type="hidden" name="message" value={'Project: '+service+'. Timeline: '+timeline+'. '+(details.trim()||'No additional details provided.')}/><input type="hidden" name="contact" value={contact}/><input type="hidden" name="startedAt" value={startedAt}/><input type="hidden" name="return_to" value={returnTo}/>{attributionKeys.map(k=><input type="hidden" key={k} name={k} value={attribution[k]||''}/>)}<div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  {error&&<p role="alert" className="guided-error">{error}</p>}{state==='success'&&<p role="status">Thank you! Your request was sent successfully.</p>}
  <div className="guided-actions">{step>0&&<button type="button" className="guided-back" onClick={()=>go(step-1)} disabled={state==='sending'}><ChevronLeft size={18}/> Back</button>}{step<3?<button key="advance" type="button" className="guided-next" onClick={advance}>{step===2?"Review & text options":"Continue"} <ChevronRight size={19}/></button>:<button key="send" data-final-request className="guided-next" type="submit" disabled={!reviewReady||state==='sending'||!startedAt}>{state==='sending'?'Sending…':'Request my free estimate'}</button>}</div>
  <p className="guided-secure"><ShieldCheck size={17}/> Free estimate. No obligation. SMS opt-in is optional.</p>
 </form>;
}
