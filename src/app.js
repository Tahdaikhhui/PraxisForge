(()=>{"use strict";
const P=globalThis.PF,E=globalThis.PF_ENGINE,M=P.missions,$=id=>document.getElementById(id),KEY="praxisforge-progress-v1";
const T={curriculum:["Curriculum","পাঠক্রম"],curriculumTag:["THE PRACTICE HANDBOOK","ব্যবহারিক কাজের নির্দেশিকা"],curriculumTitle:["Apprenticeship curriculum","শিক্ষানবিশ পাঠক্রম"],curriculumIntro:["Start with a field guide, work through cases, then build a practical deliverable.","নির্দেশিকা দিয়ে শুরু করুন, কেস অনুশীলন করুন, তারপর ব্যবহারিক কাজ জমা দিন।"],methodTag:["A METHOD, NOT JUST A COURSE","শুধু কোর্স নয়, একটি পদ্ধতি"],methodTitle:["Investigate. Act. Verify. Reflect.","তদন্ত। পদক্ষেপ। যাচাই। পর্যালোচনা।"],methodIntro:["Read a field guide, practice decisions, complete a project, and keep evidence of your work.","নির্দেশিকা পড়ুন, সিদ্ধান্ত অনুশীলন করুন, প্রজেক্ট শেষ করুন ও কাজের প্রমাণ রাখুন।"],skip:["Skip to content","মূল বিষয়বস্তুতে যান"],collection:["THE FIELDWORK COLLECTION","ব্যবহারিক কাজের সংগ্রহ"],allMissions:["Browse all missions →","সব মিশন দেখুন →"],status:["Progress status","অগ্রগতির অবস্থা"],clear:["Clear filters","ফিল্টার মুছুন"],print:["Print skill passport","স্কিল পাসপোর্ট প্রিন্ট"],home:["Overview","পরিচিতি"],lab:["Mission lab","মিশন ল্যাব"],passport:["Skill passport","স্কিল পাসপোর্ট"],heroTag:["THE OPEN WORKPLACE / LEARNING BY DOING","উন্মুক্ত কর্মক্ষেত্র / কাজের মাধ্যমে শেখা"],headline:["Turn learning into real capability.","শেখাকে বাস্তব দক্ষতায় রূপ দিন।"],intro:["Work through realistic cases, make evidence-based decisions and build a portable record of your practice.","বাস্তবসম্মত কেস সমাধান করুন, প্রমাণভিত্তিক সিদ্ধান্ত নিন এবং অনুশীলনের বহনযোগ্য রেকর্ড তৈরি করুন।"],enter:["Explore internship tracks","ইন্টার্নশিপ ট্র্যাক দেখুন"],free:["Free core learning · Local progress · No sign-up required","বিনামূল্যে মূল শিক্ষা · স্থানীয় অগ্রগতি · নিবন্ধন প্রয়োজন নেই"],departments:["Choose your apprenticeship","শিক্ষানবিশ বিভাগ বেছে নিন"],department:["VIRTUAL WORKPLACE / TRAINING ENVIRONMENT","সার্ভিস ডেস্ক / প্রশিক্ষণ পরিবেশ"],labTitle:["Internship mission library","ইন্টার্নশিপ মিশন লাইব্রেরি"],labIntro:["All scenarios use synthetic workplace evidence. No real systems are accessed.","সব কেসে কৃত্রিম কর্মক্ষেত্রের প্রমাণ ব্যবহার করা হয়। প্রকৃত সিস্টেমে প্রবেশ করা হয় না।"],track:["Internship track","ইন্টার্নশিপ ট্র্যাক"],search:["Search missions","মিশন খুঁজুন"],filter:["Filter skills","দক্ষতা ফিল্টার"],mode:["Mission type","মিশনের ধরন"],back:["← Back to missions","← মিশনে ফিরে যান"],evidenceTag:["EVIDENCE / PERSONAL PRACTICE RECORD","প্রমাণ / ব্যক্তিগত অনুশীলন রেকর্ড"],local:["Local assessments are practice evidence, not independently verified credentials. Imported scores are recalculated.","স্থানীয় মূল্যায়ন অনুশীলনের প্রমাণ, স্বাধীনভাবে যাচাইকৃত সনদ নয়। আমদানি করা স্কোর পুনর্গণনা হয়।"],portable:["Portable progress","বহনযোগ্য অগ্রগতি"],backup:["Export progress JSON","অগ্রগতি JSON রপ্তানি"],portfolio:["Export practice portfolio","অনুশীলন পোর্টফোলিও রপ্তানি"],restore:["Restore progress","অগ্রগতি পুনরুদ্ধার"],privacy:["No identity information is required. Keep reports free of passwords and personal data.","পরিচয় তথ্য প্রয়োজন নেই। রিপোর্টে পাসওয়ার্ড ও ব্যক্তিগত তথ্য রাখবেন না।"],footer:["Learn. Practice. Prove.","শিখুন। অনুশীলন করুন। প্রমাণ করুন।"]};
let draftChoice=null,lang="en",data=E.empty(),storageOK=true,current=null,answers=[],step=0,locked=false,finished=false,history=[],note="",workValues={};
try{localStorage.removeItem("praxisforge-language");const theme=localStorage.getItem("praxisforge-theme");document.documentElement.dataset.theme=["light","dark","night"].includes(theme)?theme:"light";const old=localStorage.getItem(KEY);if(old)data=E.normalize(JSON.parse(old));}catch{storageOK=false;$("notice").textContent="Progress could not be loaded. Export before replacing stored records.";}
const tr=(a,b)=>a, loc=x=>x.en,word=k=>tr(...T[k]),slabel=k=>loc(P.skills[k]),el=(tag,text="",cls="")=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;},add=(n,...c)=>{n.append(...c);return n;},btn=(label,fn,cls="")=>{const b=el("button",label,cls);b.type="button";b.onclick=fn;return b;},link=(label,href,cls="button")=>{const a=el("a",label,cls);a.href=href;return a;},metric=(v,k)=>add(el("div","","panel metric"),el("strong",String(v)),el("span",k)),notice=s=>{$("notice").textContent=s};
function save(next){const ids=new Set(M.filter(m=>qaTracks.has(m.department)).map(m=>m.id));realData=qaTracks.size?E.normalize({schema:1,attempts:next.attempts.filter(a=>!ids.has(a.id)).concat(realData.attempts.filter(a=>ids.has(a.id)))}):next;applyQA();try{localStorage.setItem(KEY,JSON.stringify(realData));storageOK=true;}catch{storageOK=false;notice(tr("Device storage unavailable; export before leaving.","স্থানীয় সংরক্ষণ অনুপলব্ধ; বের হওয়ার আগে রপ্তানি করুন।"));}}
function pref(k,v){try{localStorage.setItem(k,v)}catch{}}
function connectionLabel(){const n=$("connectionStatus");if(n)n.textContent=navigator.onLine?"Online learning":"Connection unavailable — reconnect to use cloud services";}
function updateThemeControl(){const themes=["light","dark","night"],names={light:"Light",dark:"Normal",night:"Warm Night"},theme=document.documentElement.dataset.theme;const next=themes[(themes.indexOf(theme)+1)%themes.length];const label="Current theme: "+names[theme]+". Switch to "+names[next];$("theme").setAttribute("aria-label",label);$("theme").title=label;$("theme").dataset.currentTheme=theme;}
function localize(){document.documentElement.lang=lang;document.querySelectorAll("[data-text]").forEach(n=>n.textContent=word(n.dataset.text));updateThemeControl();const f=$("filter").value,mode=$("mode").value,track=$("track").value,status=$("status").value;const option=(v,s)=>{const o=el("option",s);o.value=v;return o;};$("track").replaceChildren(option("",tr("All tracks","সব ট্র্যাক")),...Object.entries(P.departments).map(([id,d])=>option(id,loc(d.name))));$("track").value=track;$("filter").replaceChildren(option("",tr("All skills","সব দক্ষতা")),...Object.keys(P.skills).map(k=>option(k,slabel(k))));$("filter").value=f;$("mode").replaceChildren(option("",tr("Required practical work","আবশ্যিক ব্যবহারিক কাজ")),option("decision",tr("Optional knowledge checks","ঐচ্ছিক জ্ঞান যাচাই")),option("simulation",tr("Interactive simulations","ইন্টারেক্টিভ সিমুলেশন")),option("deliverable",tr("Practical deliverables","ব্যবহারিক ডেলিভারেবল")));$("mode").value=mode;$("status").replaceChildren(option("",tr("All progress","সব অগ্রগতি")),option("new",tr("Not attempted","চেষ্টা করা হয়নি")),option("retry",tr("Ready to retry","পুনরায় চেষ্টা করুন")),option("passed",tr("Mastered locally","স্থানীয়ভাবে আয়ত্ত")));$("status").value=status;connectionLabel();}
function overview(){
 const s=E.summary(data);
 $("metrics").replaceChildren(metric(Object.keys(P.departments).length,tr("Internship tracks","ইন্টার্নশিপ ট্র্যাক")),metric(s.total,tr("Available missions","উপলব্ধ মিশন")),metric(s.passed+"/"+s.total,tr("Mastered in local practice","স্থানীয় অনুশীলনে আয়ত্ত")));
 const next=M.find(m=>m.kind!=="decision"&&s.best.has(m.id)&&!s.best.get(m.id).passed)||M.find(m=>m.kind!=="decision"&&!s.best.has(m.id));
 $("nextMission").replaceChildren(add(el("div","","next-copy"),el("span",tr("PERSONAL LEARNING PATH","ব্যক্তিগত শিক্ষার পথ"),"eyebrow"),el("h2",next?loc(next.title):tr("All missions mastered in local practice","স্থানীয় অনুশীলনে সব মিশন আয়ত্ত")),el("p",next?(s.best.has(next.id)?tr("Retry to improve your recorded result.","রেকর্ডকৃত ফল উন্নত করতে আবার চেষ্টা করুন।"):tr("Recommended next unattempted case.","পরবর্তী অচেষ্টা কেস সুপারিশ।")):tr("Revisit cases to reinforce your skills.","দক্ষতা শক্তিশালী করতে কেস আবার দেখুন।"))),link(next?tr("Continue learning","শেখা চালিয়ে যান"):tr("Explore missions","মিশন দেখুন"),next?"#case/"+next.id:"#lab","button primary"));
 const cards=Object.entries(P.departments).map(([id,d])=>{
  const ms=M.filter(m=>m.department===id&&m.kind!=="decision"),passed=ms.filter(m=>s.best.get(m.id)?.passed).length,p=el("progress");
  p.max=ms.length;p.value=passed;p.setAttribute("aria-label",loc(d.name));
  const card=add(el("article","","panel department-card"),add(el("div","","dept-top"),el("span",d.icon,"dept-icon"),el("span",tr("TRACK ","ট্র্যাক ")+d.code,"eyebrow")),el("h3",loc(d.name)),el("p",loc(d.desc)),el("p",ms.length+" "+tr("missions · ","মিশন · ")+ms.filter(m=>m.kind==="simulation").length+" "+tr("project simulations","প্রজেক্ট সিমুলেশন"),"small"),p,el("p",passed+"/"+ms.length+" "+tr("mastered locally","স্থানীয় আয়ত্ত"),"small"),link(tr("Open internship →","ইন্টার্নশিপ খুলুন →"),"#curriculum/"+id,"button"));card.dataset.track=id;return card;
 });
 $("departments").replaceChildren(...cards);
}
function specialization(m){return m.subdomain||slabel(m.skill);}
function specializationOptions(){const select=$("subdomain"),current=select.value,track=$("track").value;const choices=[...new Set(M.filter(m=>!track||m.department===track).map(specialization))].sort((a,b)=>a.localeCompare(b));const first=el("option",tr("All specializations","সব বিশেষায়ন"));first.value="";select.replaceChildren(first,...choices.map(v=>{const o=el("option",v);o.value=v;return o;}));select.value=choices.includes(current)?current:"";}
function missionDashboard(found){const root=$("missionDashboard"),track=$("track").value;const title=add(el("div","","mission-dashboard-heading"),el("p",tr("WORKPLACE DIRECTORY","কর্মক্ষেত্র ডিরেক্টরি"),"eyebrow"),el("h2",tr("Choose the work that builds your skill","দক্ষতা গড়ার কাজ বেছে নিন")),el("p",tr("Explore the available tasks, not a locked sequence. Each activity opens directly.","উপলব্ধ কাজ সরাসরি খুলুন। বাধ্যতামূলক ক্রম নেই।"),"small"));const grid=el("div","","mission-dashboard-grid");for(const [kind,label,description] of [["simulation",tr("Guided labs","নির্দেশিত ল্যাব"),tr("Investigate and verify","তদন্ত ও যাচাই")],["deliverable",tr("Practical assignments","ব্যবহারিক কাজ"),tr("Analyze and produce evidence","বিশ্লেষণ ও প্রমাণ তৈরি")],["decision",tr("Knowledge checks","জ্ঞান যাচাই"),tr("Test your reasoning","যুক্তি যাচাই")]]){const n=found.filter(m=>m.kind===kind).length;grid.append(add(el("div","","mission-stat"),el("strong",String(n)),el("span",label),el("small",description)));}root.replaceChildren(title,grid,add(el("div","","actions"),link(tr("Open applied Project Studio","প্রয়োগভিত্তিক প্রজেক্ট স্টুডিও"),"src/projects.html"+(track?"#"+track:""),"button primary"),link(tr("Read field notes","জ্ঞান নোট পড়ুন"),"#resources"+(track?"/"+track:""),"button")));}
function list(){
 specializationOptions();
 const s=E.summary(data),q=$("search").value.trim().toLowerCase(),skill=$("filter").value,mode=$("mode").value,track=$("track").value,status=$("status").value;
 const subdomain=$("subdomain").value;const found=M.filter(m=>(!subdomain||specialization(m)===subdomain)&&(mode||m.kind!=="decision")&&(!track||m.department===track)&&(!skill||m.skill===skill)&&(!mode||m.kind===mode)&&(!status||(status==="new"&&!s.best.has(m.id))||(status==="retry"&&s.best.has(m.id)&&!s.best.get(m.id).passed)||(status==="passed"&&s.best.get(m.id)?.passed))&&[m.title.en,m.title.bn,m.brief.en,m.brief.bn,P.skills[m.skill].en,P.skills[m.skill].bn,specialization(m)].join(" ").toLowerCase().includes(q));
 const d=P.departments[track];$("trackBrief").replaceChildren();if(d){$("trackBrief").append(workplace(track,true));const ms=M.filter(m=>m.department===track),passed=ms.filter(m=>s.best.get(m.id)?.passed).length;const panel=add(el("div","","track-brief"),el("span",d.icon,"dept-icon"),add(el("div"),el("h2",loc(d.name)),el("p",loc(d.desc)),el("p",passed+"/"+ms.length+" "+tr("mastered locally","স্থানীয়ভাবে আয়ত্ত"),"small")));panel.dataset.track=track;$("trackBrief").append(panel);}
 missionDashboard(found);$("missionCount").textContent=found.length+" / "+M.length+" "+tr("missions","মিশন");
 const cards=found.slice().sort((a,b)=>Number(a.kind==="decision")-Number(b.kind==="decision")).map(m=>{const a=s.best.get(m.id);const card=add(el("article","","panel mission-card"),add(el("div","","mission-tags"),el("span",m.kind==="simulation"?tr("Project simulation","প্রজেক্ট সিমুলেশন"):m.kind==="deliverable"?tr("Practical deliverable","ব্যবহারিক ডেলিভারেবল"):tr("Optional knowledge check","ঐচ্ছিক জ্ঞান যাচাই"),"tag"),el("span",loc(P.departments[m.department].name),"tag")),el("h3",loc(m.title)),el("p",loc(m.brief)),el("p",specialization(m),"small"),el("p",a?tr("Best result: ","সেরা ফল: ")+a.score+"%":tr("Not attempted","চেষ্টা করা হয়নি"),a?.passed?"good small":"small"),link(m.kind==="deliverable"?tr("Open assignment →","কাজ খুলুন →"):m.kind==="simulation"?tr("Open lab →","ল্যাব খুলুন →"):tr("Practice questions →","প্রশ্ন অনুশীলন →"),"#case/"+m.id,"button primary"));card.dataset.track=m.department;return card;});
 $("missions").replaceChildren(...cards);if(!found.length)$("missions").append(el("p",tr("No matching missions. Change the filters.","মিল পাওয়া যায়নি। ফিল্টার বদলান।")));
}
function start(m){draftChoice=null;current=m;answers=[];step=0;locked=false;finished=false;history=[];note="";workValues={};renderCase();}
function result(m){const a=m.kind==="decision"?E.assess(m.id,answers):E.replay(m.id,history);const n=add(el("article","","panel"),el("h2",tr("Result: ","ফল: ")+a.score+"%"),el("p",a.passed?tr("Mastered in local practice.","স্থানীয় অনুশীলনে আয়ত্ত হয়েছে।"):tr("Review and retry to improve.","পর্যালোচনা করে আবার চেষ্টা করুন।"),a.passed?"good":"warn"));if(m.kind==="decision")m.steps.forEach((s,i)=>add(n,el("h3",tr("Task ","টাস্ক ")+(i+1)),el("p",tr("Your choice: ","আপনার পছন্দ: ")+loc(s.options[answers[i]])),el("p",loc(s.explanation),"feedback")));else add(n,el("p",tr("Goals reached: ","অর্জিত লক্ষ্য: ")+a.achieved+"/"+a.total),el("p",tr("Blocked actions: ","বাধাপ্রাপ্ত পদক্ষেপ: ")+a.mistakes),el("p",tr("Handoff note (self-authored; not independently assessed):","হস্তান্তর নোট (নিজের লেখা; স্বাধীনভাবে মূল্যায়িত নয়):")),el("p",note,"evidence"));return add(n,add(el("div","","actions"),btn(tr("Try again","আবার চেষ্টা"),()=>start(m)),link(tr("View skill passport","স্কিল পাসপোর্ট দেখুন"),"#passport","button primary"),link(tr("Next mission","পরবর্তী মিশন"),"#case/"+M[(M.indexOf(m)+1)%M.length].id)));}
function decision(m){const s=m.steps[step],n=add(el("article","","panel"),el("p",tr("Task ","টাস্ক ")+(step+1)+"/"+m.steps.length,"eyebrow")),p=el("progress");p.max=m.steps.length;p.value=step+Number(locked);n.append(p);const f=add(el("fieldset"),el("legend",loc(s.question)));s.options.forEach((o,i)=>{const x=el("input");x.type="radio";x.name="choice";x.value=String(i);x.checked=locked?answers[step]===i:draftChoice===i;x.onchange=()=>{draftChoice=i;};f.append(add(el("label","","choice"),x,document.createTextNode(loc(o))));});f.disabled=locked;n.append(f,el("p",tr("Practice mode · Hints are free and do not change your score. The guided explanation may reveal the answer.","অনুশীলন · ইঙ্গিত বিনামূল্যে এবং স্কোর পরিবর্তন করে না। নির্দেশিত ব্যাখ্যায় উত্তর প্রকাশ পেতে পারে।"),"small"));const feedback=el("div","","feedback");feedback.setAttribute("role","status");feedback.hidden=!locked;if(locked){feedback.append(el("strong",answers[step]===s.correct?tr("Correct decision","সঠিক সিদ্ধান্ত"):tr("Review this decision","এই সিদ্ধান্তটি পর্যালোচনা করুন")),el("p",tr("Your answer: ","আপনার উত্তর: ")+loc(s.options[answers[step]])),el("p",tr("Correct answer: ","সঠিক উত্তর: ")+loc(s.options[s.correct])),el("p",loc(s.explanation)),link(tr("Study related concepts","সম্পর্কিত ধারণা পড়ুন"),"#resources/"+m.department));n.append(feedback,btn(step===m.steps.length-1?tr("View result","ফল দেখুন"):tr("Continue to next task","পরবর্তী টাস্ক"),()=>{if(step===m.steps.length-1)finished=true;else{step++;locked=false;draftChoice=null;}renderCase();},"primary"));}else{const submit=btn(step===m.steps.length-1?tr("Submit assessment","মূল্যায়ন জমা"):tr("Submit decision","সিদ্ধান্ত জমা"),()=>{const x=f.querySelector("input:checked");if(!x){feedback.hidden=false;feedback.textContent=tr("Choose an answer first.","আগে উত্তর বেছে নিন।");return;}answers.push(Number(x.value));if(step===m.steps.length-1)save(E.record(data,m.id,answers));locked=true;renderCase();},"primary");n.append(add(el("div","","actions"),(()=>{let level=0;const hints=[loc(s.hint),loc(s.hint2||s.hint),loc(s.explanation)];const control=btn(tr("Show hint","ইঙ্গিত দেখুন"),()=>{feedback.hidden=false;feedback.replaceChildren(el("strong",tr("Hint ","ইঙ্গিত ")+(level+1)+"/3"),el("p",hints[level]));level++;control.textContent=level===1?tr("Next hint","পরবর্তী ইঙ্গিত"):level===2?tr("Reveal guided explanation","ব্যাখ্যা দেখুন"):tr("All hints shown","সব ইঙ্গিত দেখানো হয়েছে");control.disabled=level===3;});return control;})(),submit),feedback);}return n;}
function simulation(m){const r=E.replay(m.id,history),n=add(el("article","","panel"),el("h2",tr("Simulated console","সিমুলেটেড কনসোল")),el("p",tr("Goals reached: ","অর্জিত লক্ষ্য: ")+r.achieved+"/"+r.total+" · "+tr("Blocked actions: ","বাধাপ্রাপ্ত পদক্ষেপ: ")+r.mistakes));const p=el("progress");p.max=r.total;p.value=r.achieved;n.append(p);const log=add(el("div","","log"),el("p",loc(m.initial)));log.setAttribute("aria-live","polite");r.history.forEach((h,i)=>{const a=m.actions.find(a=>a.id===h.id);log.append(el("p",(i+1)+". "+loc(a.label)+" → "+loc(h.output),h.allowed?"good":"warn"));});n.append(log,commandLab(m,r));const actions=el("div","","actionList");for(const a of m.actions){const b=btn(loc(a.label),()=>{history.push(a.id);renderCase();});b.disabled=history.length>=40||(a.sets.length>0&&a.sets.every(k=>r.state.includes(k)));actions.append(b);}const accessible=el("details");accessible.open=true;accessible.append(el("summary",tr("Alternative action controls","বিকল্প পদক্ষেপ নিয়ন্ত্রণ")),actions);n.append(accessible);if(r.achieved===r.total){const label=el("label",tr("Write your own professional handoff: observations, action taken, verification and next steps (20–1500 characters, no secrets).","সংক্ষিপ্ত হস্তান্তর লিখুন (২০–১৫০০ অক্ষর, গোপন তথ্য নয়)।"));const ta=el("textarea");ta.id="handoffNote";ta.maxLength=1500;ta.value=note;ta.oninput=()=>note=ta.value;label.append(ta);reportEditor(ta);const msg=el("p","","warn");n.append(label,btn(tr("Submit simulation","সিমুলেশন জমা"),()=>{try{save(E.record(data,m.id,{actions:history,note}));finished=true;renderCase();}catch{msg.textContent=tr("Write a valid handoff note of at least 20 characters.","কমপক্ষে ২০ অক্ষরের বৈধ হস্তান্তর লিখুন।");}},"primary"),msg);}n.append(btn(tr("Restart investigation","তদন্ত আবার শুরু"),()=>start(m)));return n;}

function evidenceWorkbench(m){
 const n=add(el("section","","command-lab"),el("h3","Evidence analysis workspace"),el("p","Search the supplied records, select evidence for your investigation, and export your selection. All data are synthetic.","small"));
 const rows=m.evidence.en,search=el("input");search.type="search";search.placeholder="Filter evidence records";search.setAttribute("aria-label","Filter evidence records");const table=el("div","","workbench-rows"),selected=new Set(),status=el("p","","small");
 function paint(){table.replaceChildren();rows.forEach((v,i)=>{if(!v.toLowerCase().includes(search.value.toLowerCase()))return;const label=el("label","","evidence-row"),box=el("input");box.type="checkbox";box.checked=selected.has(i);box.onchange=()=>{if(box.checked)selected.add(i);else selected.delete(i);status.textContent=selected.size+" records selected";};label.append(box,el("span",v));table.append(label);});}
 search.oninput=paint;paint();status.textContent="0 records selected";
 const expr=el("input");expr.type="text";expr.maxLength=100;expr.placeholder="e.g. (240 + 80 - 95) / 5";expr.setAttribute("aria-label","Calculation expression");const calc=el("p","","small");calc.setAttribute("role","status");
 function calculate(){try{const tokens=expr.value.match(/\d+(?:\.\d+)?|[()+*/-]/g)||[];if(tokens.join("")!==expr.value.replace(/\s/g,"")||!tokens.length||tokens.length>80)throw Error();let i=0;function atom(){const t=tokens[i++];if(t==="("){const v=sum();if(tokens[i++]!==")")throw Error();return v;}if(t==="-")return -atom();if(!/^\d+(?:\.\d+)?$/.test(t||""))throw Error();return Number(t);}function product(){let v=atom();while(tokens[i]==="*"||tokens[i]==="/"){const op=tokens[i++],b=atom();v=op==="*"?v*b:v/b;}return v;}function sum(){let v=product();while(tokens[i]==="+"||tokens[i]==="-"){const op=tokens[i++],b=product();v=op==="+"?v+b:v-b;}return v;}const v=sum();if(i!==tokens.length||!Number.isFinite(v))throw Error();calc.textContent="Result: "+Number(v.toPrecision(12));}catch{calc.textContent="Invalid calculation. Use numbers, parentheses and arithmetic operators.";}}
 n.append(search,table,status,btn("Export selected evidence",()=>{if(!selected.size){status.textContent="Select at least one evidence record.";return;}download(m.id+"-evidence.txt",[...selected].sort((a,b)=>a-b).map(i=>rows[i]).join("\n"),"text/plain");}),el("h3","Calculation scratchpad"),expr,btn("Calculate",calculate),calc);return n;
}

function work(m){const n=add(el("article","","panel"),el("h2",m.workbench?"Professional workbench":tr("Practical deliverable","ব্যবহারিক ডেলিভারেবল")),el("p",tr("Use the supplied evidence to complete each field. Numeric answers must be calculated; no answer is preselected.","প্রদত্ত প্রমাণ দিয়ে প্রতিটি ঘর পূরণ করুন। সংখ্যা গণনা করুন; কোনো উত্তর আগে নির্বাচিত নয়।")));
if(m.workbench)n.append(evidenceWorkbench(m));if(m.subdomain)n.append(el("p",m.subdomain,"tag"),el("p","Written submissions are assessed for length, vocabulary diversity and required evidence references, not professional prose quality. Review your tone, accuracy and confidentiality before submitting.","small"));const form=el("div","","work-form"),inputs=new Map();for(const f of m.fields){const label=el("label",loc(f.label)+(f.unit?" ("+f.unit+")":""));let input;if(f.type==="number"){input=el("input");input.type="number";input.step="any";input.value=workValues[f.id]??"";}else if(f.type==="report"){input=el("textarea");input.maxLength=4000;input.rows=7;input.value=workValues[f.id]??"";input.placeholder="Write an original professional response using the supplied evidence (minimum 45 words).";}else if(f.type==="text"){input=el("input");input.type="text";input.maxLength=200;input.autocomplete="off";input.value=workValues[f.id]??"";}else{input=el("select");const blank=el("option",tr("Choose…","বাছুন…"));blank.value="";input.append(blank);for(const o of f.options){const op=el("option",loc(o.label));op.value=o.value;input.append(op);}input.value=workValues[f.id]??"";}input.id="work-"+f.id;input.oninput=()=>workValues[f.id]=input.value;inputs.set(f.id,input);label.append(input);if(f.type==="text"||f.type==="number"||f.type==="report")typingGuard(input);form.append(label);}
const feedback=el("p","","warn");feedback.setAttribute("role","status");n.append(form,btn(m.workbench?"Validate and submit work":tr("Submit deliverable","ডেলিভারেবল জমা"),()=>{try{const values={};for(const f of m.fields){const value=inputs.get(f.id).value;if(value==="")throw Error("Empty field");values[f.id]=f.type==="number"?Number(value):value;}const r=E.assessWork(m.id,values);save(E.record(data,m.id,values));workValues=values;finished=true;renderCase();}catch{feedback.textContent=tr("Complete every field with a valid answer.","প্রতিটি ঘরে বৈধ উত্তর দিন।");}},"primary"),feedback);return n;}
function workResult(m){const r=E.assessWork(m.id,workValues),n=add(el("article","","panel"),el("h2",tr("Result: ","ফল: ")+r.score+"%"),el("p",r.correct+"/"+r.total+" "+tr("fields correct","ঘর সঠিক"),r.passed?"good":"warn"));for(const f of m.fields){const row=r.fields.find(x=>x.id===f.id),display=v=>f.type==="choice"?loc(f.options.find(o=>o.value===v).label):String(v);n.append(el("h3",loc(f.label)),el("p",tr("Your submission: ","আপনার জমা: ")+display(workValues[f.id]),row.correct?"good":"warn"));if(!row.correct)n.append(el("p",f.type==="report"?"Review the minimum word count and evidence coverage. Required references: "+f.expected.join(", "):tr("Expected: ","প্রত্যাশিত: ")+display(f.expected),"feedback"));}n.append(el("p",loc(m.explanation),"feedback"),add(el("div","","actions"),btn(tr("Try again","আবার চেষ্টা"),()=>start(m)),link(tr("View skill passport","স্কিল পাসপোর্ট দেখুন"),"#passport","button primary")));return n;}

const deskTools={
it:["Service desk / ticket register","Ticket number","Affected device and impact","Diagnostics and observed evidence","Resolution and verification"],
cyber:["SOC / incident register","Incident reference","Alert scope and affected asset","Evidence and confidence limits","Authorized response and escalation"],
ops:["Procurement / exception register","Purchase reference","Order and receipt discrepancy","Reconciliation evidence","Approval and next action"],
analytics:["Analytics / working notebook","Analysis reference","Dataset and exclusions","Calculation and validation","Result and limitations"],
software:["QA / defect tracker","Defect reference","Environment and expected behavior","Observed behavior and reproduction","Release recommendation"],
comms:["Customer desk / correspondence","Case reference","Customer concern","Confirmed facts and owner","Draft response and next update"],
finance:["Accounts / reconciliation desk","Ledger reference","Opening balance and transactions","Adjustments and verification","Closing balance and exceptions"],
research:["Research / field notebook","Study reference","Research question and sample","Analysis and uncertainty","Conclusion and next investigation"]
};
function desk(m){
 const fields=deskTools[m.department],key="praxisforge-desk-"+m.id;let draft={};try{draft=JSON.parse(localStorage.getItem(key)||"{}")||{}}catch{}
 const n=add(el("article","","panel workstation"),el("p",tr("WORK PRODUCT / PRIVATE DRAFT","কাজের নথি / ব্যক্তিগত খসড়া"),"eyebrow"),el("h2",fields[0]),el("p",tr("Create a professional work record using the supplied evidence. This notebook is saved separately on this device; its prose is not automatically graded.","প্রদত্ত প্রমাণ ব্যবহার করে পেশাদার নথি লিখুন। খসড়া এই ডিভাইসে আলাদাভাবে সংরক্ষিত; লেখা স্বয়ংক্রিয়ভাবে মূল্যায়িত নয়।"),"small"));
 const status=el("p","","small");status.setAttribute("role","status");const controls=[];
 for(let i=1;i<fields.length;i++){const label=el("label",fields[i]),ta=el(i===1?"input":"textarea");if(i===1)ta.type="text";ta.maxLength=i===1?100:3000;ta.value=typeof draft[i]==="string"?draft[i]:"";label.append(ta);reportEditor(ta);controls.push(ta);ta.oninput=()=>{draft[i]=ta.value;try{localStorage.setItem(key,JSON.stringify(draft));status.textContent=tr("Draft saved on this device.","খসড়া এই ডিভাইসে সংরক্ষিত।")}catch{status.textContent=tr("Storage unavailable; export your draft.","সংরক্ষণ অনুপলব্ধ; খসড়া রপ্তানি করুন।")}};n.append(label);}
 const exportBtn=btn(tr("Export work record","কাজের নথি রপ্তানি"),()=>{if(controls.some(x=>!x.value.trim())){status.textContent=tr("Complete every section before exporting.","রপ্তানির আগে সব অংশ পূরণ করুন।");return;}download(m.id+"-work-record.txt",["PRAXISFORGE — SIMULATED WORK PRODUCT",m.title.en,"Self-authored; not independently assessed.",...controls.map((x,i)=>fields[i+1]+":\n"+x.value.trim())].join("\n\n"),"text/plain");},"primary");
 n.append(exportBtn,status);return n;
}

function renderCase(){const m=current;if(!m)return;const left=add(el("article","","panel"),el("span",slabel(m.skill),"tag"),el("h2",tr("Case briefing","কেস বিবরণ")),el("p",loc(m.brief)),el("h3",tr("Evidence supplied","প্রদত্ত প্রমাণ")),el("pre",m.kind!=="simulation"?loc(m.evidence).join("\n"):loc(m.initial),"evidence"),el("h3",tr("Learning objective","শিক্ষার লক্ষ্য")),el("p",m.kind==="deliverable"?tr("Produce a correct structured work submission using the evidence.","প্রমাণ থেকে সঠিক কাঠামোবদ্ধ কাজ জমা দিন।"):m.kind==="decision"?tr("Use evidence to choose safe, appropriate next steps and explain the reasoning.","প্রমাণ ব্যবহার করে নিরাপদ উপযুক্ত পদক্ষেপ বাছুন এবং কারণ বুঝুন।"):tr("Complete the ordered investigation, recovery or response, verification and evidence handoff. Blocked actions reduce the score; retry to improve.","সঠিক ক্রমে তদন্ত, পুনরুদ্ধার বা প্রতিক্রিয়া, যাচাই ও প্রমাণ হস্তান্তর করুন। ভুল পদক্ষেপ স্কোর কমায়; আবার চেষ্টা করুন।")),el("p",word("labIntro"),"small"));$("caseContent").replaceChildren(workplace(m.department,true),protectionMark(m),el("p",tr("ASSIGNED WORK ORDER","বরাদ্দকৃত কাজ")+" / "+m.id.toUpperCase(),"eyebrow"),el("h1",loc(m.title)),add(el("div","","caseLayout"),left,m.kind==="deliverable"?(finished?workResult(m):work(m)):finished?result(m):m.kind==="decision"?decision(m):simulation(m)));if(m.kind!=="decision")$("caseContent").append(desk(m));if(m.kind==="simulation"||m.kind==="deliverable")$("caseContent").append(add(el("article","","panel project-studio-entry"),el("p","APPLIED PROJECT / NEXT LEVEL","eyebrow"),el("h2",tr("Turn this skill into a workplace deliverable","দক্ষতাকে কর্মক্ষেত্রের কাজে রূপ দিন")),el("p",tr("Investigate multiple source records, calculate operational results and export your own professional work product.","একাধিক উৎস রেকর্ড তদন্ত করুন, ফল গণনা করুন এবং নিজের পেশাদার কাজ রপ্তানি করুন।")),link(tr("Open domain project studio","বিভাগের প্রজেক্ট স্টুডিও খুলুন"),"src/projects.html#"+m.department,"button primary")));if(finished){const award=E.credential(data,m.department);$("caseContent").append(certificatePanel(m.department));if(award.eligible){const banner=add(el("article","","panel certificate-ready"),el("h2","Internship certificate unlocked"),el("p","All required assignments submitted · "+award.average.toFixed(1)+"% overall"),link("Open certificate & download","#certificates/"+m.department,"button primary"));$("caseContent").insertBefore(banner,$("caseContent").children[3]);}}}


// Shared printable certificate layout; all displayed fields are escaped.
globalThis.PF_CERTIFICATE_SVG=async({name,dept,date,id,test=false,verificationUrl,artwork=null})=>{ const esc=x=>String(x).replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[k]));
 const size=name.length>55?30:name.length>32?43:58;
 const competencies={it:"Technical troubleshooting · Network configuration · Service desk operations",cyber:"Incident triage · Evidence analysis · Vulnerability review · Response planning",ops:"Process analysis · Operational controls · Record reconciliation",analytics:"Data preparation · Quantitative analysis · Business reporting",software:"Defect investigation · Software testing · Quality assurance",comms:"Professional writing · Requirements clarification · Stakeholder communication",finance:"Financial calculations · Record reconciliation · Budget interpretation",research:"Evidence evaluation · Research design · Analytical reasoning"};
 const trackTitle=dept==="technical"?"Technical Foundations":P.departments[dept].name.en.replace(/(^|\s)[a-z]/g,x=>x.toUpperCase());
 let qrMarkup="";try{const q=globalThis.qrcode(0,"M");q.addData(verificationUrl);q.make();const count=q.getModuleCount(),step=150/(count+8);let d="";for(let y=0;y<count;y++)for(let x=0;x<count;x++)if(q.isDark(y,x))d+="M"+(x+4)+" "+(y+4)+"h1v1h-1z";qrMarkup='<g id="certificate-qr" transform="translate(1250 748)"><rect width="150" height="150" fill="#fff"/><g transform="scale('+step+')"><path d="'+d+'" fill="#161b1b"/></g></g>';}catch{throw Error("QR generation unavailable");}const safeId=esc(id),nameSize=name.length>65?25:name.length>45?34:name.length>30?46:58;
 const heading="CERTIFICATE OF PRACTICAL INTERNSHIP COMPLETION";
 const response=await fetch("assets/pok-certificate-background.jpg",{cache:"force-cache"});if(!response.ok)throw Error("Certificate artwork could not be loaded. Please retry online.");const art=await response.blob();if(art.size<10000||art.size>4000000||!/^image\/(jpeg|png|webp)$/.test(art.type))throw Error("Certificate artwork is unavailable.");const uri=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(art);});if(typeof uri!=="string"||!/^data:image\/(jpeg|png|webp);base64,/.test(uri))throw Error("Certificate artwork could not be embedded.");const backgroundMarkup='<image id="official-certificate-artwork" href="'+uri+'" width="1600" height="1238" preserveAspectRatio="xMidYMid meet"/>';
 const title1=test?"CERTIFICATE WORKFLOW":dept==="technical"?"CERTIFICATE OF TECHNICAL":"CERTIFICATE OF PRACTICAL";
 const title2=test?"VALIDATION":dept==="technical"?"ASSESSMENT COMPLETION":"INTERNSHIP COMPLETION";
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1238" viewBox="0 0 1600 1238">'+backgroundMarkup+'<g text-anchor="middle" fill="#22272d">'+"<g id=\"praxisforge-official-logo\" transform=\"translate(762 57) scale(.395)\"><defs><linearGradient id=\"pfLogoBase\" x2=\"1\" y2=\"1\"><stop stop-color=\"#326b55\"/><stop offset=\".48\" stop-color=\"#163d32\"/><stop offset=\"1\" stop-color=\"#081f19\"/></linearGradient><linearGradient id=\"pfLogoMetal\" x2=\".9\" y2=\"1\"><stop stop-color=\"#fff3cb\"/><stop offset=\".3\" stop-color=\"#d8aa68\"/><stop offset=\".65\" stop-color=\"#96532c\"/><stop offset=\"1\" stop-color=\"#f4cc91\"/></linearGradient><linearGradient id=\"pfLogoPeak\" x2=\".7\" y2=\"1\"><stop stop-color=\"#f1fac8\"/><stop offset=\"1\" stop-color=\"#8da65b\"/></linearGradient></defs><rect x=\"5\" y=\"9\" width=\"182\" height=\"178\" rx=\"42\" fill=\"#081c16\"/><rect x=\"5\" y=\"3\" width=\"182\" height=\"178\" rx=\"42\" fill=\"url(#pfLogoBase)\" stroke=\"#82a38e\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"91\" r=\"72\" fill=\"none\" stroke=\"#0b241a\" stroke-width=\"7\"/><circle cx=\"96\" cy=\"87\" r=\"72\" fill=\"none\" stroke=\"url(#pfLogoMetal)\" stroke-width=\"4\"/><path d=\"M29 131 88 35 112 73 82 120 119 98 160 131 160 141 29 141Z\" fill=\"#081e15\"/><path d=\"M29 131 88 35 112 73 82 120 119 98 160 131Z\" fill=\"url(#pfLogoPeak)\"/><path d=\"M88 35 112 73 82 120 96 79Z\" fill=\"#598447\"/><path d=\"M96 121 128 65 163 131 152 140 96 131Z\" fill=\"#63381f\"/><path d=\"M96 121 128 65 163 131Z\" fill=\"url(#pfLogoMetal)\"/><path d=\"M128 65 163 131 143 118Z\" fill=\"#a76a3d\"/><path d=\"M48 143h96\" stroke=\"#0b2119\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M48 139h96\" stroke=\"url(#pfLogoMetal)\" stroke-width=\"3\" stroke-linecap=\"round\"/></g>"+'<text x="800" y="194" font-family="Georgia,serif" font-size="53" font-weight="bold"><tspan fill="#163d32">Praxis</tspan><tspan fill="#985127">Forge</tspan></text><text x="800" y="220" font-family="Arial,sans-serif" font-size="13" letter-spacing="3">THE PRACTICAL LEARNING PLATFORM</text><path d="M415 237H1185" stroke="#ad8050"/><text x="800" y="290" font-family="Georgia,serif" font-weight="bold" font-size="42">'+title1+'</text><text x="800" y="339" font-family="Georgia,serif" font-weight="bold" font-size="39">'+title2+'</text><text x="800" y="387" font-family="Georgia,serif" font-size="23" font-style="italic">Presented to</text><text x="800" y="451" font-family="Georgia,serif" font-size="'+nameSize+'" font-weight="bold">'+esc(name)+'</text><path d="M340 470H1260" stroke="#ad8050"/><text x="800" y="507" font-family="Georgia,serif" font-size="22">'+(test?"for demonstrating the PraxisForge certificate delivery and verification workflow in":dept==="technical"?"in recognition of successful completion of the PraxisForge assessment in":"in recognition of the successful completion of the PraxisForge practical internship in")+'</text><path d="M245 536H1355L1380 567L1355 598H245L220 567Z" fill="#163d32" stroke="#ad8050" stroke-width="2"/><text x="800" y="580" fill="#fffdf5" font-family="Georgia,serif" font-weight="bold" font-size="'+(trackTitle.length>45?30:36)+'">'+esc(trackTitle)+'</text><text x="800" y="635" font-family="Georgia,serif" font-size="22">'+(test?"This demonstration exercises structured workplace assessments, credential generation and verification.":dept==="technical"?"Through ten scenario-based questions, the recipient achieved the required standard":"Through structured workplace simulations, practical assignments and competency-based evaluation,")+'</text><text x="800" y="666" font-family="Georgia,serif" font-size="22">'+(test?"It does not confer an earned professional qualification.":dept==="technical"?"in troubleshooting, safe access practices and evidence-led technical support.":"the recipient demonstrated applied knowledge, analytical judgement and professional readiness.")+'</text><text x="800" y="707" fill="#78502a" font-family="Arial,sans-serif" font-size="14" font-weight="bold" letter-spacing="2">'+(test?"COMPETENCIES IN THE VALIDATED WORKFLOW":"ASSESSED PRACTICAL COMPETENCIES")+'</text><text x="800" y="736" font-family="Arial,sans-serif" font-size="18">'+esc(dept==="technical"?"Troubleshooting · Account safety · Backup and recovery · Documentation":competencies[dept]||"Evidence-based workplace practice")+'</text><g transform="translate(280 750) scale(.58)" fill="none" stroke="#22272d" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path id="academy-signature" d="M0 55C28 12 58 -9 70 4C78 16 29 78 39 67L100 7C118 -9 105 16 87 48C76 65 71 81 86 65L120 24C135 13 128 40 113 54C102 65 108 73 123 58C139 35 152 29 153 40C152 50 132 67 145 67L169 42C178 32 184 37 177 48L164 65L194 35C202 31 203 43 196 52C190 64 207 66 220 48C232 33 245 35 239 47C228 67 201 90 178 107C159 121 147 109 161 97C195 65 246 61 282 50C304 43 320 35 326 40C333 45 310 67 296 62M242 50L257 29M259 23L261 20M235 79C283 66 334 69 365 63C390 58 388 75 360 90"/></g><path d="M245 818H690" stroke="#ad8050"/><text x="467" y="845" font-family="Georgia,serif" font-size="24" font-weight="bold">Mongwoiching Marma</text><text x="467" y="868" font-family="Arial,sans-serif" font-size="16">Founder &amp; Academy Director</text><g font-family="Arial,sans-serif"><text x="1000" y="762" font-size="13" letter-spacing="2">'+(test?"VALIDATION DATE":"COMPLETION DATE")+'</text><text x="1000" y="789" font-size="22">'+esc(date)+'</text><path d="M820 804H1180" stroke="#ad8050"/><text x="1000" y="825" font-size="13" letter-spacing="2">CREDENTIAL REFERENCE</text><text x="1000" y="848" font-size="15">'+safeId+'</text></g><text x="800" y="883" font-family="Georgia,serif" font-size="16" font-style="italic">Practical Learning · Real-World Skills Development</text></g>'+qrMarkup+'</svg>';
return svg;};

function certificatePanel(dept,source=data,test=qaTracks.has(dept)){
 const s=E.summary(source), award=E.credential(source,dept), ms=award.required, passed=award.submitted, eligible=award.eligible;
 const n=add(el("article","","panel pf-award"),el("p","PRAXISFORGE / COMPLETION AWARD","eyebrow"),el("h2",loc(P.departments[dept].name)),el("p",passed.length+"/"+ms.length+" "+tr("required assignments submitted","আবশ্যিক কাজ জমা")+" · "+award.average.toFixed(1)+"% "+tr("overall score","সামগ্রিক স্কোর")));
 n.dataset.track=dept;n.dataset.eligible=String(eligible);n.append(el("p",eligible?"Certificate unlocked — ready to generate and download.":award.missing.length?"Certificate locked — "+award.missing.length+" required assignments remaining.":"All assignments submitted. Improve your average to 90% to unlock the certificate.",eligible?"good":"small"));const meter=el("progress");meter.max=ms.length||1;meter.value=passed.length;meter.setAttribute("aria-label","Required assignments submitted");n.append(meter);if(!eligible){const checklist=el("details","","award-checklist");checklist.append(el("summary","View missing assignments and improvement opportunities"));for(const m of award.missing)checklist.append(add(el("p"),link(m.title.en,"#case/"+m.id),el("span"," — Not submitted","small")));for(const item of award.review)checklist.append(add(el("p"),link(item.mission.title.en,"#case/"+item.mission.id),el("span"," — "+item.score+"%","small")));n.append(checklist);n.append(el("p",tr("Submit every required lab and deliverable and achieve at least 90% average across the full track. Missing submissions count as zero. Knowledge checks are optional.","সার্টিফিকেট পেতে সব আবশ্যিক কাজ জমা দিন এবং গড়ে অন্তত ৯০% অর্জন করুন। অনুপস্থিত কাজের স্কোর শূন্য। জ্ঞান যাচাই ঐচ্ছিক।")),link(tr("Continue internship","ইন্টার্নশিপ চালিয়ে যান"),"#curriculum/"+dept,"button"));return n;}
 const label=el("label",tr("Learner name for certificate","সার্টিফিকেটের জন্য শিক্ষার্থীর নাম")), input=el("input");input.type="text";input.maxLength=100;input.autocomplete="name";input.required=true;try{input.value=globalThis.PF_ACCOUNT_NAME?.()||localStorage.getItem("praxisforge-certificate-name")||""}catch{}label.append(input);
 const msg=el("p","","small");msg.setAttribute("role","status");const output=el("div");
 async function issue(){
 const latest=E.credential(source,dept);if(!latest.eligible){msg.textContent="Eligibility changed. Refresh your Skill Passport.";return;}
 const name=input.value.trim().replace(/\s+/g," ");if(name.length<2||name.length>100){msg.textContent=tr("Enter your full name (2–100 characters).","পূর্ণ নাম লিখুন (২–১০০ অক্ষর)।");return;}
 if(!test)pref("praxisforge-certificate-name",name);
 const date=passed.map(m=>s.best.get(m.id).date).sort().at(-1).slice(0,10);
 const record={schema:"praxisforge-credential-1",issuer:"PraxisForge",authority:"Mongwoiching Marma — Founder & Academy Director",testOnly:test,learner:name,track:dept,completionDate:date,average:latest.average,assignments:latest.required.map(m=>({id:m.id,score:E.summary(source).best.get(m.id).score})),verification:test?"Synthetic QA fixture; not evidence of learner completion.":"Platform-assessed practical internship; browser-generated identifier, not independently verified."};let id;try{const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(record)));id="PF-"+Array.from(new Uint8Array(digest).slice(0,10),v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();}catch{msg.textContent="Certificate requires a secure browser context (HTTPS).";return;}if(test)id="PF-TEST-"+id.slice(3);record.reference=id;record.credentialId=id;
 const verificationUrl="https://tahdaikhhui.github.io/PraxisForge/verify.html?id="+encodeURIComponent(id);record.verificationUrl=verificationUrl;let svg;try{svg=await globalThis.PF_CERTIFICATE_SVG({name,dept,date,id,test,verificationUrl});}catch(e){msg.textContent=e.message;return;}
 const blob=new Blob([svg],{type:"image/svg+xml"}),url=URL.createObjectURL(blob),img=el("img");img.alt="PraxisForge certificate for "+name;img.src=url;img.width=1600;img.height=1238;img.className="pf-certificate-preview";img.onload=()=>URL.revokeObjectURL(url);
 output.replaceChildren(img,add(el("div","","actions"),btn(tr("Download certificate (SVG)","সার্টিফিকেট ডাউনলোড (SVG)"),()=>download(id+".svg",svg,"image/svg+xml"),"primary"),btn("Download credential record (JSON)",()=>download(id+".json",JSON.stringify(record,null,2),"application/json")),btn(tr("Print / Save PDF","প্রিন্ট / PDF সংরক্ষণ"),()=>{const frame=window.open("","_blank");if(!frame){msg.textContent=tr("Allow pop-ups to print, or download the SVG.","প্রিন্ট করতে পপ-আপ অনুমতি দিন।");return;}frame.opener=null;const doc=frame.document;doc.title=id;const picture=doc.createElement("img");picture.alt=img.alt;picture.width=1000;const u=URL.createObjectURL(blob);picture.onload=()=>{frame.focus();frame.print();URL.revokeObjectURL(u);};picture.src=u;doc.body.append(picture); })));
 msg.textContent="Certificate generated. Scan the QR code or use the credential reference to check its status.";
 }
 if(test)n.append(el("p","Founder workflow validation — this does not award a learner qualification.","small"));n.append(label,btn(tr("Generate my certificate","আমার সার্টিফিকেট তৈরি করুন"),issue,"primary"),msg,output);return n;
}

// Synthetic QA evidence stays in memory, never in the real progress snapshot.
let qaTracks=new Set(),realData=data;
function fixtureFor(dept){if(!["cyber","analytics"].includes(dept))throw Error("Unknown QA track");let fixture=E.empty();for(const m of M.filter(m=>m.department===dept)){let payload;if(m.kind==="decision")payload=m.steps.map(s=>s.correct);else if(m.kind==="simulation"){const state=new Set(),actions=[];for(let i=0;i<40&&!m.goals.every(g=>state.has(g));i++){const action=m.actions.find(a=>a.requires.every(k=>state.has(k))&&a.sets.some(k=>!state.has(k)));if(!action)throw Error("QA simulation cannot reach all goals: "+m.id);actions.push(action.id);action.sets.forEach(k=>state.add(k));}payload={actions,note:"Synthetic QA handoff for certificate download testing only. This is not a learner submission."};}else payload=Object.fromEntries(m.fields.map(f=>[f.id,f.type==="report"?f.expected.join(" ")+" "+Array.from({length:50},(_,i)=>"evidence"+i).join(" "):f.expected]));fixture=E.record(fixture,m.id,payload);}const s=E.summary(fixture);if(s.passed!==M.filter(m=>m.department===dept).length||!E.credential(fixture,dept).eligible||E.credential(fixture,dept).average!==100)throw Error("QA fixture failed assessment verification");return fixture;}
function applyQA(){let attempts=[...realData.attempts];for(const dept of qaTracks){const ids=new Set(M.filter(m=>m.department===dept).map(m=>m.id));attempts=attempts.filter(a=>!ids.has(a.id)).concat(fixtureFor(dept).attempts);}data=E.normalize({schema:1,attempts});}
if(location.hostname==="localhost"||location.hostname==="127.0.0.1")globalThis.PF_CERTIFICATE_TEST=dept=>certificatePanel(dept,fixtureFor(dept),true);

globalThis.PF_SET_QA_TRACKS=tracks=>{const next=new Set((location.hostname==="localhost"||location.hostname==="127.0.0.1"?tracks:[]).filter(t=>["cyber","analytics"].includes(t)));if([...next].join()!==[...qaTracks].join()){qaTracks=next;applyQA();route();}};
globalThis.PF_PROGRESS_METRICS=()=>Object.entries(P.departments).map(([dept,d])=>{const a=E.credential(data,dept),all=M.filter(m=>m.department===dept),s=E.summary(data);return {dept,name:d.name.en,submitted:a.submitted.length,required:a.required.length,mastered:all.filter(m=>s.best.get(m.id)?.passed).length,total:all.length,completion:Math.round(100*a.submitted.length/Math.max(1,a.required.length)),average:a.average,eligible:a.eligible,test:qaTracks.has(dept)};});
function passport(){const s=E.summary(data),left=add(el("article","","panel"),el("h2",tr("Competency progress","দক্ষতার অগ্রগতি"))),right=add(el("article","","panel"),el("h2",tr("Mission evidence","মিশনের প্রমাণ")));for(const [k,v] of Object.entries(s.skills)){const p=el("progress");p.max=v.total;p.value=v.passed;left.append(el("h3",slabel(k)+" — "+v.passed+"/"+v.total),p);}for(const [id,a] of s.best){const m=M.find(x=>x.id===id);right.append(el("h3",loc(m.title)+" · "+a.score+"%"),el("p",a.date.slice(0,10)+" · "+tr("Locally assessed","স্থানীয় মূল্যায়ন"),"small"));if(m.kind==="deliverable")right.append(el("p",tr("Structured deliverable: ","কাঠামোবদ্ধ ডেলিভারেবল: ")+a.correct+"/"+a.total+" "+tr("fields correct","ঘর সঠিক"),"small"));if(m.kind==="simulation")right.append(el("p",tr("Self-authored handoff: ","নিজের লেখা হস্তান্তর: ")+a.note,"evidence"));}if(!s.best.size)right.append(el("p",tr("Complete a mission to begin.","শুরু করতে একটি মিশন শেষ করুন।")));$("passportContent").replaceChildren(add(el("article","","panel certificate-ready"),el("h2","Internship certificates"),el("p","Claim available certificates or review outstanding requirements for every internship."),link("Open certificate centre","#certificates","button primary")),add(el("div","","grid three"),metric(s.total,tr("Available","উপলব্ধ")),metric(s.attempted,tr("Attempted","চেষ্টা")),metric(s.passed,tr("Mastered in practice","অনুশীলনে আয়ত্ত"))),add(el("div","","grid two"),left,right)),$("passportContent").append(add(el("section","","pf-awards"),el("h2",tr("Internship certificates","ইন্টার্নশিপ সার্টিফিকেট")),...Object.keys(P.departments).sort((a,b)=>Number(E.credential(data,b).eligible)-Number(E.credential(data,a).eligible)).map(dept=>certificatePanel(dept))));}
function download(name,body,mime){const a=el("a"),url=URL.createObjectURL(new Blob([body],{type:mime}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$("backup").onclick=()=>download("praxisforge-progress.json",JSON.stringify(realData,null,2),"application/json");
$("portfolio").onclick=()=>{const s=E.summary(data);const rows=["PRAXISFORGE — LOCAL PRACTICE PORTFOLIO","Not an independently verified credential.","Locally assessed decisions, simulated actions and structured deliverables. Handoff notes are self-authored, not scored.",new Date().toISOString(),"Mastered: "+s.passed+"/"+s.total];for(const [id,a] of s.best){const m=M.find(x=>x.id===id);rows.push(m.title.en+": "+a.score+"% — "+a.date);if(m.kind==="deliverable"){rows.push("Structured deliverable: "+a.correct+"/"+a.total+" correct");for(const f of m.fields)rows.push(f.label.en+": "+(f.type==="choice"?f.options.find(o=>o.value===a.values[f.id]).label.en:a.values[f.id]));}if(m.kind==="simulation")rows.push("Self-authored handoff: "+a.note);}download("praxisforge-portfolio.txt",rows.join("\n"),"text/plain");};
$("restore").onchange=async e=>{const f=e.target.files[0];try{if(!f)return;if(f.size>1024*1024)throw Error("File too large");const d=E.normalize(JSON.parse(await f.text()));if(confirm(tr("Replace local progress? Back up first.","স্থানীয় অগ্রগতি বদলাবেন? আগে ব্যাকআপ নিন।"))){save(d);passport();notice(storageOK?tr("Progress restored; scores recalculated.","অগ্রগতি পুনরুদ্ধার; স্কোর পুনর্গণনা হয়েছে।"):tr("Restored in memory only.","শুধু মেমরিতে পুনরুদ্ধার।"));}}catch{notice(tr("Invalid progress file; existing data retained.","অবৈধ অগ্রগতি ফাইল; আগের তথ্য রাখা হয়েছে।"));}finally{e.target.value="";}};

const workplaces={
  "it": {
    "company": "Babbage Meridian Systems",
    "person": "Ada Vale",
    "role": "Junior IT Support Engineer",
    "team": "Digital Infrastructure & Service Desk",
    "mentor": "Charles Orion, Service Desk Lead",
    "quote": "Restore the service, protect the user, and leave evidence that the fix worked.",
    "context": "A fictional technology company operating employee workstations, internal applications and network services. Your role is the first line of support, not unrestricted system administration.",
    "duties": [
      "Receive, prioritize and document incidents based on business impact and urgency.",
      "Diagnose endpoint, printer, connectivity, DNS, storage and account-access issues using evidence.",
      "Apply approved reversible fixes, verify the original service with the user and update the ticket.",
      "Maintain asset records and communicate outages, recurring issues and escalation status."
    ],
    "policy": [
      "Verify identity before account recovery; never request or store passwords.",
      "Use least privilege, approved software and documented change authorization.",
      "Protect user files; obtain approval before destructive or shared-infrastructure changes.",
      "Escalate suspected compromise, major outages or unresolved faults to the appropriate specialist."
    ],
    "deliver": "Incident ticket, diagnostic evidence, authorized remediation, verification and handoff."
  },
  "cyber": {
    "company": "Hypatia Sentinel Nexus",
    "person": "Aurelia Nyx",
    "role": "Junior Cybersecurity Analyst",
    "team": "Security Operations Centre",
    "mentor": "Cassian Vega, Incident Response Lead",
    "quote": "Evidence first. Authorization always. Attribution only when supported.",
    "context": "A fictional security operations team monitoring synthetic enterprise alerts and access records. Your work supports defensive investigation and authorized containment.",
    "duties": [
      "Review alerts, correlate event timestamps and identify affected accounts or assets.",
      "Distinguish false positives, suspected compromise and confirmed incidents.",
      "Preserve relevant event references, document confidence limits and route containment requests.",
      "Verify approved containment, maintain an incident timeline and report unresolved questions."
    ],
    "policy": [
      "Investigate only assigned simulated assets and never target external systems.",
      "Do not open suspicious links, delete logs or expose sensitive information.",
      "Obtain incident-lead authorization for containment and privilege changes.",
      "Escalate serious incidents immediately; do not claim attacker identity without evidence."
    ],
    "deliver": "Triage record, scoped evidence, response decision, verification and escalation."
  },
  "ops": {
    "company": "Silkroad Atlas Industries",
    "person": "Leona Atlas",
    "role": "Operations Assistant",
    "team": "Procurement & Supply Chain",
    "mentor": "Marco Solis, Operations Manager",
    "quote": "A reliable operation is built on accurate records, clear ownership and accountable decisions.",
    "context": "A fictional distribution company coordinating suppliers, inventory and internal purchasing. Your work keeps goods, records and approvals aligned.",
    "duties": [
      "Reconcile purchase orders, accepted receipts, invoices and inventory movements.",
      "Identify shortages, duplicate invoices, delivery delays and outstanding approvals.",
      "Coordinate approved contingency plans, owners and handover deadlines.",
      "Maintain auditable exception records and communicate operational impact."
    ],
    "policy": [
      "Never alter source documents to hide discrepancies.",
      "Respect purchasing authority and segregation of approval duties.",
      "Use approved suppliers and protect commercial records.",
      "Hold unsupported payments or stock adjustments pending review."
    ],
    "deliver": "Reconciliation, exception register, approval trail and shift handover."
  },
  "analytics": {
    "company": "Al-Khwarizmi Nova Analytics",
    "person": "Mira Kepler",
    "role": "Junior Data Analyst",
    "team": "Business Intelligence",
    "mentor": "Emmy Quill, Analytics Lead",
    "quote": "A number is useful only when its definition, denominator and limitations are understood.",
    "context": "A fictional analytics consultancy producing operational reports from synthetic transaction and customer datasets.",
    "duties": [
      "Inspect datasets for missing values, duplicate identifiers and inconsistent definitions.",
      "Calculate KPIs using documented inclusion rules and appropriate denominators.",
      "Validate joins, totals and report consistency before publication.",
      "Communicate trends, assumptions and uncertainty in reproducible analysis records."
    ],
    "policy": [
      "Use only approved datasets; minimize personal information.",
      "Never fabricate values, silently remove inconvenient records or inflate metrics.",
      "Preserve original data and document transformations.",
      "Escalate unresolved discrepancies before publishing business decisions."
    ],
    "deliver": "Cleaned-data methodology, calculations, validation evidence and analytical report."
  },
  "software": {
    "company": "Turing Forge Labs",
    "person": "Linus Aster",
    "role": "Junior QA Engineer",
    "team": "Product Engineering & Quality",
    "mentor": "Grace Vector, QA Lead",
    "quote": "A release is ready when evidence supports it, not when a deadline demands it.",
    "context": "A fictional software product company maintaining customer-facing applications. Your work detects defects and supports evidence-based release decisions.",
    "duties": [
      "Translate requirements into reproducible test fixtures and acceptance criteria.",
      "Reproduce defects, record expected versus observed behavior and isolate conditions.",
      "Verify simulated fixes with positive, negative, boundary and accessibility tests.",
      "Document regression evidence and advise whether release gates should remain closed."
    ],
    "policy": [
      "Use synthetic test data and approved environments only.",
      "Never deploy unreviewed changes or suppress failed tests.",
      "Protect credentials and source code; follow defect reporting procedures.",
      "Escalate security, data-loss and accessibility defects through the release owner."
    ],
    "deliver": "Defect report, reproduction steps, test matrix, regression evidence and release recommendation."
  },
  "comms": {
    "company": "Agora Helios Services",
    "person": "Sofia Echo",
    "role": "Client Support Associate",
    "team": "Customer Experience & Service Operations",
    "mentor": "Cicero Dawn, Service Manager",
    "quote": "Clarity, accuracy and ownership matter more than an impressive promise.",
    "context": "A fictional customer service organization handling billing questions, service interruptions and escalated requests.",
    "duties": [
      "Acknowledge customer concerns and establish the verified facts of each case.",
      "Record service impact, responsible owner, deadlines and update commitments.",
      "Draft professional messages that distinguish known facts from uncertainty.",
      "Escalate unresolved cases, privacy requests and disputes to authorized teams."
    ],
    "policy": [
      "Verify identity before sharing account information.",
      "Never promise unapproved refunds, fixes or resolution times.",
      "Use respectful language and preserve contact history.",
      "Follow privacy requirements and escalation ownership; report abusive or unsafe situations."
    ],
    "deliver": "Case record, factual customer response, escalation owner and next update checkpoint."
  },
  "finance": {
    "company": "Medici Aurora Finance",
    "person": "Luca Orion",
    "role": "Finance Operations Assistant",
    "team": "Accounting & Internal Controls",
    "mentor": "Amara Ledger, Finance Controller",
    "quote": "Every balance must be traceable to evidence; every exception must remain visible.",
    "context": "A fictional finance operations department maintaining payment records, cash ledgers and departmental budgets.",
    "duties": [
      "Reconcile ledgers against bank statements and supporting transactions.",
      "Calculate expense, budget and receivable variances using documented evidence.",
      "Identify duplicate payments, unsupported claims and overdue items.",
      "Prepare exception reports and route financial decisions for authorized approval."
    ],
    "policy": [
      "Maintain separation of preparation, review and approval.",
      "Never invent balancing entries, alter receipts or bypass payment controls.",
      "Treat financial and customer data as confidential.",
      "Escalate unexplained differences, suspected fraud and unsupported transactions."
    ],
    "deliver": "Reconciliation worksheet, variance analysis, evidence references and approval status."
  },
  "research": {
    "company": "Alexandria Horizon Institute",
    "person": "Iona Faraday",
    "role": "Research Assistant",
    "team": "Experimental Design & Evaluation",
    "mentor": "Elias Curie, Research Supervisor",
    "quote": "A finding earns credibility through transparent methods, uncertainty and independent verification.",
    "context": "A fictional research institute studying learning interventions using synthetic participant data and controlled experimental protocols.",
    "duties": [
      "Define research questions, measurable outcomes and comparison conditions.",
      "Audit sample composition, baseline differences, missing outcomes and data provenance.",
      "Calculate descriptive outcomes and distinguish observations from causal claims.",
      "Document protocols, limitations, reproducibility and proposed replication."
    ],
    "policy": [
      "Respect informed consent and confidentiality; use only approved synthetic records.",
      "Never fabricate observations, conceal attrition or selectively report outcomes.",
      "Preserve protocols and record deviations transparently.",
      "Escalate ethical concerns and unsupported claims to the research supervisor."
    ],
    "deliver": "Research notebook, analysis, methodological limitations and reproducible report."
  }
};
function workplace(dept,compact=false){
 const w=workplaces[dept];if(!w)return el("div");
 const n=el("article","","panel workplace role-brief");n.dataset.track=dept;
 const head=add(el("div","","role-banner"),el("p","DAY 01 / FICTIONAL EMPLOYER","eyebrow"),el("h2",w.company),el("p",w.role+" · "+w.team,"role-title"),el("p",w.person+" / New intern · Reports to "+w.mentor,"role-person"));
 const quote=el("blockquote",w.quote,"role-quote");
 n.append(head,quote);
 const detail=el("details","","role-detail");detail.open=!compact;detail.append(el("summary","Professional role handbook / responsibilities and code of conduct"));
 const section=(title,items)=>add(el("section","","role-section"),el("h3",title),add(el("ul"),...items.map(x=>el("li",x))));
 detail.append(el("p",w.context),section("What this job actually does",w.duties),section("Company policy & professional code of conduct",w.policy),section("Required work product",[w.deliver]),section("Universal training rules",["All companies, staff identities and evidence are fictional; this is simulated training, not employment.","Use only authorized actions within the platform. Do not access real systems or submit personal information.","Write original reports, acknowledge uncertainty, communicate respectfully and escalate beyond your authority."]),section("Suggested internship schedule",["Weeks 1–2: onboarding and guided practice.","Weeks 3–6: independent labs and evidence analysis.","Weeks 7–10: project documentation, retries and review. Suggested pace only; duration is not verified."]));
 n.append(detail);return n;
}

// Assessment integrity is a deterrent, not a trusted security boundary.
function typingGuard(input){
 input.classList.add("typed-answer");input.autocomplete="off";input.spellcheck=false;input.setAttribute("autocorrect","off");input.setAttribute("autocapitalize","off");
 const status=el("span","","small integrity-status");status.setAttribute("role","status");input.parentElement.append(status);
 let accommodation=false;
 function reject(e){if(accommodation)return;e.preventDefault();status.textContent="Clipboard insertion and drag/drop are disabled. Type your own response.";}
 input.addEventListener("paste",reject);input.addEventListener("drop",reject);
 input.addEventListener("beforeinput",e=>{if(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop"].includes(e.inputType))reject(e);});
 const toggle=btn("Accessibility: allow assisted input",()=>{accommodation=!accommodation;toggle.setAttribute("aria-pressed",String(accommodation));toggle.textContent=accommodation?"Disable assisted input":"Accessibility: allow assisted input";status.textContent=accommodation?"Assisted input enabled for this field. Submit your own work.":"";});toggle.className="integrity-access";toggle.setAttribute("aria-pressed","false");input.parentElement.append(toggle);
}
function reportEditor(ta){typingGuard(ta);}
const captureSession=(()=>{const a=new Uint8Array(8);crypto.getRandomValues(a);return Array.from(a,v=>v.toString(16).padStart(2,"0")).join("").toUpperCase();})();
function protectionMark(m){
 const n=el("div","","integrity-banner");n.append(el("strong","Original work required"),el("p","Training material • PraxisForge • "+m.id+" • Session "+captureSession,"small"),el("p","PROTECTED LEARNING MATERIAL — Unauthorized copying and redistribution are prohibited. All assessment responses must be your own original work.","integrity-warning"),el("p","Screenshot and camera capture cannot be reliably prevented by a website.","small"));return n;
}

// Site-wide content-copy deterrence. Editable controls and explicit exports remain available.
function editableTarget(e){return e.target instanceof Element&&!!e.target.closest("input,textarea,select,[contenteditable=true]");}
function protectedCopy(e){if(editableTarget(e))return; e.preventDefault();notice("PraxisForge learning materials are protected from ordinary copying. Use authorized downloads for your own work.");}
document.addEventListener("copy",protectedCopy,true);
document.addEventListener("cut",protectedCopy,true);
document.addEventListener("dragstart",e=>{if(!editableTarget(e))e.preventDefault();},true);
document.addEventListener("contextmenu",e=>{if(!editableTarget(e)&&e.target instanceof Element&&e.target.closest("main,header,footer"))e.preventDefault();},true);
document.addEventListener("selectstart",e=>{if(!editableTarget(e)&&e.target instanceof Element&&e.target.closest("main,header,footer"))e.preventDefault();},true);
function commandLab(m,r){
 const n=add(el("section","","command-lab"),el("p",tr("WORKSTATION / SAFE SIMULATION","ওয়ার্কস্টেশন / নিরাপদ সিমুলেশন"),"eyebrow"),el("h3",tr("Execute a lab command","ল্যাব কমান্ড চালান")),el("p",tr("Type an action identifier from the command reference. Commands change only this synthetic scenario; this is not an operating-system shell.","কমান্ড রেফারেন্স থেকে অ্যাকশন আইডি লিখুন। কমান্ড শুধু এই কৃত্রিম দৃশ্য বদলায়; এটি আসল অপারেটিং সিস্টেম নয়।"),"small"));
 const ref=el("details");ref.append(el("summary",tr("Command reference","কমান্ড রেফারেন্স")),el("pre",m.actions.map(a=>a.id+" — "+loc(a.label)).join("\n"),"evidence"));const label=el("label",tr("Command","কমান্ড")),input=el("input");input.type="text";input.autocomplete="off";input.spellcheck=false;input.maxLength=100;input.placeholder="forge> ";label.append(input);const msg=el("p","","small");msg.setAttribute("role","status");const run=()=>{const id=input.value.trim().toLowerCase(),a=m.actions.find(x=>x.id===id);if(!a){msg.textContent=tr("Unknown command. Consult the reference.","অজানা কমান্ড। রেফারেন্স দেখুন।");return;}if(history.length>=40||(a.sets.length>0&&a.sets.every(k=>r.state.includes(k)))){msg.textContent=tr("Action already completed or session limit reached.","পদক্ষেপ সম্পন্ন অথবা সীমা পূর্ণ।");return;}history.push(a.id);renderCase();};input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();run();}};n.append(ref,label,btn(tr("Run command","কমান্ড চালান"),run,"primary"),msg);return n;
}

function curriculum(id){
const root=$("curriculumContent"),s=E.summary(data);
if(!Object.prototype.hasOwnProperty.call(P.guides,id||"")){
root.replaceChildren(add(el("div","","grid two"),...Object.entries(P.guides).map(([k,g])=>{const d=P.departments[k],n=add(el("article","","panel department-card"),el("span",d.icon,"dept-icon"),el("h2",loc(d.name)),el("p",loc(g.intro)),link(tr("Read field guide →","নির্দেশিকা পড়ুন →"),"#curriculum/"+k));n.dataset.track=k;return n;})));return;}
const g=P.guides[id],d=P.departments[id],ms=M.filter(m=>m.department===id),passed=ms.filter(m=>s.best.get(m.id)?.passed).length;
const head=add(el("article","","guide-head"),el("span",d.icon,"dept-icon"),add(el("div"),el("p",tr("TRAINING ROLE","প্রশিক্ষণের ভূমিকা"),"eyebrow"),el("h2",loc(g.role)),el("p",loc(g.intro)),el("p",passed+"/"+ms.length+" "+tr("missions mastered in local practice","মিশন স্থানীয়ভাবে আয়ত্ত"),"small")));head.dataset.track=id;
const objectives=add(el("ol","","objective-list"),...g.objectives.map(o=>el("li",loc(o))));
const learning=add(el("article","","panel guide-reading"),el("p",tr("01 / FIELD GUIDE","০১ / নির্দেশিকা"),"eyebrow"),el("h2",tr("Learning objectives","শিক্ষার লক্ষ্য")),objectives,el("h2",tr("Worked example","সমাধানসহ উদাহরণ")),el("p",loc(g.example)),el("h2",tr("Professional work product","পেশাদার কাজের ফল")),el("p",loc(g.artifact)),el("p",tr("All tasks are synthetic educational practice, not real employment or accredited internships.","সব কাজ কৃত্রিম শিক্ষা অনুশীলন, প্রকৃত চাকরি বা স্বীকৃত ইন্টার্নশিপ নয়।"),"small"));
const path=add(el("article","","panel guide-path"),el("p",tr("02 / YOUR PRACTICE PATH","০২ / অনুশীলনের পথ"),"eyebrow"),el("h2",tr("From knowledge to evidence","জ্ঞান থেকে প্রমাণ")));
for(const [kind,en,bn] of [["simulation","01 / Required workplace labs","০১ / আবশ্যিক কর্মক্ষেত্র ল্যাব"],["deliverable","02 / Required practical deliverables","০২ / আবশ্যিক ব্যবহারিক কাজ"],["decision","03 / Optional knowledge checks","০৩ / ঐচ্ছিক জ্ঞান যাচাই"]]){
const group=ms.filter(m=>m.kind===kind);path.append(el("h3",tr(en,bn)));for(const m of group){const a=s.best.get(m.id);path.append(add(el("div","","path-row"),add(el("div"),el("strong",loc(m.title)),el("p",a?tr("Best result: ","সেরা ফল: ")+a.score+"%":tr("Not attempted","চেষ্টা করা হয়নি"),a?.passed?"good small":"small")),link(tr("Open","খুলুন"),"#case/"+m.id)));}}
const specialties=add(el("section","","panel specialization-directory"),el("h2",tr("Explore specializations","বিশেষায়ন দেখুন")),el("p",tr("Open any specialization directly to see its available tasks.","উপলব্ধ কাজ দেখতে সরাসরি বিশেষায়ন খুলুন।")));const sg=el("div","","specialization-grid");for(const name of [...new Set(ms.filter(m=>m.kind!=="decision").map(specialization))].sort()){const count=ms.filter(m=>m.kind!=="decision"&&specialization(m)===name).length;sg.append(add(el("a","","specialization-link"),el("strong",name),el("small",count+" "+tr("practical tasks","ব্যবহারিক কাজ"))));sg.lastChild.href="#lab/"+id+"/"+encodeURIComponent(name);}specialties.append(sg);
root.replaceChildren(link(tr("← All curricula","← সব পাঠক্রম"),"#curriculum"),workplace(id),head,specialties,link(tr("Open applied workplace project","ব্যবহারিক কর্মক্ষেত্র প্রজেক্ট খুলুন"),"src/projects.html#"+id,"button primary"),link(tr("Explore domain knowledge notes","বিভাগের জ্ঞান নোট পড়ুন"),"#resources/"+id,"button primary"),learningBridge(id),add(el("div","","guide-layout"),learning,path),link(tr("Browse this track in the mission library","মিশন লাইব্রেরিতে ট্র্যাক দেখুন"),"#lab/"+id),certificatePanel(id));
}

const HUB="https://tahdaikhhui.github.io/Tohkkhui-Learning-Hub/";
const hubDomain={it:"cs-fundamentals",cyber:"cybersecurity",software:"programming",analytics:"data-science",ops:"systems-thinking",finance:"tech-startup",comms:"tech-startup",research:"systems-thinking"};
function hubLibrary(dept){return HUB+(hubDomain[dept]?"?domain="+encodeURIComponent(hubDomain[dept]):"")+"#library";}
const studyMap={it:"Computer Science, Cloud & DevOps, System Design",cyber:"Cybersecurity, Computer Science",software:"Programming, Web Development, System Design",analytics:"Data Science, Machine Learning",ops:"Systems Thinking, Entrepreneurship",finance:"Systems Thinking, Entrepreneurship (supplemental; not accounting training)",comms:"Entrepreneurship, Systems Thinking (supplemental; not communication training)",research:"Data Science, Computer Science, Systems Thinking"};
function learningBridge(dept){
 const n=add(el("article","","panel knowledge-bridge"),el("p","TOHKHHUI × PRAXISFORGE / LEARNING BRIDGE","eyebrow"),el("h2","Build knowledge before applying it"),el("p",dept?"Suggested learning areas: "+studyMap[dept]:"Explore the companion open learning ecosystem. Study foundations, recall concepts and apply them to your workplace assignments."),add(el("div","","actions"),link("Explore free resource library ↗",hubLibrary(dept),"button primary"),link("Structured learning pathways ↗",HUB+"#paths"),link("Study studio ↗",HUB+"#study-studio")));n.append(el("p","Companion website opens in this tab. Learning progress is separate. External resource availability and terms may vary.","small"));return n;
}
function knowledgeLibrary(dept){
 const notes=globalThis.PF_LIBRARY||[],root=el("section","","pf-library"),title=el("div","","pf-library-title"),controls=el("div","","pf-library-controls"),result=el("div","","pf-library-results"),count=el("p","","small");
 title.append(el("p","PRAXISFORGE / KNOWLEDGE LIBRARY","eyebrow"),el("h2",tr("Professional field notes","পেশাগত জ্ঞানভান্ডার")),el("p",tr("Search practical concepts, worked examples and field guides. Each note links to its apprenticeship.","ব্যবহারিক ধারণা, উদাহরণ ও নির্দেশিকা খুঁজুন। প্রতিটি নোট সংশ্লিষ্ট শিক্ষানবিশ পাঠক্রমের সঙ্গে যুক্ত।")));
 const search=el("input"),filter=el("select"),level=el("select");search.type="search";search.id="pfLibrarySearch";search.maxLength=120;search.placeholder=tr("Search concepts or examples","ধারণা বা উদাহরণ খুঁজুন");filter.id="pfLibraryTrack";level.id="pfLibraryLevel";
 function option(value,label){const n=el("option",label);n.value=value;return n;}
 filter.append(option("",tr("All domains","সব বিভাগ")),...Object.entries(P.departments).map(([id,d])=>option(id,loc(d.name))));filter.value=P.departments[dept]?dept:"";
 level.append(option("",tr("All levels","সব স্তর")),option("Foundation",tr("Foundation","ভিত্তি")),option("Applied",tr("Applied","প্রয়োগ")));
 function labeled(text,input){const n=el("label");n.append(el("span",text),input);return n;}
 controls.append(labeled(tr("Search library","লাইব্রেরি খুঁজুন"),search),labeled(tr("Domain","বিভাগ"),filter),labeled(tr("Level","স্তর"),level),btn(tr("Clear","মুছুন"),()=>{search.value="";filter.value="";level.value="";render();search.focus();}));
 count.setAttribute("role","status");
 let visibleNotes=[];
 function render(){
 const terms=search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
 const selected=notes.filter(n=>(!filter.value||n.department===filter.value)&&(!level.value||n.level===level.value)&&terms.every(t=>[n.title.en,n.title.bn,n.body.en,n.body.bn,n.example.en,n.example.bn,P.departments[n.department].name.en,P.departments[n.department].name.bn].join(" ").toLocaleLowerCase().includes(t)));
 visibleNotes=selected;
 count.textContent=selected.length+" / "+notes.length+" "+tr("original field notes","মৌলিক জ্ঞান নোট");
 result.replaceChildren(...selected.map(n=>{const card=el("article","","panel pf-library-card");card.dataset.track=n.department;card.append(el("p",loc(P.departments[n.department].name)+" / "+(n.level==="Foundation"?tr("Foundation","ভিত্তি"):tr("Applied","প্রয়োগ")),"eyebrow"),el("h3",loc(n.title)),el("p",loc(n.body)),add(el("div","","pf-worked"),el("strong",tr("Worked example","সমাধানসহ উদাহরণ")),el("p",loc(n.example))),add(el("div","","actions"),link(tr("Field guide","নির্দেশিকা"),"#curriculum/"+n.department,"button"),link(tr("Practice missions","অনুশীলন"),"#lab/"+n.department,"button")));const sources=globalThis.PF_LIBRARY_SOURCES?.[n.department]||[];if(sources.length){const details=el("details","","pf-note-sources");details.append(el("summary",tr("Further reading (external)","অতিরিক্ত পাঠ (বহিরাগত)")),el("p",tr("Supplemental domain resources; not independent verification of this note.","বিভাগের অতিরিক্ত উৎস; এই নোটের স্বাধীন যাচাই নয়।"),"small"));for(const [label,url] of sources){const a=link(label,url);a.target="_blank";a.rel="noopener noreferrer";details.append(add(el("p"),a));}card.append(details);}return card;}));
 if(!selected.length)result.append(el("p",tr("No matching notes. Try another term or clear filters.","কোনো নোট মেলেনি। অন্য শব্দ ব্যবহার করুন বা ফিল্টার মুছুন।"),"panel"));
 }
 search.addEventListener("input",render);filter.addEventListener("change",render);level.addEventListener("change",render);
 const pack=btn(tr("Download displayed notes (.txt)","দেখানো নোট ডাউনলোড করুন (.txt)"),()=>{if(!visibleNotes.length){count.textContent=tr("No notes available to download.","ডাউনলোডের জন্য নোট নেই।");return;}const lines=[tr("PraxisForge professional field notes","PraxisForge পেশাগত জ্ঞান নোট"),tr("Original educational practice material. External references require internet access.","মৌলিক শিক্ষা অনুশীলনের উপকরণ। বহিরাগত উৎসের জন্য ইন্টারনেট প্রয়োজন।"),""];for(const n of visibleNotes){lines.push(loc(n.title),loc(P.departments[n.department].name)+" / "+n.level,loc(n.body),tr("Worked example: ","সমাধানসহ উদাহরণ: ")+loc(n.example),...(globalThis.PF_LIBRARY_SOURCES?.[n.department]||[]).map(([title,url])=>title+" — "+url),"");}download("PraxisForge-field-notes.txt",lines.join("\n"),"text/plain;charset=utf-8");});
 root.append(title,controls,add(el("div","","actions"),pack),count,result);render();return root;
}
function resources(dept){
 const n=$("resourceContent");n.replaceChildren(knowledgeLibrary(dept),learningBridge(),add(el("div","","grid two"),...Object.entries(P.departments).map(([id,d])=>{const q=add(el("article","","panel resource-track"),el("span",d.icon,"dept-icon"),el("h2",d.name.en),el("p",studyMap[id]),link("Find resources ↗",hubLibrary(id)),link("Return to internship","#curriculum/"+id));q.dataset.track=id;return q;})));
}

function certificates(id){const root=$("certificateContent");const tracks=Object.keys(P.departments);const selected=tracks.includes(id)?[id]:tracks.sort((a,b)=>Number(E.credential(data,b).eligible)-Number(E.credential(data,a).eligible));root.replaceChildren(link("← Skill passport","#passport"),...(selected.length===1?[link("All internship certificates","#certificates")]:[]),...selected.map(dept=>certificatePanel(dept)));}
let lastRoute="";
function route(){const status=$("qaTrackNotice");if(status){status.hidden=!qaTracks.size;status.textContent=qaTracks.size?"QA TEST MODE — synthetic Cybersecurity results are displayed for testing, not genuine learner achievements.":"";}const [view,id,subroute]=(location.hash.slice(1)||"home").split("/"),m=M.find(x=>x.id===id),v=view==="case"&&m?"case":["home","curriculum","lab","passport","resources","certificates"].includes(view)?view:"home";document.querySelectorAll(".view").forEach(n=>n.hidden=n.id!==v);document.querySelectorAll("nav a").forEach(a=>a.hash==="#"+(v==="case"?"lab":v==="certificates"?"passport":v)?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));if(v==="home")overview();if(v==="curriculum")curriculum(id);if(v==="lab"){if(lastRoute!==location.hash){$("track").value=id&&P.departments[id]?id:"";$("search").value="";$("filter").value="";$("mode").value="";$("status").value="";$("subdomain").value="";specializationOptions();if(subroute){try{$("subdomain").value=decodeURIComponent(subroute);}catch{}}}list();}if(v==="passport")passport();if(v==="certificates")certificates(id);if(v==="resources")resources(id);if(v==="case"){document.querySelector("#case > a").href="#curriculum/"+m.department;if(current?.id!==m.id)start(m);else renderCase();}lastRoute=location.hash;}
$("theme").onclick=()=>{const themes=["light","dark","night"],current=document.documentElement.dataset.theme,theme=themes[(themes.indexOf(current)+1)%themes.length];document.documentElement.dataset.theme=theme;pref("praxisforge-theme",theme);updateThemeControl();};$("restoreButton").onclick=()=>$("restore").click();$("printPassport").onclick=()=>window.print();$("clearFilters").onclick=()=>{for(const id of ["search","filter","mode","track","status","subdomain"])$(id).value="";list();$("search").focus();};["search","filter","mode","track","status","subdomain"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",list));document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();$("main").focus();$("main").scrollIntoView({block:"start"});});window.addEventListener("hashchange",()=>{route();$("main").focus({preventScroll:true});window.scrollTo(0,0);});localize();route();
window.addEventListener("online",connectionLabel);window.addEventListener("offline",connectionLabel);
if("serviceWorker" in navigator){navigator.serviceWorker.getRegistrations().then(async regs=>{const scope=new URL("./",location.href).href;for(const reg of regs)if(reg.scope===scope)await reg.unregister();}).catch(()=>{});}if("caches" in window)caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("praxisforge-shell-")).map(k=>caches.delete(k)))).catch(()=>{});
})();