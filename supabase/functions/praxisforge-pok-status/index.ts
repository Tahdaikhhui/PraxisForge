// Read-only POK readiness check. No issuance, no learner data transmitted.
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
 const base=Deno.env.get("SUPABASE_URL"),key=Deno.env.get("SUPABASE_ANON_KEY");
 if(!base||!key)return reply(503,{error:"Authentication configuration unavailable"});
 const auth=await fetch(base+"/auth/v1/user",{headers:{apikey:key,Authorization:token},signal:AbortSignal.timeout(8000)});
 if(!auth.ok)return reply(401,{error:"Invalid session"});
 const user=await auth.json();
 // Admin authorization is configured server-side; never trust editable user metadata.
 const admin=Deno.env.get("PF_POK_ADMIN_EMAIL");
 if(!admin||!user.email_confirmed_at||String(user.email).toLowerCase()!==admin.toLowerCase())return reply(403,{error:"Administrator access required"});
 const secret=Deno.env.get("POK_API_KEY_SECRET")?.trim()||Deno.env.get("POK_API_KEY")?.trim();
 if(!secret)return reply(200,{configured:false,connected:false,issuanceEnabled:false,message:"Neither POK_API_KEY_SECRET nor POK_API_KEY is configured"});
 const response=await fetch("https://api.pok.tech/template",{headers:{Authorization:"ApiKey "+secret,Accept:"application/json"},redirect:"error",signal:AbortSignal.timeout(10000)});
 if(!response.ok)return reply(200,{configured:true,connected:false,providerStatus:response.status,issuanceEnabled:false,message:"POK template request failed"});
 const data=await response.json();
 if(!Array.isArray(data.data))return reply(200,{configured:true,connected:false,issuanceEnabled:false,message:"Unexpected POK response schema"});
 return reply(200,{configured:true,connected:true,issuanceEnabled:false,templates:data.data.slice(0,100).map((t:{id?:string,name?:string})=>({id:String(t.id||""),name:String(t.name||"")})),hasMore:!!data.pagination?.next,cyberTemplateId,cyberTemplateFound:data.data.some((t:{id?:string})=>String(t.id)===cyberTemplateId),message:"Read-only connectivity verified. Production issuance requires approved assessments."});
 }catch{return reply(503,{error:"Connection check unavailable; retry later"});}
});