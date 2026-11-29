// Admin-only POK readiness, validation credential tracking, and acceptance recovery.
const cyberTemplateId="ed879851-8213-48b5-b621-9fb940385ca5";
const origin="https://tahdaikhhui.github.io";
const headers={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization,apikey,content-type,x-client-info","Access-Control-Allow-Methods":"POST,OPTIONS","Cache-Control":"no-store","Content-Type":"application/json"};
const reply=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async(req)=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 try{
 const token=req.headers.get("authorization")||"";
 if(!/^Bearer [^ ]+$/.test(token))return reply(401,{error:"Sign in required"});
 const base=Deno.env.get("SUPABASE_URL");let key=Deno.env.get("SUPABASE_ANON_KEY");try{key=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}").default||key;}catch{}
 if(!base||!key)return reply(503,{error:"Authentication configuration unavailable"});
 const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:key,Authorization:token},signal:AbortSignal.timeout(8000)});
 if(!auth.ok)return reply(401,{error:"Invalid session"});
 const user=await auth.json();
 // Admin authorization is configured server-side; never trust editable user metadata.
 const admin=Deno.env.get("PF_POK_ADMIN_EMAIL");
 if(!admin?.trim()||!user.email_confirmed_at||user.is_anonymous===true||String(user.email).toLowerCase()!==admin.trim().toLowerCase())return reply(403,{error:"Administrator access required"});
 const keys=[Deno.env.get("POK_API_KEY_SECRET")?.trim(),Deno.env.get("POK_API_KEY")?.trim()].filter((k,i,all)=>k&&all.indexOf(k)===i);
 if(!keys.length)return reply(200,{configured:false,connected:false,issuanceEnabled:false,message:"No POK API secret configured"});
 let requestBody:Record<string,unknown>={};try{requestBody=await req.json();}catch{}
 if(requestBody.action==="founderStatus"||requestBody.action==="resendFounderAcceptance"){
 const tag="PF-FOUNDER-CYBER-VALIDATION-01";
 let result:Response|undefined;let activeKey:string|undefined;
 for(const secret of keys){activeKey=secret;result=await fetch("https://api.pok.tech/credential?"+new URLSearchParams({tags:tag}),{headers:{Authorization:"ApiKey "+secret,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(10000)});if(result.status!==401&&result.status!==403)break;}
 if(!result?.ok)return reply(200,{ok:false,providerStatus:result?.status,message:"POK credential lookup failed."});
 const page=await result.json();
 if(!Array.isArray(page.data))return reply(200,{ok:false,message:"Unexpected credential list response."});
 if(requestBody.action==="resendFounderAcceptance"){const pending=page.data.filter((item:Record<string,unknown>)=>item.state==="waitingForApproval"&&typeof item.id==="string"&&/^[0-9a-zA-Z_-]{1,100}$/.test(item.id));if(pending.length!==1||page.pagination?.next||page.data.length!==1)return reply(200,{ok:false,message:"A single pending founder validation credential is required. Check Awards before resending."});const sent=await fetch("https://api.pok.tech/credential/"+encodeURIComponent(pending[0].id)+"/resend-approval-request",{method:"POST",headers:{Authorization:"ApiKey "+activeKey,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(10000)});return reply(200,{ok:sent.ok,providerStatus:sent.status,message:sent.ok?"POK accepted the resend request. Open the recipient email to accept.":"POK rejected the resend request; check Awards or its resend rate limit."});}
 const records=page.data.slice(0,20).map((item:Record<string,unknown>)=>{let viewUrl="";try{const u=new URL(String(item.viewUrl||""));if(u.protocol==="https:"&&(u.hostname==="pok.tech"||u.hostname.endsWith(".pok.tech"))&&!u.username&&!u.password)viewUrl=u.href;}catch{}return {id:String(item.id||""),state:String(item.state||"unknown"),viewUrl};});
 return reply(200,{ok:true,tag,records,hasMore:!!page.pagination?.next,message:records.length?"Provider records found. State is reported directly by POK; confirm acceptance in Awards.":"No credential with the founder validation tag was found."});
 }
 let response:Response|undefined;
 for(const secret of keys){response=await fetch("https://api.pok.tech/template/"+cyberTemplateId,{headers:{Authorization:"ApiKey "+secret,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(10000)});if(response.status!==401&&response.status!==403)break;}
 if(!response?.ok)return reply(200,{configured:true,connected:false,providerStatus:response?.status,issuanceEnabled:false,message:response?.status===404?"Template not found or not accessible in the configured organization.":response?.status===401||response?.status===403?"POK rejected API authentication or permission.":"POK template request failed"});
 const data=await response.json();
 if(String(data.id)!==cyberTemplateId)return reply(200,{configured:true,connected:false,issuanceEnabled:false,message:"Unexpected POK template response"});
 return reply(200,{configured:true,connected:true,issuanceEnabled:false,templates:[{id:String(data.id),name:String(data.name||"Cybersecurity")}],cyberTemplateId,cyberTemplateFound:true,customParameters:Array.isArray(data.customParameters)?data.customParameters.map((t:{id?:string,label?:string})=>({id:String(t.id||""),label:String(t.label||"")})):[],message:"POK authentication and Cybersecurity template access verified. Production issuance disabled pending approved assessments."});
 }catch{return reply(503,{error:"Connection check unavailable; retry later"});}
});