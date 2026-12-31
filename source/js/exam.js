/* Practice exam engine shared by all practice exams. */
function mountExam(sel,KEY,EX){
const host=$(sel);if(!host)return;
const MC=EX.mcq,FR=EX.frq,N=MC.length,LET='ABCD';
const UNITS={1:['Unit 1: Using objects and methods','15–25%'],2:['Unit 2: Selection and iteration','25–35%'],3:['Unit 3: Class creation','10–18%'],4:['Unit 4: Data collections','30–40%']};
const TABN={basics:'Variables & expressions',methods:'Methods & Math',objects:'Classes & objects',strings:'Strings',memory:'Stack & heap',logic:'Conditions & logic',loops:'Loops',encapsulation:'Encapsulation',ctors:'Constructors & methods',arrays:'Arrays',arraylist:'ArrayList',grid:'2D arrays',data:'Files & data',recursion:'Recursion'};
const SEC={mcq:90*60,frq:90*60};
const fresh=()=>({v:1,phase:'start',timer:true,paused:true,left:SEC.mcq,spent:{mcq:0,frq:0},ans:{},flag:{},cur:0,fcur:1,ftext:{},self:{},scored:{},view:'sum',filter:'all',started:0,finished:0});
let S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S||S.v!==1)S=fresh();
if(S.phase==='mcq'||S.phase==='frq')S.paused=true;
let hist=[];try{hist=JSON.parse(localStorage.getItem(KEY+'-h')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const saveH=()=>{try{localStorage.setItem(KEY+'-h',JSON.stringify(hist))}catch(e){}};
let tick=null;
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const mins=s=>Math.round(s/60);
// ---------- scoring ----------
function mcqScore(){let r=0;MC.forEach((q,i)=>{if(S.ans[i]===q.a)r++});return r}
function frqScore(id){const f=FR.find(x=>x.id===id);return (S.self[id]||[]).filter(Boolean).length}
function frqTotal(){return FR.reduce((a,f)=>a+frqScore(f.id),0)}
const FPTS=FR.reduce((a,f)=>a+f.pts,0);
function est(m,f){const c=m/N*55+f/FPTS*45;const ap=c>=70?5:c>=57?4:c>=44?3:c>=30?2:1;return {c,ap}}
// ---------- helpers ----------
const pill=(t,c)=>`<span class="pill" style="--c:var(--${c})">${esc(t)}</span>`;
const codeBox=l=>`<div class="code nonum">${codeHtml(l)}</div>`;
function grpRange(q){if(!q.g)return '';const ids=MC.map((x,i)=>x.g===q.g?i+1:0).filter(Boolean);return ids.length>1?`Questions ${ids[0]}–${ids[ids.length-1]} refer to the following.`:''}
function qBody(q,i,mode){ // mode: 'exam' or 'review'
  const gg=q.g?EX.groups[q.g]:null;const st=gg?`<div class="exstim"><p>${esc(grpRange(q))} ${esc(gg.t)}</p>${codeBox(gg.c)}</div>`:'';
  const own=q.c?codeBox(q.c):'';
  const opts=q.o.map((t,j)=>{
    let cls='opt exopt';
    if(mode==='exam'&&S.ans[i]===j)cls+=' sel';
    if(mode==='review'){if(j===q.a)cls+=' right';else if(S.ans[i]===j)cls+=' wrong'}
    const mark=mode==='review'?(j===q.a?'<span class="exm">Correct answer</span>':S.ans[i]===j?'<span class="exm">Your answer</span>':''):'';
    return `<button type="button" class="${cls}" data-j="${j}" ${mode==='review'?'disabled':''}><b>${LET[j]}</b><span>${esc(t)}</span>${mark}</button>`}).join('');
  return `${st}<h5 class="exh">${esc(q.q)}</h5>${own}<div class="opts exopts">${opts}</div>`}
function topBar(){ // timer bar
  const sec=S.phase==='mcq'?'Section I: Multiple choice':'Section II: Free response';
  const timer=S.timer?`<span class="extime" id="extime">${fmt(S.left)}</span><button class="btn ghost" data-act="pause">${S.paused?'Resume':'Pause'}</button>`:`<span class="extime off">Timer off</span>`;
  return `<div class="exbar"><b>${sec}</b><span class="exsp"></span>${timer}</div>`}
// ---------- views ----------
function vStart(){
  const inprog=S.phase==='mcq'||S.phase==='frq',done=S.phase==='done';
  const prev=hist.length?`<h3>Past attempts</h3><table class="extab"><tr><th>Date</th><th>Multiple choice</th><th>Free response</th><th>Estimated AP score</th></tr>${hist.slice().reverse().map(h=>`<tr><td>${esc(h.d)}</td><td>${h.m} / ${N}</td><td>${h.f} / ${FPTS}${h.p?'':' (not scored)'}</td><td>${h.ap}</td></tr>`).join('')}</table>`:'';
  return `<div class="exintro">
   <p>This is a full-length practice exam built to match the AP Computer Science A format. Take it like the real thing: finish everything first, and only then see your results.</p>
   <table class="extab"><tr><th>Section</th><th>Questions</th><th>Time</th><th>Counts for</th></tr>
    <tr><td>I. Multiple choice</td><td>${N}, four choices each</td><td>90 minutes</td><td>55%</td></tr>
    <tr><td>II. Free response</td><td>4, worth ${FPTS} points in total</td><td>90 minutes</td><td>45%</td></tr></table>
   <div class="b3how"><div><b>No feedback while testing</b><br>You can change answers and flag questions in Section I until you finish it. Once Section I is finished, it is locked.</div><div><b>Stop and start</b><br>Your answers and time are saved in this browser. Close the page and come back, and the clock is paused where you left it.</div><div><b>Free response</b><br>Write your code in the boxes. After you submit, compare with the model answers and score yourself with the rubric.</div></div>
   ${inprog?`<div class="exnote">You have an exam in progress (${S.phase==='mcq'?'Section I':'Section II'}). <button class="btn" data-act="resume">Resume the exam</button> <button class="btn ghost" data-act="restart">Throw it away and start over</button></div>`:''}
   ${done?`<div class="exnote">You have a finished attempt. <button class="btn" data-act="results">See my results and review</button> <button class="btn ghost" data-act="restart">Start a new attempt</button></div>`:''}
   ${!inprog&&!done?`<label class="b3chk"><input type="checkbox" id="exTimer" ${S.timer?'checked':''}> Use the countdown timer (90 minutes for each section)</label><p><button class="btn" data-act="begin">Begin Section I</button></p>`:''}
   ${prev}</div>`}
function vMcq(){
  const q=MC[S.cur],i=S.cur;
  const grid=MC.map((x,k)=>`<button type="button" class="exg${k===i?' cur':''}${S.ans[k]!==undefined?' ans':''}${S.flag[k]?' flg':''}" data-go="${k}" aria-label="Question ${k+1}">${k+1}</button>`).join('');
  const un=MC.filter((x,k)=>S.ans[k]===undefined).length;
  return `${topBar()}<div class="exlay"><div class="exside"><b>Questions</b><div class="exgrid">${grid}</div><p class="exleg"><span class="exg ans">&nbsp;</span> answered <span class="exg flg">&nbsp;</span> flagged</p><p>${N-un} of ${N} answered</p><button class="btn" data-act="finish1">Finish Section I</button></div>
   <div class="exmain"><div class="exqh"><b>Question ${i+1} of ${N}</b><button type="button" class="chipb" data-act="flag" aria-pressed="${!!S.flag[i]}">${S.flag[i]?'Flagged for review':'Flag for review'}</button></div>
   <div class="qq exq">${qBody(q,i,'exam')}</div>
   <div class="exnav"><button class="btn ghost" data-act="prev" ${i===0?'disabled':''}>Previous</button><button class="btn" data-act="next" ${i===N-1?'disabled':''}>Next</button></div></div></div>`}
function ref(){return `<details class="exref"><summary>Java Quick Reference (provided on the real exam)</summary><div class="exrefb"><b>String</b>: int length() · String substring(int from, int to) · String substring(int from) · int indexOf(String str) · boolean equals(String other) · int compareTo(String other)<br><b>Math</b>: static int abs(int x) · static double abs(double x) · static double pow(double base, double exponent) · static double sqrt(double x) · static double random()<br><b>Integer</b>: Integer.MIN_VALUE · Integer.MAX_VALUE<br><b>ArrayList&lt;E&gt;</b>: int size() · boolean add(E obj) · void add(int index, E obj) · E get(int index) · E set(int index, E obj) · E remove(int index)<br><b>Object</b>: boolean equals(Object other) · String toString()</div></details>`}
function tbl(t){if(!t)return '';return `<table class="extab exdata"><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c).replace(/\n/g,'<br>')}</td>`).join('')}</tr>`).join('')}</table>`}
function frqHead(f){return `<h4>Question ${f.id}: ${esc(f.title)}</h4><p class="exmeta">${f.pts} points · about ${f.mins} minutes</p>${f.intro.map(p=>`<p>${esc(p)}</p>`).join('')}${f.stim.length?codeBox(f.stim):''}${tbl(f.table)}`}
function vFrq(){
  const f=FR.find(x=>x.id===S.fcur);
  const tabs=FR.map(x=>{const filled=x.parts.some(p=>(S.ftext[x.id+p.label]||'').trim());return `<button type="button" class="chipb" data-fq="${x.id}" aria-pressed="${x.id===S.fcur}">Question ${x.id}${filled?' ✓':''}</button>`}).join('');
  const parts=f.parts.map(p=>`<div class="expart"><p><b>${p.label?'('+p.label+') ':''}</b>${esc(p.text).replace(/\n/g,'<br>')}</p>${p.stim?codeBox(p.stim):''}<label class="exlab" for="${KEY}-ft${f.id}${p.label}">Your code${p.label?' for part ('+p.label+')':''}: <code>${esc(p.sig)}</code></label><textarea class="exta" id="${KEY}-ft${f.id}${p.label}" data-ft="${f.id}${p.label}" rows="${Math.max(10,p.pts*2+6)}" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(S.ftext[f.id+p.label]||'')}</textarea></div>`).join('');
  return `${topBar()}<div class="exfrq"><div class="exqh">${tabs}<span class="exsp"></span><button class="btn" data-act="submit">Submit the exam</button></div>${ref()}<div class="exfq">${frqHead(f)}${parts}<p class="exhint">Tip: write the method headers exactly as given. You do not need comments. Minor typing slips such as a missing semicolon do not cost points on the real exam.</p></div></div>`}
// ---------- results ----------
function byUnit(){const r={};MC.forEach((q,i)=>{r[q.u]=r[q.u]||[0,0];r[q.u][1]++;if(S.ans[i]===q.a)r[q.u][0]++});return r}
function byPat(){const r={};MC.forEach((q,i)=>{const o=r[q.p]=r[q.p]||{c:0,n:0,t:q.t,miss:[]};o.n++;if(S.ans[i]===q.a)o.c++;else o.miss.push(i+1)});return r}
function summary(){
  const m=mcqScore(),f=frqTotal(),e=est(m,f),pend=FR.filter(x=>!S.scored[x.id]);
  const U=byUnit(),Pt=byPat();
  const pats=Object.entries(Pt).map(([p,o])=>({p,...o,pc:o.c/o.n})).sort((a,b)=>a.pc-b.pc||b.n-a.n);
  const weak=pats.filter(x=>x.c<x.n).slice(0,3);
  const level={5:'extremely well qualified',4:'well qualified',3:'qualified',2:'possibly qualified',1:'not yet qualified'}[e.ap];
  const bu=Object.entries(U).map(([u,[c,n]])=>({u,pc:c/n}));
  const best=bu.slice().sort((a,b)=>b.pc-a.pc)[0],worst=bu.slice().sort((a,b)=>a.pc-b.pc)[0];
  const where=`You scored ${m} out of ${N} on multiple choice${pend.length<FR.length?` and ${f} out of ${FPTS} on free response`:''}. ${best.u===worst.u?'':`Your strongest unit was ${UNITS[best.u][0].split(':')[0]} and your weakest was ${UNITS[worst.u][0].split(':')[0]}.`}${weak.length?` Start by practising: ${weak.map(w=>w.p.toLowerCase()).join(', ')}.`:' You answered every multiple-choice question correctly.'}`;
  const used=S.spent.mcq+S.spent.frq;
  return `${pend.length?`<div class="exnote">Free response not scored yet: ${pend.map(x=>'Question '+x.id).join(', ')}. Open the <button class="linkb" data-view="frq">Free response</button> tab and score your answers. Until then these count as 0, so your estimate is a lower bound.</div>`:''}
  <div class="exres"><div class="exbig"><span class="exap">${e.ap}</span><span>Estimated AP score<br><small>${level}</small></span></div>
   <div class="exwhere"><b>Where you are</b><p>${esc(where)}</p><p class="exmeta">Composite ${e.c.toFixed(0)} out of 100: multiple choice ${(m/N*55).toFixed(0)} of 55, free response ${(f/FPTS*45).toFixed(0)} of 45. This is an estimate. The College Board sets the real cut-offs each year, and about 40–50% of the points can earn a 3.${used?` Time used: ${mins(S.spent.mcq)} minutes on Section I and ${mins(S.spent.frq)} on Section II.`:''}</p></div></div>
  <h3>By unit</h3><table class="extab"><tr><th>Unit</th><th>Correct</th><th></th><th>Share of the real exam</th></tr>${[1,2,3,4].map(u=>{const [c,n]=U[u]||[0,0];return `<tr><td>${esc(UNITS[u][0])}</td><td>${c} / ${n}</td><td><span class="exbarw"><i style="width:${n?c/n*100:0}%"></i></span></td><td>${UNITS[u][1]}</td></tr>`}).join('')}</table>
  <h3>By pattern</h3><p class="exmeta">The same kinds of questions come back on every exam. These are the patterns in this one, weakest first.</p>
  <table class="extab"><tr><th>Pattern</th><th>Correct</th><th></th><th>Missed</th><th>Study</th></tr>${pats.map(x=>`<tr><td>${esc(x.p)}</td><td>${x.c} / ${x.n}</td><td><span class="exbarw ${x.c<x.n?'weak':''}"><i style="width:${x.pc*100}%"></i></span></td><td>${x.miss.length?'Q'+x.miss.join(', Q'):'none'}</td><td>${TABN[x.t]?`<a href="#${x.t}">${esc(TABN[x.t])}</a>`:''}</td></tr>`).join('')}</table>
  ${weak.length?`<h3>Your three best next steps</h3><ol class="exsteps">${weak.map(w=>`<li><b>${esc(w.p)}</b>: you missed ${w.n-w.c} of ${w.n}. Re-read <a href="#${w.t}">${esc(TABN[w.t]||'the study page')}</a>, then try the review below for question${w.miss.length>1?'s':''} ${w.miss.join(', ')}.</li>`).join('')}</ol>`:''}
  <p><button class="btn" data-view="mcq">Review the multiple choice questions</button> <button class="btn ghost" data-act="restart">Start a new attempt</button></p>`}
function vMcqReview(){
  const fl=S.filter;
  const idx=MC.map((q,i)=>i).filter(i=>fl==='all'||(fl==='wrong'&&S.ans[i]!==undefined&&S.ans[i]!==MC[i].a)||(fl==='none'&&S.ans[i]===undefined)||(fl==='flag'&&S.flag[i]));
  const chips=[['all','All'],['wrong','Wrong'],['none','Unanswered'],['flag','Flagged']].map(([v,t])=>`<button type="button" class="chipb" data-fl="${v}" aria-pressed="${fl===v}">${t}</button>`).join('');
  return `<div class="b3row"><b>Show</b>${chips}</div>${idx.map(i=>{const q=MC[i],ok=S.ans[i]===q.a,na=S.ans[i]===undefined;
   return `<div class="qq exq exrev" data-i="${i}"><div class="exqh"><b>Question ${i+1}</b>${pill(na?'Unanswered':ok?'Correct':'Incorrect',ok?'good':na?'pol':'bad')}${pill(q.p,'inh')}${pill(UNITS[q.u][0].split(':')[0],'arr')}${S.flag[i]?pill('Flagged','pol'):''}</div>${qBody(q,i,'review')}<div class="why"><b>Why: </b>${esc(q.w)}${q.tip?`<div class="b3tip"><b>Exam tip: </b>${esc(q.tip)}</div>`:''}${TABN[q.t]?`<div class="exmeta">Study: <a href="#${q.t}">${esc(TABN[q.t])}</a></div>`:''}</div></div>`}).join('')||'<p class="msg">Nothing matches this filter.</p>'}`}
function vFrqReview(){
  return FR.map(f=>{
    const ticks=S.self[f.id]||[],sc=ticks.filter(Boolean).length,done=!!S.scored[f.id];
    const answers=f.parts.map(p=>{const t=(S.ftext[f.id+p.label]||'').trim();return `<div class="exans"><b>${p.label?'Part ('+p.label+')':'Your answer'}</b>${t?`<pre class="exuser">${esc(t)}</pre>`:'<p class="exmeta">You did not write an answer.</p>'}</div>`}).join('');
    const model=f.model.map(m=>`<div class="exans"><b>${m.label?'Model solution, part ('+m.label+')':'Model solution'}</b>${codeBox(m.code)}</div>`).join('');
    let k=-1;const grp={};f.rubric.forEach(r=>{(grp[r.part]=grp[r.part]||[]).push(r)});
    const rub=Object.entries(grp).map(([part,rs])=>`${part?`<p><b>Part (${part}): ${rs.length} points</b></p>`:''}<ul class="exrub">${rs.map(r=>{k++;return `<li><label><input type="checkbox" data-tick="${f.id}:${k}" ${ticks[k]?'checked':''} ${done?'disabled':''}> <b>+1</b> ${esc(r.text)}</label></li>`}).join('')}</ul>`).join('');
    return `<details class="exfr" ${done?'':'open'}><summary><b>Question ${f.id}: ${esc(f.title)}</b> <span class="exsc">${sc} / ${f.pts}</span>${done?pill('Scored','good'):pill('Not scored','pol')}</summary>
     ${frqHead(f)}${answers}${model}<h4>Score your answer</h4><p class="exmeta">Be strict. One point per box, no half points. Other correct approaches earn the same points as the model solution. Ask a parent or teacher to check with you.</p>${rub}
     <p class="exmeta"><b>Common mistakes:</b></p><ul>${f.errors.map(e=>`<li>${esc(e)}</li>`).join('')}</ul>
     <p><button class="btn" data-sc="${f.id}">${done?'Edit my score':'Save my score for Question '+f.id}</button> <span class="exsc">${sc} / ${f.pts}</span></p></details>`}).join('')}
function vDone(){
  const tabs=[['sum','Summary'],['mcq','Multiple choice review'],['frq','Free response scoring']].map(([v,t])=>`<button type="button" class="chipb" data-view="${v}" aria-pressed="${S.view===v}">${t}</button>`).join('');
  return `<div class="exqh exres0"><b>Your results</b><span class="exsp"></span>${tabs}</div>${S.view==='mcq'?vMcqReview():S.view==='frq'?vFrqReview():summary()}`}
// ---------- render ----------
function render(){
  stopTick();
  host.innerHTML=S.phase==='start'?vStart():S.phase==='mcq'?vMcq():S.phase==='frq'?vFrq():vDone();
  if((S.phase==='mcq'||S.phase==='frq')){if(S.paused){pauseCover()}else startTick()}
  if(S.phase!=='start')host.scrollIntoView({block:'start'})}
function pauseCover(){const m=document.createElement('div');m.className='expause';m.innerHTML=`<div><h4>${S.timer?'The clock is paused':'Ready to continue?'}</h4><p>Your answers are saved.</p><button class="btn" data-act="go">${S.timer?'Resume the clock':'Continue'}</button></div>`;host.querySelector('.exbar').after(m);const body=host.querySelector('.exlay,.exfrq');if(body)body.hidden=true}
function startTick(){stopTick();S.paused=false;tick=setInterval(()=>{if(document.hidden||!host.offsetParent)return;S.spent[S.phase]++;if(S.timer){S.left--;const t=$('#extime',host);if(t){t.textContent=fmt(S.left);t.classList.toggle('low',S.left<300)}if(S.left<=0){stopTick();timeUp();return}}if(S.spent[S.phase]%5===0)save()},1000)}
function stopTick(){if(tick){clearInterval(tick);tick=null}}
function timeUp(){if(S.phase==='mcq'){S.phase='frq';S.left=SEC.frq;S.paused=true;save();render();alert('Time is up for Section I. Your answers were kept. Section II starts when you press continue.')}else{finish();alert('Time is up. Your exam was submitted.')}}
function finish(){stopTick();S.phase='done';S.view='sum';S.finished=Date.now();S.self=S.self||{};FR.forEach(f=>{if(!S.self[f.id])S.self[f.id]=[]});save();render()}
function recordHist(){if(S.phase!=='done')return;const e=est(mcqScore(),frqTotal());hist.push({d:new Date(S.finished||Date.now()).toLocaleDateString(),m:mcqScore(),f:frqTotal(),p:FR.every(f=>S.scored[f.id]),ap:e.ap});hist=hist.slice(-10);saveH()}
// ---------- events ----------
host.addEventListener('click',e=>{
  const t=e.target,a=t.closest('[data-act]'),act=a&&a.dataset.act;
  if(act==='begin'){S=fresh();S.timer=$('#exTimer',host)?$('#exTimer',host).checked:true;S.phase='mcq';S.paused=false;S.started=Date.now();save();render();return}
  if(act==='resume'){S.paused=true;render();return}
  if(act==='go'){S.paused=false;save();render();return}
  if(act==='pause'){if(S.paused){S.paused=false}else{S.paused=true;stopTick()}save();render();return}
  if(act==='restart'){if(confirm('Start over? This clears the current attempt. Past scores stay in the history.')){if(S.phase==='done')recordHist();S=fresh();save();render()}return}
  if(act==='results'){S.view='sum';render();return}
  if(act==='prev'||act==='next'){S.cur=Math.max(0,Math.min(N-1,S.cur+(act==='next'?1:-1)));save();render();return}
  if(act==='flag'){if(S.flag[S.cur])delete S.flag[S.cur];else S.flag[S.cur]=1;save();render();return}
  if(act==='finish1'){const un=MC.filter((q,i)=>S.ans[i]===undefined).length;if(confirm(`Finish Section I?${un?` You have ${un} unanswered question${un>1?'s':''}.`:''} After this you cannot go back to the multiple-choice questions.`)){S.phase='frq';S.left=SEC.frq;S.fcur=1;S.paused=false;save();render()}return}
  if(act==='submit'){const empty=FR.filter(f=>!f.parts.some(p=>(S.ftext[f.id+p.label]||'').trim())).length;if(confirm(`Submit the exam?${empty?` ${empty} free-response question${empty>1?'s are':' is'} blank.`:''} You cannot change your answers afterwards.`)){finish()}return}
  const go=t.closest('[data-go]');if(go){S.cur=+go.dataset.go;save();render();return}
  const fq=t.closest('[data-fq]');if(fq){S.fcur=+fq.dataset.fq;save();render();return}
  const vw=t.closest('[data-view]');if(vw){S.view=vw.dataset.view;save();render();return}
  const fl=t.closest('[data-fl]');if(fl){S.filter=fl.dataset.fl;render();return}
  const sc=t.closest('[data-sc]');if(sc){const id=+sc.dataset.sc;S.scored[id]=!S.scored[id];save();if(FR.every(f=>S.scored[f.id])){}render();return}
  const o=t.closest('.exopt');if(o&&S.phase==='mcq'&&!S.paused){S.ans[S.cur]=+o.dataset.j;save();render();return}
});
host.addEventListener('change',e=>{
  const tk=e.target.dataset&&e.target.dataset.tick;if(tk){const [id,k]=tk.split(':').map(Number);S.self[id]=S.self[id]||[];S.self[id][k]=e.target.checked;save();const s=e.target.closest('details').querySelectorAll('.exsc');const n=S.self[id].filter(Boolean).length;s.forEach(x=>x.textContent=n+' / '+FR.find(f=>f.id===id).pts)}});
host.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.ft;if(k){S.ftext[k]=e.target.value;save()}});
host.addEventListener('keydown',e=>{if(e.target.classList&&e.target.classList.contains('exta')&&e.key==='Tab'){e.preventDefault();const t=e.target,s=t.selectionStart;t.value=t.value.slice(0,s)+'    '+t.value.slice(t.selectionEnd);t.selectionStart=t.selectionEnd=s+4;t.dispatchEvent(new Event('input',{bubbles:true}))}});
addEventListener('beforeunload',()=>{save()});
// remember finished attempt in history once scores are saved
render();
}
