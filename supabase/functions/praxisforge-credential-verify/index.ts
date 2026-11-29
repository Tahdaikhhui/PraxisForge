const headers={"Access-Control-Allow-Origin":"https://tahdaikhhui.github.io","Access-Control-Allow-Headers":"apikey,authorization,content-type","Access-Control-Allow-Methods":"POST,OPTIONS","Content-Type":"application/json","Cache-Control":"no-store"};
const reply=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 try{
 const {id}=await req.json();
 if(typeof id!=="string"||!(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)))return reply(400,{error:"Invalid registry identifier"});
 const base=Deno.env.get("SUPABASE_URL");let key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");if(!key||!base)return reply(503,{error:"Registry unavailable"});
 const params=new URLSearchParams({id:"eq."+id,select:"status,track,provider_credential_id,provider_verification_url,approved_at,approved_payload,assessment_version"});
 const response=await fetch(base+"/rest/v1/praxisforge_credential_reviews?"+params,{headers:{apikey:key,Authorization:"Bearer "+key},signal:AbortSignal.timeout(8000)});
 if(!response.ok)return reply(503,{error:"Registry unavailable"});
 const rows=await response.json();if(!Array.isArray(rows)||!rows.length)return reply(200,{status:"unknown"});
 const row=rows[0];if(row.status==="revoked")return reply(200,{status:"revoked"});
 if(row.track==="technical"&&["approved","issuing","reconcile_required","issued"].includes(row.status)&&row.assessment_version==="technical-foundations-2026-01"&&row.approved_payload?.recipientConsent===true&&row.approved_payload?.score>=90&&row.approved_payload?.score<=100){const a=row.approved_payload;return reply(200,{status:"assessment_verified",track:"Technical Foundations",name:[a.firstName,a.lastName].join(" "),score:a.score,date:row.approved_at?.slice(0,10),providerStatus:row.status});}
 if(row.status!=="issued")return reply(200,{status:"unknown"});
 let url="";try{const u=new URL(row.provider_verification_url);if(u.protocol==="https:"&&(u.hostname==="pok.tech"||u.hostname.endsWith(".pok.tech"))&&!u.username&&!u.password)url=u.href;}catch{}
 return reply(200,{status:"issued",track:row.track,providerId:row.provider_credential_id,providerUrl:url});
 }catch{return reply(503,{error:"Registry unavailable"});}
});