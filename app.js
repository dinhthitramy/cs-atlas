"use strict";
const $ = id => document.getElementById(id);
let language = "en";
try {
 const savedLanguage = localStorage.getItem("cs-atlas-language");
 if (savedLanguage === "vi") language = "vi";
} catch {}
let modules = curriculumByLanguage[language];
function t(english) {
 return language === "vi" ? vietnameseUI[english] ?? english : english;
}
const staticLabels = Array.from(document.querySelectorAll("[data-copy]"), el => [el, el.textContent]);
const accessibleLabels = Array.from(document.querySelectorAll("[aria-label]"), el => [el, el.getAttribute("aria-label")]);
function updateLanguageLabels() {
 document.documentElement.lang = language;
 document.title = t("CS Atlas · Learning roadmap");
 for (const [el, label] of staticLabels) el.textContent = t(label);
 for (const [el, label] of accessibleLabels) el.setAttribute("aria-label", t(label));
 for (const select of document.querySelectorAll(".language")) select.value = language;
 for (const button of document.querySelectorAll(".theme-toggle")) button.title = t("Dark mode");
 document.querySelector("a[download]").href = language === "vi" ? "LEARNING_GUIDE.vi.md" : "LEARNING_GUIDE.md";
}
function changeLanguage(next) {
 const dialog = $("detail");
 const scrollTop = dialog.scrollTop;
 const panels = Array.from(dialog.querySelectorAll("details"), panel => panel.open);
 language = next;
 modules = curriculumByLanguage[next];
 try { localStorage.setItem("cs-atlas-language", next); } catch {}
 updateLanguageLabels();
 render();
 if (dialog.open) {
   showDetail(current);
   dialog.querySelectorAll("details").forEach((panel, index) => panel.open = panels[index]);
   dialog.scrollTop = scrollTop;
 }
}
for (const select of document.querySelectorAll(".language")) {
 select.addEventListener("change", () => changeLanguage(select.value));
}
updateLanguageLabels();
const stages = ["Foundation","Core","Applied","Advanced"];
const stageGoals = ["Learn how computers represent information, write your first program, and check a mathematical argument.","Follow data through algorithms, memory, networks, and databases.","Put the pieces together. Build, test, deploy, and monitor an app.","Choose a research or development topic, build a prototype, and test it."];
const colors = [["#e1f1e4","#327a59","#afcfb9"],["#e1edf9","#416e99","#b4cbe1"],["#fff0d6","#93641e","#dfcba5"],["#eee7fa","#73539d","#ccbada"]];
const iconPaths = {
 sprout:'<path d="M12 21v-8M12 15C4 16 3 9 3 7c6-1 10 2 9 8Zm0-4c-1-6 3-9 9-9 0 6-3 10-9 9Z"/>',
 layers:'<path d="m2 8 10-5 10 5-10 5Zm0 5 10 5 10-5M2 18l10 5 10-5"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m-3 8h3M19 8h3m-3 8h3"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 math:'<path d="M18 4H6l8 8-8 8h12"/>', tree:'<path d="M12 7v5H5v5m7-5h7v5"/><rect x="9" y="2" width="6" height="5"/><rect x="2" y="17" width="6" height="5"/><rect x="16" y="17" width="6" height="5"/>',
 net:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v13c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
 cloud:'<path d="M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13-1 6 6 0 0 1 0 11Z"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m16 7-2 7-7 3 3-7Z"/>'};
const icons=["chip","code","math","tree","layers","net","db","code","cloud","compass"];
function icon(k){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+iconPaths[k]+'</svg>'}
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
function chipArt(){
 const pt=(x,y,z)=>[220+(x-y)*.91,74+(x+y)*.45+z].join(",");
 const square=(r,z)=>[[-r,-r],[r,-r],[r,r],[-r,r]].map(([x,y])=>pt(x,y,z)).join(" ");
 let art="";
 for(let n=-54;n<=54;n+=12)for(let side of [-1,1]){
   const p=[[side*76,n],[side*98,n],[side*113,n+12],[side*(127+Math.abs(n)/3),n+12]].map(([x,y])=>pt(x,y,43));
   art+='<polyline points="'+p.join(" ")+'" fill="none" stroke="#58987f" stroke-width="1.2"/><circle cx="'+p[3].split(",")[0]+'" cy="'+p[3].split(",")[1]+'" r="2.3" fill="#a2d8a6"/>';
 }
 for(let [z,r,fill] of [[49,80,"#245343"],[42,80,"#34735a"],[32,69,"#183e35"],[22,69,"#3e7d60"],[12,60,"#123a30"],[5,60,"#8abf8b"],[-5,60,"#b1dea2"]]){
 art+='<polygon points="'+square(r,z)+'" fill="'+fill+'" stroke="#9bce9b" stroke-width="1.3"/>';
 }
 for(let i=-42;i<=42;i+=12){art+='<polyline points="'+[pt(i,-46,-5),pt(i,46,-5)].join(" ")+'" stroke="#73a876" stroke-width=".8"/><polyline points="'+[pt(-46,i,-5),pt(46,i,-5)].join(" ")+'" stroke="#73a876" stroke-width=".8"/>'}
 art+='<polygon points="'+square(23,-6)+'" fill="#224d3e"/><text x="220" y="72" text-anchor="middle" transform="matrix(1 .49 -.95 .48 68 -72)" fill="#c2ebad" font-family="monospace" font-size="17">CPU</text>';
 $("chip").innerHTML=art;
}
chipArt();
const states = ["Not started","In progress","Needs review","Completed","Mastered"];
let track="A",filter=-1,zoom=1,current=null,progress={};
try{const saved=JSON.parse(localStorage.getItem("cs-atlas-v1")||"{}");track=saved.track==="B"?"B":"A";// Older versions saved the displayed status in Vietnamese.
 const previousStates = ["Chưa học","Đang học","Cần ôn tập","Hoàn thành","Đã thành thạo"];
 for (const [key, value] of Object.entries(saved.progress || {})) {
   const index = previousStates.indexOf(value);
   progress[key] = index >= 0 ? states[index] : states.includes(value) ? value : states[0];
 }}catch{}
function save(){try{localStorage.setItem("cs-atlas-v1",JSON.stringify({track,progress}))}catch{$("tracknote").textContent+=" "+t("Your browser can save progress only for this session.")}}
const status=m=>progress[track+"-"+m.id]||states[0];
const code=id=>"M"+String(id).padStart(2,"0");
const esc=text=>String(text).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const category=m=>m.stage===3?"adv":status(m)==="Needs review"||track==="B"&&m.id<=4&&!states.slice(3).includes(status(m))?"rev":"req";
const catName={adv:"Advanced",rev:"Needs review",req:"Required"};
function render(){
 document.querySelectorAll("[data-track]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.track===track));
 $("filters").innerHTML=["Overview",...stages].map((s,i)=>'<button data-filter="'+(i-1)+'" aria-pressed="'+(i-1===filter)+'">'+t(s)+'</button>').join("");
 const complete=modules.filter(m=>states.slice(3).includes(status(m))).length;
 $("count").textContent=complete+" / 10 "+t("completed");$("bar").style.width=complete*10+"%";
 $("tracknote").textContent=(filter>=0?t(stageGoals[filter])+" ":"")+t(track==="B"?"Try the assessment first. Select “Mastered” when you can do the work on your own and explain the result.":"Choose a module to read the lesson, try the project, and update your progress.");
 const visible=modules.filter(m=>filter<0||m.stage===filter),pos={},parts=[];
 const gap=filter<0?266:252, width=filter<0?Math.max(1080,$("viewport").clientWidth):Math.max(visible.length*gap+20,$("viewport").clientWidth);
 const pitch=filter<0?(width-16)/4:gap, height=filter<0?676:243;
 for(const s of (filter<0?[0,1,2,3]:[filter])){
   const col=filter<0?s:0,x=18+pitch*col,[tint,ink,line]=colors[s],style='--light-tint:'+tint+';--light-ink:'+ink+';--light-line:'+line+';';
   parts.push('<div class="column stage-'+s+'" style="'+style+'left:'+x+'px;top:16px"><span class="colnum">0'+(s+1)+'</span>'+t(stages[s])+'</div>');
   visible.filter(m=>m.stage===s).forEach((m,i)=>{
    const left=x+(filter<0?0:i*gap),top=filter<0?58+i*151+[24,0,70,145][s]:60;
    pos[m.id]=[left,top];const state=status(m);
    parts.push('<button class="node stage-'+s+'" data-id="'+m.id+'" aria-label="'+esc(m.label+' · '+t(state)+' · '+t(catName[category(m)]))+'" style="'+style+'left:'+left+'px;top:'+top+'px"><span class="nodehead"><span class="node-icon">'+icon(icons[m.id-1])+'</span><span class="module-code">'+code(m.id)+'</span><span class="status" title="'+t(state)+'">'+(["○","◐","↻","✓","✓"][states.indexOf(state)]||"○")+'</span></span><strong>'+m.label+'</strong><span class="nodemeta"><i class="dot '+category(m)+'"></i>'+m.hours[track==="A"?0:1]+' '+t('hours')+' · '+m.level+'</span></button>');
   });
 }
 $("nodes").innerHTML=parts.join("");let paths='<defs><marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="m0 0 8 4-8 4" fill="#759082"/></marker></defs>';
 for(const m of visible)for(const d of m.deps){if(!pos[d])continue;const [x,y]=pos[d],[tx,ty]=pos[m.id],lane=8+(d%4)*5;let route;
 if(x===tx&&ty-y>160){route='M '+(x+222)+' '+(y+96)+' h 6 V '+(ty+84)+' H '+(tx+224)}
 else if(x===tx){route='M '+(x+50)+' '+(y+133)+' V '+(ty-2)}
 else if(tx-x>pitch*1.5 || (filter>=0&&m.id-d>1)){const base=height-10-(m.id%4)*5;route='M '+(x+222)+' '+(y+103)+' h '+lane+' V '+base+' H '+(tx-10)+' V '+(ty+105)+' H '+(tx-2)}
 else{route='M '+(x+222)+' '+(y+68)+' H '+(x+222+lane)+' V '+(ty+49+(d%3)*10)+' H '+(tx-2)}
 paths+='<path data-from="'+d+'" data-to="'+m.id+'" d="'+route+'" fill="none" stroke="#93aa9b" stroke-width="1.5" marker-end="url(#arrow)"/>'}
 $("edges").innerHTML=paths;
 Object.assign($("canvas").style,{width:width+"px",height:height+"px",transform:"scale("+zoom+")"});Object.assign($("size").style,{width:width*zoom+"px",height:height*zoom+"px"});
 $("scale").textContent=Math.round(100*zoom)+"%";$("less").disabled=zoom<=.5;$("more").disabled=zoom>=1.5;
}
function showDetail(id){
 const m=modules.find(item=>item.id===id);
 if(!m)return;
 current=id;
 const list=items=>'<ul>'+items.map(v=>'<li>'+esc(v)+'</li>').join("")+'</ul>';
 const para=(title,txt)=>'<h3>'+t(title)+'</h3><p>'+esc(txt)+'</p>';
 const jump=items=>items.map(x=>'<button class="jump" data-open="'+x.id+'">'+code(x.id)+' · '+esc(x.label)+'</button>').join("");
 const next=modules.filter(x=>x.deps.includes(id));
 const deep=track==="B";
 $("kicker").textContent=code(id)+" / "+t(stages[m.stage])+" · "+t(deep?"Self-study":"Beginner");
 $("body").innerHTML='<h2>'+esc(m.label)+'</h2><p>'+esc(m.title)+' · '+m.hours[deep?1:0]+' '+t('hours')+' · '+m.level+' · '+t(catName[category(m)])+'</p>'+para("Learning goals",m.objective)+'<label class="state">'+t("Progress")+' <select id="state">'+states.filter(v=>deep||v!=="Mastered").map(v=>'<option value="'+v+'"'+(v===status(m)?" selected":"")+'>'+t(v)+'</option>').join("")+'</select></label><h3>'+t("Prerequisites")+'</h3>'+(jump(modules.filter(x=>m.deps.includes(x.id)))||'<p>'+t("You can start here.")+'</p>')+(m.branchPrep?para("What to study for each specialty",m.branchPrep):"")+(deep?para("Check what you already know",m.assessment)+para("Design challenge",m.mastery):"")+'<h3>'+t("Topics")+'</h3>'+list(m.topics)+'<details><summary>'+t("Knowledge Notes")+'</summary>'+m.notes.map(n=>'<p>'+esc(n)+'</p>').join("")+'</details><details><summary>'+t("Teaching Materials")+'</summary>'+list(m.teaching)+'</details>'+para("Practice",m.exercise)+para("Project",m.project)+para("What you will be able to do",m.outcome)+(deep?"":para("Check your understanding",m.assessment))+'<h3>'+t("Resources by level")+'</h3><ul>'+m.resources.map(([label,url])=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+'</a></li>').join("")+'</ul><h3>'+t("Next steps")+'</h3>'+(jump(next)||(id===9?jump([modules[9]]):'<p>'+t("Write a report that someone else can reproduce, then teach a hands-on session on your topic.")+'</p>'));
 const lessons = {1: "M01-computer-fundamentals", 2: "M02-programming", 3: "M03-mathematics"};
 if (lessons[id]) {
   const link = document.createElement("a");
   link.href = "lessons/" + lessons[id] + "-chu-thich.pptx";
   link.download = "";
   link.textContent = t("Download lesson slides (Vietnamese, PowerPoint)");
   const teaching = $("body").querySelectorAll("details")[1];
   if (id === 1) {
     const section = document.createElement("section");
     const heading = document.createElement("h3");
     heading.textContent = t("Hardware lessons (Vietnamese PowerPoint)");
     const overview = document.createElement("a");
     overview.href = "lessons/M01/00-tong-quan-linh-kien.pptx";
     overview.download = "";
     overview.textContent = t("00 · Meet the parts of a computer");
     const instructions = document.createElement("p");
     instructions.textContent = t(deep ? "Start with the overview, then choose a part to investigate." : "Start with the overview, then open the Beginner lessons in order.");
     function scriptLink(slides) {
       const script = document.createElement("a");
       script.href = slides.getAttribute("href").replace(/\.pptx$/, document.documentElement.lang === "vi" ? ".html" : ".en.html");
       script.textContent = t("Read script and worked answers");
       script.setAttribute("aria-label", script.textContent + " · " + slides.textContent);
       return script;
     }
     const parts = document.createElement("ol");
     for (const [slug, en, vi] of hardwareLessons) {
       const item = document.createElement("li");
       const deck = document.createElement("a");
       deck.href = "lessons/M01/" + (deep ? "mastery" : "beginner") + "/" + slug + ".pptx";
       deck.download = "";
       deck.textContent = document.documentElement.lang === "vi" ? vi : en;
       item.append(deck, " · ", scriptLink(deck));
       parts.append(item);
     }
     const scripts = document.createElement("a");
     scripts.href = "lessons/M01-scripts-en-vi.zip";
     scripts.download = "";
     scripts.textContent = t("Download lesson scripts in English and Vietnamese");
     section.append(heading, overview, " · ", scriptLink(overview), instructions, parts, scripts);
     teaching.querySelector("summary").after(section);
     const recap = document.createElement("p");
     const hardware = document.createElement("a");
     hardware.href = "lessons/M01-phan-cung-6-buoi.pptx";
     hardware.download = "";
     hardware.textContent = t("Computer hardware: six 90-minute lessons (Vietnamese, PowerPoint)");
     recap.append(hardware);
     teaching.append(recap);
   }
   teaching.append(link);
 }
 if (m.abbreviations.length) {
   const glossary = document.createElement("details");
   const heading = document.createElement("summary");
   heading.textContent = t("Abbreviations in this module");
   glossary.append(heading);
   const entries = document.createElement("ul");
   for (const definition of m.abbreviations) {
     const item = document.createElement("li");
     item.textContent = definition;
     entries.append(item);
   }
   glossary.append(entries);
   $("body").querySelector("details:last-of-type").after(glossary);
 }
 if(!$("detail").open)$("detail").showModal();
 $("detail").scrollTop=0;
}
$("close").onclick=()=>$("detail").close();
$("detail").onclick=e=>{if(e.target===$("detail")){const r=$("detail").getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$("detail").close()}};
$("body").onclick=e=>{const b=e.target.closest("[data-open]");if(b)showDetail(Number(b.dataset.open))};
$("body").onchange=e=>{if(e.target.id==="state"){progress[track+"-"+current]=e.target.value;render();save();const p=$("body").querySelector("h2+p"),m=modules[current-1];p.textContent=m.title+" · "+m.hours[track==="A"?0:1]+" "+t("hours")+" · "+m.level+" · "+t(catName[category(m)])}};
$("nodes").onclick=e=>{const b=e.target.closest("[data-id]");if(b)showDetail(Number(b.dataset.id))};
function highlight(e){const id=e.target.closest("[data-id]")?.dataset.id;document.querySelectorAll("#edges path[data-to]").forEach(p=>{const hit=p.dataset.to===id||p.dataset.from===id;p.setAttribute("stroke",hit?"#36694f":"#93aa9b");p.setAttribute("opacity",id&&!hit?".22":"1");p.setAttribute("stroke-width",hit?"2.4":"1.5")})}
$("nodes").onpointerover=highlight;$("nodes").onfocusin=highlight;
function clearLines(){highlight({target:$("nodes")})}
$("nodes").onpointerleave=clearLines;$("nodes").onfocusout=clearLines;
$("filters").onclick=e=>{const b=e.target.closest("[data-filter]");if(b){filter=Number(b.dataset.filter);render();$("viewport").scrollLeft=0;$("filters").querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
document.querySelectorAll("[data-track]").forEach(b=>b.onclick=()=>{track=b.dataset.track;render();save()});
$("less").onclick=()=>{zoom=Math.max(.5,zoom-.25);render()};$("more").onclick=()=>{zoom=Math.min(1.5,zoom+.25);render()};
window.addEventListener("resize",render);render();
