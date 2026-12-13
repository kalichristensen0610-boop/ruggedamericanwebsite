import {createHash} from 'node:crypto';

// Server only. Never import this module from a client component.
const API='https://services.leadconnectorhq.com';
export const VERIFIED_ESTIMATE_TAG='rae-website-estimate-consented';
const DISCLOSURE_VERSION='2026-12-13';
type Estimate={name:string;phone:string;email:string;address:string;service:string;message:string;startedAt:number};
export type WebsiteLead={submissionId:string;name:string;firstName:string;lastName:string;phone:string;email:string;address:string;requestedService:string;project:string;message:string;page:string;receivedAt:string;consentVersion:string;transactionalConsent:boolean;marketingConsent:boolean;attribution:Record<string,string>};

export function requestedService(service:string,page:string){
  const value=service.toLowerCase();
  if(page.includes('concrete')) return 'concrete';
  if(page.includes('fencing')) return value==='other'?'fencing':value.toLowerCase();
  if(/guard/.test(value)) return 'gutter guard';
  if(/clean/.test(value)&&/gutter/.test(value)) return 'gutter cleaning';
  if(/repair/.test(value)&&/gutter/.test(value)) return 'gutter repair';
  if(/gutter/.test(value)||/gutters|estimate-a|beat-the-leaves/.test(page)) return 'seamless gutter';
  if(/concrete|driveway|walkway|slab|foundation|pool deck/.test(value)) return 'concrete';
  if(/fenc|gate|chain link/.test(value)) return 'fencing';
  if(/patio cover/.test(value)) return 'patio cover';
  if(/roof/.test(value)) return 'roofing';
  if(/fabrication/.test(value)) return 'custom metal fabrication';
  if(/metal|workshop|storage building/.test(value)) return 'metal building';
  if(/paint/.test(value)) return value.replace(/ services?$/,'');
  return 'exterior project';
}

export function makeWebsiteLead(data:Estimate,form:FormData,receivedAt=new Date().toISOString()):WebsiteLead{
  const rawPage=String(form.get('landing_page')||form.get('return_to')||'/').slice(0,500);
  const page=new URL(rawPage,'https://ruggedamericanexteriors.com/');
  const consentVersion=String(form.get('sms_consent_version')||'').slice(0,40);
  const names=data.name.trim().split(/\s+/);
  const digits=data.phone.replace(/\D/g,'');
  const phone=digits.length===10?'+1'+digits:digits.length===11&&digits.startsWith('1')?'+'+digits:data.phone;
  const attribution:Record<string,string>={};
  for(const key of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','msclkid']){
    const value=String(form.get(key)||page.searchParams.get(key)||'').slice(0,500);
    if(value) attribution[key]=value;
  }
  const submissionId='rae-'+createHash('sha256').update(JSON.stringify([data.startedAt,data.email.toLowerCase(),phone,data.service,page.pathname])).digest('hex');
  return {submissionId,name:data.name,firstName:names[0],lastName:names.slice(1).join(' '),phone,email:data.email,address:data.address,requestedService:requestedService(data.service,page.pathname),project:data.service,message:data.message,page:'https://ruggedamericanexteriors.com'+page.pathname,receivedAt,consentVersion,
    transactionalConsent:consentVersion===DISCLOSURE_VERSION&&form.get('sms_transactional_consent')==='yes',
    marketingConsent:consentVersion===DISCLOSURE_VERSION&&form.get('sms_marketing_consent')==='yes',attribution};
}

type Contact={id:string;dnd?:boolean;dndSettings?:Record<string,{status?:string}>;tags?:string[]};
export async function syncWebsiteLead(lead:WebsiteLead,options:{token?:string;locationId?:string;fetcher?:typeof fetch}={}){
  const token=options.token??process.env.GHL_PRIVATE_INTEGRATION_TOKEN;
  const locationId=options.locationId??process.env.GHL_LOCATION_ID;
  if(!token||!locationId) return {status:'not-configured' as const};
  const fetcher=options.fetcher??fetch;
  async function request(path:string,body?:unknown){
    const response=await fetcher(API+path,{method:body===undefined?'GET':'POST',headers:{Authorization:'Bearer '+token,Version:'2021-07-28','Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)}),signal:AbortSignal.timeout(8000),cache:'no-store'});
    if(!response.ok) throw new Error('GHL sync failed: HTTP '+response.status+' at '+path.split('?')[0]);
    return response.json();
  }
  const fields=await request('/locations/'+encodeURIComponent(locationId)+'/customFields');
  const fieldId=(key:string)=>{
    const field=fields.customFields?.find((item:{fieldKey?:string;id:string})=>item.fieldKey===key);
    if(!field?.id) throw new Error('Missing GHL custom field: '+key);
    return field.id as string;
  };
  // Never send dnd, dndSettings, source, attribution, or existing tags in an upsert.
  const result=await request('/contacts/upsert',{locationId,name:lead.name,firstName:lead.firstName,lastName:lead.lastName,email:lead.email,phone:lead.phone,address1:lead.address,
    customFields:[{id:fieldId('contact.requested_service'),fieldValue:lead.requestedService},{id:fieldId('contact.sms_transactional_consent'),fieldValue:lead.transactionalConsent?'yes':'no'}]});
  const contact=result.contact as Contact|undefined;
  if(!contact?.id) throw new Error('GHL did not return a contact ID.');
  const path='/contacts/'+encodeURIComponent(contact.id);
  // Upsert can omit DND fields. Read the saved contact before checking eligibility.
  const current=(await request(path)).contact as Contact|undefined;
  if(!current?.id) throw new Error('GHL contact verification failed.');
  const smsDnd=current.dndSettings?.SMS?.status||current.dndSettings?.sms?.status;
  const eligible=lead.transactionalConsent&&!current.dnd&&(!smsDnd||smsDnd==='inactive');
  const notes=await request(path+'/notes');
  const marker='Website submission '+lead.submissionId;
  const recorded=notes.notes?.some((note:{body?:string})=>note.body?.includes(marker));
  if(!recorded){
    await request(path+'/notes',{body:[marker,'Requested service: '+lead.requestedService,'Project selection: '+lead.project,'Form page: '+lead.page,'Received at (UTC): '+lead.receivedAt,
      'Informational SMS consent: '+(lead.transactionalConsent?'yes':'no'),'Marketing SMS consent: '+(lead.marketingConsent?'yes':'no'),'Disclosure version: '+(lead.consentVersion||'missing'),'SMS eligibility: '+eligible+'; global DND: '+String(current.dnd)+'; SMS DND: '+String(smsDnd),
      'Consent is optional; phone entry or contact preference is not permission. Existing DND/STOP remains in force.',
      'Disclosure: Rugged American Exteriors informational messages about estimate requests, appointments and project updates; frequency varies; message/data rates may apply; HELP for help; STOP to opt out.',
      'Privacy: https://ruggedamericanexteriors.com/privacy-policy','Terms: https://ruggedamericanexteriors.com/terms-and-conditions','Project details: '+lead.message,
      'Advertising attribution: '+JSON.stringify(lead.attribution)].join('\n')});
  }
  // Add only after all fields and the consent audit record are saved. Repeated adds are idempotent.
  if(eligible&&!current.tags?.includes(VERIFIED_ESTIMATE_TAG)) await request(path+'/tags',{tags:[VERIFIED_ESTIMATE_TAG]});
  return {status:'synced' as const,contactId:contact.id,eligible,duplicate:!!recorded};
}
