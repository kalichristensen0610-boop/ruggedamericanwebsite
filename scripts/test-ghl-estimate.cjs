const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),ts=require('typescript');
const compiled=ts.transpileModule(fs.readFileSync('lib/ghl-estimate.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod={exports:{}};vm.runInNewContext(compiled,{module:mod,exports:mod.exports,require,process:{env:{}},URL,AbortSignal,fetch});
const {makeWebsiteLead,syncWebsiteLead,requestedService}=mod.exports;
const data={name:'Internal Test',phone:'8172627170',email:'internal@example.com',address:'76036',service:'Driveway',message:'Internal verification only',startedAt:12345};
function lead(consent='yes',version='2026-12-13',campaign='concrete-estimate'){
 const form=new FormData();form.set('landing_page',campaign);form.set('sms_consent_version',version);if(consent)form.set('sms_transactional_consent',consent);form.set('utm_source','facebook');return makeWebsiteLead(data,form,'2026-12-13T19:00:00Z');
}
function api({dnd=false,status='inactive',duplicate=false,failure=false}={}){
 const calls=[];const fetcher=async(url,init)=>{const body=init.body?JSON.parse(init.body):undefined;calls.push({url,body});
 let result={};if(url.endsWith('/customFields'))result={customFields:[{fieldKey:'contact.requested_service',id:'service'},{fieldKey:'contact.sms_transactional_consent',id:'consent'}]};
 else if(url.endsWith('/upsert'))result={contact:{id:'internal-test',dnd,dndSettings:{SMS:{status}},tags:duplicate?['rae-website-estimate-consented']:[]}};
 else if(url.endsWith('/internal-test'))result={contact:{id:'internal-test',dnd,dndSettings:{SMS:{status}},tags:duplicate?['rae-website-estimate-consented']:[]}};
 else if(url.endsWith('/notes')&&!body)result={notes:duplicate?[{body:'Website submission '+lead().submissionId}]:[]};
 if(failure&&url.endsWith('/notes')&&body)return new Response('{}',{status:500});
 return new Response(JSON.stringify(result),{status:200});};return {calls,options:{token:'test-only',locationId:'test-location',fetcher}};
}
(async()=>{
 assert.equal(lead().requestedService,'concrete');assert.equal(lead().phone,'+18172627170');
 assert.equal(lead().submissionId,lead().submissionId);assert.equal(lead().attribution.utm_source,'facebook');
 for(const [value,page,expected] of [['Gutter guards','estimate-a','gutter guard'],['Gutter cleaning','estimate-a','gutter cleaning'],['Gutter repair','estimate-a','gutter repair'],['New seamless gutters','estimate-a','seamless gutter'],['Wood Fencing','fencing-15-off','wood fencing'],['Pipe Fencing','fencing-15-off','pipe fencing'],['Other','fencing-15-off','fencing'],['Attached patio cover','/contact','patio cover'],['Roofing inspection','/contact','roofing'],['Custom metal fabrication','/contact','custom metal fabrication'],['Metal shop building','/contact','metal building'],['Exterior painting','/contact','exterior painting']])assert.equal(requestedService(value,page),expected);
 for(const input of [lead(''),lead('on'),lead('true'),lead('yes','unknown')]){const a=api();const result=await syncWebsiteLead(input,a.options);assert.equal(result.eligible,false);assert.equal(a.calls.some(c=>c.url.endsWith('/tags')),false);assert.equal(a.calls.find(c=>c.url.endsWith('/upsert')).body.customFields[1].fieldValue,'no');}
 for(const setting of [{dnd:true},{status:'active'},{status:'permanent'}]){const a=api(setting);assert.equal((await syncWebsiteLead(lead(),a.options)).eligible,false);assert.equal(a.calls.some(c=>c.url.endsWith('/tags')),false);}
 const ok=api();assert.equal((await syncWebsiteLead(lead(),ok.options)).eligible,true);const upsert=ok.calls.find(c=>c.url.endsWith('/upsert')).body;for(const key of ['dnd','dndSettings','tags','source','attributionSource'])assert.equal(key in upsert,false);
 assert.ok(ok.calls.findIndex(c=>c.url.endsWith('/notes')&&c.body)<ok.calls.findIndex(c=>c.url.endsWith('/tags')));
 const repeat=api({duplicate:true});assert.equal((await syncWebsiteLead(lead(),repeat.options)).duplicate,true);assert.equal(repeat.calls.some(c=>c.url.endsWith('/notes')&&c.body),false);assert.equal(repeat.calls.some(c=>c.url.endsWith('/tags')),false);
 const failure=api({failure:true});await assert.rejects(syncWebsiteLead(lead(),failure.options));assert.equal(failure.calls.some(c=>c.url.endsWith('/tags')),false);
 assert.equal((await syncWebsiteLead(lead())).status,'not-configured');
 console.log('Passed: service mapping, consent exclusion, disclosure validation, DND/STOP preservation, duplicate handling, attribution, and fail-closed tagging. No external requests or messages sent.');
})().catch(error=>{console.error(error);process.exitCode=1;});
