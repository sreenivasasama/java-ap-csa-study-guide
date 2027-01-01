/* App shell: loads each topic's page and script separately, so a problem in one topic can't break the others. */
const VER='14';
const REG=[
 {id:'home',name:'Start',c:'--acc'},
 {id:'basics',name:'Variables & expressions',c:'--cls',g:'AP Unit 1',study:1,js:1},
 {id:'methods',name:'Methods & Math',c:'--enc',g:'AP Unit 1',study:1,js:1},
 {id:'objects',name:'Classes & objects',c:'--cls',g:'AP Unit 1',study:1,js:1},
 {id:'strings',name:'Strings',c:'--str',g:'AP Unit 1',study:1,js:1},
 {id:'memory',name:'Stack & heap',c:'--acc',g:'AP Unit 1',study:1,js:1},
 {id:'bank1',name:'Unit 1 question bank',c:'--cls',g:'AP Unit 1',js:1},
 {id:'logic',name:'Conditions & logic',c:'--pol',g:'AP Unit 2',study:1,js:1},
 {id:'loops',name:'Loops',c:'--abs',g:'AP Unit 2',study:1,js:1},
 {id:'bank2',name:'Unit 2 question bank',c:'--pol',g:'AP Unit 2',js:1},
 {id:'encapsulation',name:'Encapsulation',c:'--enc',g:'AP Unit 3',study:1,js:1},
 {id:'ctors',name:'Constructors & methods',c:'--inh',g:'AP Unit 3',study:1,js:1},
 {id:'bank3',name:'Unit 3 question bank',c:'--inh',g:'AP Unit 3',js:1},
 {id:'arrays',name:'Arrays',c:'--arr',g:'AP Unit 4',study:1,js:1},
 {id:'arraylist',name:'ArrayList',c:'--enc',g:'AP Unit 4',study:1,js:1},
 {id:'grid',name:'2D arrays',c:'--grd',g:'AP Unit 4',study:1,js:1},
 {id:'data',name:'Files & data',c:'--pol',g:'AP Unit 4',study:1,js:1},
 {id:'recursion',name:'Recursion',c:'--grd',g:'AP Unit 4',study:1,js:1},
 {id:'bank4',name:'Unit 4 question bank',c:'--arr',g:'AP Unit 4',js:1},
 {id:'inheritance',name:'Inheritance',c:'--inh',g:'College prep',study:1,js:1},
 {id:'polymorphism',name:'Polymorphism',c:'--pol',g:'College prep',study:1,js:1},
 {id:'abstraction',name:'Abstraction',c:'--abs',g:'College prep',study:1,js:1},
 {id:'frq',name:'FRQ lab',c:'--acc',g:'Exam prep'},
 {id:'tips',name:'Tips & study plan',c:'--acc',g:'Exam prep'},
 {id:'revise',name:'Revise & quiz',c:'--acc',g:'Exam prep'},
 {id:'examA',name:'Practice exam A',c:'--acc',g:'Practice exams',js:1},
 {id:'examB',name:'Practice exam B',c:'--acc',g:'Practice exams',js:1},
 {id:'examC',name:'Practice exam C',c:'--acc',g:'Practice exams',js:1}];
const TABS=REG.map(t=>t.id), TOPICS=REG.filter(t=>t.study).map(t=>t.id), NAMES=Object.fromEntries(REG.map(t=>[t.id,t.name]));
addEventListener('error',e=>console.error('Study guide error:',e.message,e.filename));

function buildNav(){let g=null;$('#nav').innerHTML=REG.map(t=>{let h='';if(t.g&&t.g!==g){g=t.g;h+=`<span class="ng">${esc(g)}</span>`}return h+`<a href="#${t.id}" data-t="${t.id}" style="--c:var(${t.c})">${t.study?'<i class="dot"></i>':''}${esc(t.name)}</a>`}).join('')}

function convertCode(root){$$('script[type="text/x-java"]',root).forEach(s=>{try{const ls=s.textContent.replace(/^\n+|\s+$/g,'').split('\n');
  const w=document.createElement('div');w.className='cblock';const tone=s.dataset.tone||'';
  w.innerHTML=(s.dataset.title?`<div class="ct ${tone}">${tone==='bad'?'&#10007; ':tone==='good'?'&#10003; ':''}${esc(s.dataset.title)}</div>`:'')+`<div class="code">${codeHtml(ls)}</div>`;
  if(s.dataset.out!==undefined){w.classList.add('has-out');w.insertAdjacentHTML('beforeend',`<div class="out ${s.hasAttribute('data-err')?'err':''}">${esc(s.dataset.out)}</div>`)}
  s.replaceWith(w)}catch(e){console.error(e)}})}

let done={};try{done=JSON.parse(localStorage.getItem('oop-done')||'{}')}catch(e){}
function saveDone(){try{localStorage.setItem('oop-done',JSON.stringify(done))}catch(e){}paint()}
function paint(){const n=TOPICS.filter(t=>done[t]).length;$('#prog').innerHTML=`<span class="meter" aria-hidden="true"><b style="width:${Math.round(100*n/TOPICS.length)}%"></b></span>${n} of ${TOPICS.length} topics ticked off`;$$('#nav a').forEach(a=>a.classList.toggle('ok',!!done[a.dataset.t]))}
function closeMenu(){document.body.classList.remove('menu-open');const b=$('#menuBtn');if(b)b.setAttribute('aria-expanded','false')}
function route(){let h=location.hash.slice(1);if(!TABS.includes(h))h='home';
  $$('.tab').forEach(s=>s.hidden=s.dataset.tab!==h);
  $$('#nav a').forEach(a=>{const c=a.dataset.t===h;a.classList.toggle('cur',c);if(c){const sd=$('#side'),top=a.offsetTop-sd.clientHeight/2+a.offsetHeight/2;sd.scrollTop=Math.max(0,top)}});closeMenu();
  window.scrollTo(0,0);setTimeout(()=>redraws.forEach(f=>{try{f()}catch(e){}}),30)}

function loadScripts(list){return Promise.all(list.map(src=>new Promise(res=>{const s=document.createElement('script');s.src=`${src}?v=${VER}`;s.async=false;s.onload=res;s.onerror=()=>{console.error('Could not load '+src);res()};document.body.appendChild(s)})))}

function safe(f){try{f()}catch(e){console.error(e)}}
function finish(){
 safe(()=>$$('[data-quiz]').forEach(el=>{if(TQ[el.dataset.quiz])mountQuiz(el,TQ[el.dataset.quiz])}));
 safe(()=>{const fc=$('#fcs');if(!fc)return;fc.innerHTML=CARDS.map(c=>`<button class="fc" aria-pressed="false"><span class="q">${esc(c[0])}</span><span class="a">${esc(c[1])}</span><span class="tap">tap to flip</span></button>`).join('');
  fc.addEventListener('click',e=>{const b=e.target.closest('.fc');if(b){b.classList.toggle('flip');b.setAttribute('aria-pressed',b.classList.contains('flip'))}})});
 safe(()=>{if(!$('#quiz'))return;const college=['inheritance','polymorphism','abstraction'];
  const tag=(list,t)=>list.map(q=>({...q,tag:college.includes(t)?1:q.tag}));
  const pool=()=>{const all=[...QZ.map(q=>({...q})),...Object.entries(TQ).flatMap(([t,l])=>tag(l,t))];return $('#qAPOnly').checked?all.filter(q=>!q.tag):all};
  const deal=()=>{const p=pool();for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}const old=$('#quiz'),el=old.cloneNode(false);old.replaceWith(el);mountQuiz(el,p.slice(0,15))};
  $('#qNew').onclick=deal;$('#qAPOnly').onchange=deal;deal()});
 safe(()=>$$('.tab').forEach(s=>{const st=$('.steps',s);if(st)$$('.lvl',s).forEach(l=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<span class="n">${esc($('.n',l).textContent)}</span>${esc($('h3',l).textContent)}`;b.onclick=()=>l.scrollIntoView({behavior:'smooth'});st.appendChild(b)})}));
 safe(()=>TOPICS.forEach(t=>{const s=$(`[data-tab="${t}"]`);if(!s)return;const nx=TABS[TABS.indexOf(t)+1];const f=document.createElement('div');f.className='foot';
  f.innerHTML=`<label class="done"><input type="checkbox" ${done[t]?'checked':''}> I can explain this without looking</label>${nx?`<a class="next" href="#${nx}">Next: ${esc(NAMES[nx])} &rarr;</a>`:''}`;
  $('input',f).addEventListener('change',e=>{done[t]=e.target.checked;saveDone()});s.appendChild(f)}));
 safe(()=>{$('#recallBtn').addEventListener('click',e=>{const on=document.body.classList.toggle('recall');e.currentTarget.setAttribute('aria-pressed',on);$$('.blur').forEach(t=>t.classList.remove('shown'))});
  $$('.blur').forEach(t=>t.addEventListener('click',()=>t.classList.toggle('shown')))});
 $('#menuBtn').addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');$('#menuBtn').setAttribute('aria-expanded',o)});$('#scrim').addEventListener('click',closeMenu);addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 addEventListener('hashchange',route);paint();route()}

(async function boot(){
 buildNav();
 if(window.INLINE){
  /* single-file build: pages and scripts are already in this document */
  await new Promise(r=>document.readyState==='loading'?addEventListener('DOMContentLoaded',r):r());
  convertCode(document);route();finish();return}
 const parts=await Promise.all(REG.map(t=>fetch(`topics/${t.id}.html?v=${VER}`).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()}).catch(()=>`<section class="tab" data-tab="${t.id}" style="--c:var(--bad)"><div class="sec-head"><h2>${esc(t.name)}</h2></div><p class="msg err">This topic didn't load. Check your connection and reload the page.</p></section>`)));
 $('#main').innerHTML=parts.join('\n');
 convertCode(document);route();
 await loadScripts(['js/quizbank.js','js/exam.js',...REG.filter(t=>t.js).map(t=>`js/${t.id}.js`),'js/extra.js']);
 finish();
})();
