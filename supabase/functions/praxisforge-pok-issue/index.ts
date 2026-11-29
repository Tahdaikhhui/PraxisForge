// Issue only reviewed Cybersecurity credentials with recipient consent.
const basePok="https://api.pok.tech",cyberTemplateId="ed879851-8213-48b5-b621-9fb940385ca5";
const headers={"Access-Control-Allow-Origin":"https://tahdaikhhui.github.io","Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const reply=(s:number,b:object)=>new Response(JSON.stringify(b),{status:s,headers});
const safeUrl=(v:unknown)=>{try{const u=new URL(String(v));return u.protocol==="https:"&&(u.hostname==="pok.tech"||u.hostname.endsWith(".pok.tech"))&&!u.username&&!u.password?u.href:null;}catch{return null;}};
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 try{
 const base=Deno.env.get("SUPABASE_URL"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 let key=Deno.env.get("SUPABASE_ANON_KEY");try{key=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}").default||key;}catch{}
 const token=req.headers.get("authorization")||"";
 if(!base||!service||!key)return reply(503,{error:"Registry configuration missing"});
 if(!/^Bearer [^ ]+$/.test(token))return reply(401,{error:"Sign in required"});
 const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:key,Authorization:token},signal:AbortSignal.timeout(8000)});
 if(!auth.ok)return reply(401,{error:"Invalid session"});
 const user=await auth.json();if(!user.email_confirmed_at||user.is_anonymous||typeof user.email!=="string")return reply(403,{error:"Confirmed learner account required"});
 let request:Record<string,unknown>={};try{request=await req.json();}catch{}const track=request.track==="technical"?"technical":"cyber";const title=track==="technical"?"Technical Foundations — Assessment Completion":"Cybersecurity & Incident Response — Practical Internship";const templateId=track==="technical"?Deno.env.get("PF_POK_TECH_TEMPLATE_ID")?.trim():cyberTemplateId;if(!templateId||track==="technical"&&templateId===cyberTemplateId)return reply(200,{status:"configuration_pending",message:"A dedicated Technical Foundations POK design must be configured before delivery."});
 const db=base+"/rest/v1/praxisforge_credential_reviews";
 const dbHeaders={apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json",Prefer:"return=representation"};
 const query=new URLSearchParams({user_id:"eq."+user.id,track:"eq."+track,select:"*"});
 const response=await fetch(db+"?"+query,{headers:dbHeaders,signal:AbortSignal.timeout(8000)});if(!response.ok)return reply(503,{error:"Registry lookup failed"});
 const rows=await response.json(),row=rows[0];if(!row)return reply(200,{status:"not_approved",message:"No approved assessment exists."});
 const update=async(status:string,body:object)=>{const q=new URLSearchParams({id:"eq."+row.id,user_id:"eq."+user.id,status:"eq."+status});const r=await fetch(db+"?"+q,{method:"PATCH",headers:dbHeaders,body:JSON.stringify(body),signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error("Registry update failed");return await r.json();};
 if(row.status==="issued"||row.status==="revoked")return reply(200,{status:row.status,providerState:row.provider_state,providerUrl:safeUrl(row.provider_verification_url)});
 if(row.status==="reconcile_required")return reply(200,{status:"reconcile_required",message:"An earlier request needs reconciliation. No duplicate will be sent."});
 if(!["approved","issuing"].includes(row.status))return reply(200,{status:row.status,message:"Assessment approval required."});
 const keys=[Deno.env.get("POK_API_KEY_SECRET")?.trim(),Deno.env.get("POK_API_KEY")?.trim()].filter((v,i,a)=>v&&a.indexOf(v)===i);
 if(!keys.length)return reply(503,{error:"POK connection missing"});
 let secret:string|undefined;let template:any;
 for(const k of keys){const r=await fetch(basePok+"/template/"+templateId,{headers:{Authorization:"ApiKey "+k,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(8000)});if(r.ok){const d=await r.json();if(d.id===templateId){secret=k;template=d;break;}}else if(r.status!==401&&r.status!==403)break;}
 if(!secret)return reply(503,{error:"POK template unavailable"});
 const pokHeaders={Authorization:"ApiKey "+secret,Accept:"application/json","Content-Type":"application/json"};
 if(row.status==="issuing"){
 if(!row.provider_credential_id)return reply(200,{status:"issuing",message:"Issuance request locked; administrator reconciliation may be required."});
 const r=await fetch(basePok+"/credential/"+encodeURIComponent(row.provider_credential_id),{headers:pokHeaders,redirect:"error",signal:AbortSignal.timeout(10000)});if(!r.ok)return reply(200,{status:"issuing",message:"Provider status unavailable."});
 const d=await r.json();if(d.id!==row.provider_credential_id)return reply(200,{status:"issuing",message:"Unexpected provider response."});
 const state=String(d.state||"unknown"),url=safeUrl(d.viewUrl);
 const status=state==="emitted"&&url?"issued":"issuing";
 await update("issuing",{status,provider_state:state,provider_verification_url:url});
 return reply(200,{status,providerState:state,providerUrl:url,message:status==="issued"?"Provider emission confirmed.":"Check your email for the POK acceptance request."});
 }
 // The provider's exact POST path must be configured from its official API specification.
 const emitPath=Deno.env.get("PF_POK_EMIT_PATH")?.trim();
 if(!emitPath||!["/credential","/credential/emit"].includes(emitPath))return reply(200,{status:"approved",message:"Issuance endpoint configuration pending."});
 const a=row.approved_payload;
 if(track==="technical"&&row.assessment_version!=="technical-foundations-2026-01")return reply(200,{status:"approved",message:"Unsupported assessment version."});
 if(track==="technical"&&request.externalConsent!==true&&a?.externalConsent!==true)return reply(200,{status:"approved",message:"Recipient consent to send the credential to POK is required."});
 if(!a||a.recipientConsent!==true||a.allRequiredCompleted!==true||typeof a.score!=="number"||a.score<90||a.score>100||typeof a.firstName!=="string"||typeof a.lastName!=="string"||!a.firstName.trim()||!a.lastName.trim()||a.firstName.length>100||a.lastName.length>100||!row.approved_at||!row.evidence_digest||!row.assessment_version)return reply(200,{status:"approved",message:"Reviewed evidence, recipient identity, passing score and consent are required."});
 const params={...(a.customParameters||{})};if(track==="technical"){for(const t of (Array.isArray(template.customParameters)?template.customParameters:[])){const label=String(t.label||t.id||"").toLowerCase().replace(/[ _-]+/g," ");if(/^(result|score|grade|final grade|assessment score|percentage)$/.test(label))params[t.id]=String(a.score);else if(/^(evidence id|evidence url|credential verification url|verification url)$/.test(label))params[t.id]="https://tahdaikhhui.github.io/PraxisForge/verify.html?id="+row.id;else if(/^(completion date|date)$/.test(label))params[t.id]=row.approved_at.slice(0,10);}}if(!params||typeof params!=="object"||Array.isArray(params)||JSON.stringify(params).length>24000)return reply(200,{status:"approved",message:"Invalid reviewed template parameters."});
 const required=Array.isArray(template.customParameters)?template.customParameters:[];
 if(required.some((t:any)=>typeof params[t.id]!=="string"&&typeof params[t.label]!=="string"))return reply(200,{status:"approved",message:"Reviewer must supply the required POK dynamic fields."});
 const locked=await update("approved",{status:"issuing",provider_state:"request_locked",approved_payload:track==="technical"?{...a,externalConsent:true}:a});if(locked.length!==1)return reply(200,{status:"issuing",message:"Another request has already acquired the issuance lock."});
 try{
 const body={credential:{tags:["PF-"+row.id],skipAcceptance:false,emissionType:"pok",dateFormat:"dd/MM/yyyy",emissionDate:new Date(row.approved_at).toISOString(),title,emitter:"PraxisForge"},receiver:{languageTag:"en-US",email:user.email,firstName:a.firstName.trim(),lastName:a.lastName.trim()},customization:{template:{id:templateId,customParameters:params}}};
 const sent=await fetch(basePok+emitPath,{method:"POST",headers:pokHeaders,body:JSON.stringify(body),redirect:"error",signal:AbortSignal.timeout(15000)});
 if(!sent.ok){await update("issuing",{status:"reconcile_required",provider_state:"HTTP_"+sent.status});return reply(200,{status:"reconcile_required",providerStatus:sent.status,message:"POK rejected or could not confirm the request. No automatic retry."});}
 const d=await sent.json();if(typeof d.id!=="string"||!/^[a-zA-Z0-9_-]{1,100}$/.test(d.id))throw Error("Unexpected provider response");
 const state=String(d.state||"unknown"),url=safeUrl(d.viewUrl);
 await update("issuing",{provider_credential_id:d.id,provider_state:state,provider_verification_url:url});
 return reply(200,{status:"issuing",providerState:state,message:"POK returned a credential reference. Complete recipient acceptance via email."});
 }catch{await update("issuing",{status:"reconcile_required",provider_state:"uncertain_request"}).catch(()=>{});return reply(200,{status:"reconcile_required",message:"Outcome uncertain. Check the provider tag before any retry."});}
 }catch{return reply(503,{error:"Credential service unavailable"});}
});