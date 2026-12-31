const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const KW=new Set('public private protected class extends implements interface abstract static final void int double boolean char long new return this super if else for while null true false import instanceof throw try catch'.split(' '));
function hl(s){const re=/(\/\/.*$)|("(?:[^"\\]|\\.)*")|(@\w+)|([A-Za-z_]\w*)|(\d+(?:\.\d+)?)/g;let o='',l=0,m;
  while((m=re.exec(s))){o+=esc(s.slice(l,m.index));l=re.lastIndex;const t=m[0];
    if(m[1])o+=`<i class="c">${esc(t)}</i>`;else if(m[2])o+=`<i class="s">${esc(t)}</i>`;else if(m[3])o+=`<i class="a">${t}</i>`;
    else if(m[4])o+=KW.has(t)?`<i class="k">${t}</i>`:(/^[A-Z]/.test(t)?`<i class="t">${t}</i>`:t);else o+=`<i class="n">${t}</i>`;}
  return o+esc(s.slice(l));}
const codeHtml=lines=>lines.map((l,i)=>`<div class="ln" data-l="${i+1}"><span class="no">${i+1}</span><span class="tx">${hl(l)||' '}</span></div>`).join('');
function setCode(el,lines){el.innerHTML=codeHtml(lines)}
function lit(el,ls){$$('.ln',el).forEach(n=>n.classList.toggle('on',ls.includes(+n.dataset.l)))}
const redraws=[];
/* ---------- shared class model ---------- */
const CL={
 Animal:{parent:null,fields:[['String','name']],methods:{eat:'Animal eats',makeSound:'...'}},
 Dog:{parent:'Animal',fields:[['int','tricks']],methods:{makeSound:'Woof!',fetch:'Dog fetches the ball'}},
 Cat:{parent:'Animal',fields:[],methods:{makeSound:'Meow!',purr:'Purrrr'}},
 Puppy:{parent:'Dog',fields:[],methods:{makeSound:'Yip yip!',chewShoes:'Puppy chews a shoe'}}};
const chain=c=>{const r=[];for(let k=c;k;k=CL[k].parent)r.unshift(k);return r};
const methodMap=c=>{const m={};chain(c).forEach(k=>Object.keys(CL[k].methods).forEach(n=>m[n]=k));return m};
/* ---------- stepper engine ---------- */
const V=(t,n,v)=>({t,n,v});
const F=(name,...vars)=>({name,vars});
const O=(id,cls,f,x={})=>({id,cls,f,...x});
function stepper(host,{lines,steps,start,color}){let i=0;host.innerHTML=`<div class="stepper" style="--c:${color||'var(--acc)'}"><div class="st-top"><div class="code st-code"></div><div class="memv"><svg class="arrows"></svg><div><h6>Stack (newest frame on top)</h6><div class="frames"></div></div><div><h6>Heap</h6><div class="objs"></div></div></div></div><div class="st-note"></div><div class="st-bar"><button class="btn ghost" data-a="prev">&larr; Back</button><button class="btn" data-a="next">Next &rarr;</button><button class="btn ghost" data-a="reset">Restart</button><span class="cnt"></span><div class="con"></div></div></div>`;
 const code=$('.st-code',host),frames=$('.frames',host),objs=$('.objs',host),note=$('.st-note',host),cnt=$('.cnt',host),con=$('.con',host),mem=$('.memv',host),svg=$('.arrows',host);
 setCode(code,lines);const ci=id=>'--r'+(((parseInt(id.slice(1))-1)%6)+1);
 function arrows(){const r=mem.getBoundingClientRect();if(!r.width)return;svg.setAttribute('width',r.width);svg.setAttribute('height',r.height);let h='';
  $$('.chip[data-ref]',mem).forEach(c=>{const card=$(`.obj[data-id="${c.dataset.ref}"]`,mem);if(!card)return;const a=c.getBoundingClientRect(),b=card.getBoundingClientRect();
   const x1=a.right-r.left,y1=a.top+a.height/2-r.top,x2=b.left-r.left,y2=b.top+18-r.top,d=Math.max(24,(x2-x1)/2);const col=`var(${ci(c.dataset.ref)})`;
   h+=`<path d="M${x1},${y1} C${x1+d},${y1} ${x2-d},${y2} ${x2},${y2}" style="stroke:${col};fill:none;stroke-width:2.5"/><polygon points="${x2},${y2} ${x2-9},${y2-5} ${x2-9},${y2+5}" style="fill:${col}"/>`});svg.innerHTML=h}
 function val(v,arrow=true){if(v===null)return '<span class="null">null</span>';if(v==='?')return '<span class="unset">?</span>';if(typeof v==='string'&&/^@\d+$/.test(v))return `<span class="chip" ${arrow?`data-ref="${v}"`:''} style="--rc:var(${ci(v)})">${v}</span>`;return esc(v)}
 function render(){const s=i?steps[i-1]:start;
  frames.innerHTML=[...s.stack].reverse().map(f=>`<div class="frame"><div class="fh">${esc(f.name)}</div>${f.vars.length?f.vars.map(v=>`<div class="var"><span class="vt">${esc(v.t)}</span><span class="vn">${esc(v.n)}</span><span class="vv">${val(v.v)}</span></div>`).join(''):'<div class="var unset">no variables yet</div>'}</div>`).join('');
  objs.innerHTML=s.heap.length?s.heap.map(o=>`<div class="obj ${o.gc?'gc':''}" data-id="${o.id}" style="--rc:var(${ci(o.id)})"><div class="oh"><span>${o.cls}</span><span>${o.id}</span></div>${o.f.length?'<table>'+o.f.map(f=>`<tr><td>${f[0]}${f[2]?` <span class="fr">from ${f[2]}</span>`:''}</td><td class="${(s.flash||[]).includes(f[0])?'fl':''}">${val(f[1],false)}</td></tr>`).join('')+'</table>':'<div class="none">no fields</div>'}${o.gc?'<div class="none">unreachable: the garbage collector can reclaim it</div>':''}</div>`).join(''):'<div class="unset" style="font-size:13px">No objects yet</div>';
  lit(code,s.line?[].concat(s.line):[]);note.className='st-note'+(s.err?' err':'');note.innerHTML=s.note;cnt.textContent=`Step ${i} / ${steps.length}`;
  const outs=steps.slice(0,i).filter(x=>x.out!==undefined);con.innerHTML=outs.length?outs.map(x=>x.err?`<span class="e">${esc(x.out)}</span>`:esc(x.out)).join('\n'):'<span style="opacity:.5">console output appears here</span>';
  $('[data-a=prev]',host).disabled=i===0;$('[data-a=next]',host).disabled=i===steps.length;requestAnimationFrame(arrows)}
 host.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;if(a==='next'&&i<steps.length)i++;if(a==='prev'&&i>0)i--;if(a==='reset')i=0;render()});
 if(window.ResizeObserver)new ResizeObserver(arrows).observe(mem);redraws.push(arrows);render()}

const M1=(...v)=>[F('main()',...v)];
const dog=(id,name,age,x)=>O(id,'Dog',[['name','"'+name+'"'],['age',age]],x);
/* =================== DATA STRUCTURES =================== */
const shown=v=>v===' '?'\u2423':v;
function cellsH(vals,o={}){const p=o.ptr||{},k=o.cls||{};return `<div class="cellrow${o.sm?' sm':''}">`+vals.map((v,i)=>`<div class="cell ${k[i]||''}">${p[i]?`<span class="pt">${esc(p[i])}</span>`:''}<span class="v">${esc(shown(String(v)))}</span><span class="ix">${i}</span></div>`).join('')+'</div>'}
function ptrs(o){const p={};Object.entries(o).forEach(([n,i])=>{if(i==null)return;p[i]=p[i]?p[i]+','+n:n});return p}
function barsH(a,o={}){const k=o.cls||{},mn=Math.min(...a),mx=Math.max(...a),rng=mx-mn||1;return '<div class="bars">'+a.map((v,i)=>`<div class="bcol ${k[i]||''}"><div class="bar" style="height:${14+(v-mn)/rng*120}px"></div><span class="bv">${v}</span><span class="ix">${i}</span></div>`).join('')+'</div>'}
function gridH(g,o={}){const k=o.cls||{},ord=o.ord||{},cols=Math.max(...g.map(r=>r.length));
 let h='<div class="scroll-x"><table class="gtab"><tr><th></th>'+Array.from({length:cols},(_,c)=>`<th>c=${c}</th>`).join('')+(o.rowSum?'<th class="sum">rowSum</th>':'')+'</tr>';
 g.forEach((row,r)=>{h+=`<tr><th>r=${r}</th>`+Array.from({length:cols},(_,c)=>c<row.length?`<td class="${k[r+','+c]||''}"${o.click?` data-r="${r}" data-c="${c}" tabindex="0"`:''}>${row[c]}${ord[r+','+c]!=null?`<small>${ord[r+','+c]}</small>`:''}</td>`:'<td class="none"></td>').join('')+(o.rowSum?`<td class="sum">${o.rowSum[r]??''}</td>`:'')+'</tr>'});
 if(o.colSum)h+='<tr><th class="sum">colSum</th>'+Array.from({length:cols},(_,c)=>`<td class="sum">${o.colSum[c]??''}</td>`).join('')+'</tr>';
 return h+'</table></div>'}

/* ---------- generic algorithm tracer ---------- */
function tracer(host,cfg){let steps=[],i=0,timer=null;
 host.innerHTML=`<div class="lab"><div class="row"><label class="fld">algorithm<select class="t-alg">${cfg.algos.map((a,k)=>`<option value="${k}">${esc(a.name)}</option>`).join('')}</select></label><label class="fld">${esc(cfg.label)}${cfg.area?`<textarea class="t-in" rows="${cfg.area}" cols="36" spellcheck="false"></textarea>`:`<input class="t-in" size="${cfg.size||22}">`}</label><button class="btn ghost t-load" type="button">Use this input</button></div>
 <div class="tr-grid"><div class="code t-code"></div><div class="t-right"><div class="t-vis"></div><div class="vars t-vars"></div></div></div>
 <div class="st-note t-note"></div>
 <div class="st-bar"><button class="btn ghost" data-a="prev" type="button">&larr; Back</button><button class="btn" data-a="next" type="button">Step &rarr;</button><button class="btn ghost" data-a="play" type="button">Play</button><button class="btn ghost" data-a="reset" type="button">Restart</button><span class="cnt"></span></div></div>`;
 const q=s=>$(s,host);
 function stop(){clearInterval(timer);timer=null;q('[data-a=play]').textContent='Play'}
 function load(){stop();const algo=cfg.algos[+q('.t-alg').value];setCode(q('.t-code'),algo.code);try{steps=algo.gen((algo.parse||cfg.parse)(q('.t-in').value))}catch(e){steps=[{line:0,html:'',vars:{},note:esc(e.message),err:true}]}i=0;show()}
 function show(){const s=steps[i];lit(q('.t-code'),s.line?[].concat(s.line):[]);q('.t-vis').innerHTML=s.html;q('.t-vars').innerHTML=Object.entries(s.vars||{}).map(([k,v])=>`<span>${esc(k)} = <b>${esc(v)}</b></span>`).join('');const n=q('.t-note');n.className='st-note t-note'+(s.err?' err':'');n.innerHTML=s.note;q('.cnt').textContent=`Step ${i+1} / ${steps.length}`;q('[data-a=prev]').disabled=i===0;q('[data-a=next]').disabled=i>=steps.length-1}
 host.addEventListener('click',e=>{if(e.target.closest('.t-load'))return load();const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='play'){if(timer)return stop();if(i>=steps.length-1)i=0;b.textContent='Pause';timer=setInterval(()=>{if(i>=steps.length-1)return stop();i++;show()},cfg.speed||800);return show()}
  stop();if(a==='next'&&i<steps.length-1)i++;if(a==='prev'&&i>0)i--;if(a==='reset')i=0;show()});
 q('.t-alg').addEventListener('change',()=>{q('.t-in').value=cfg.algos[+q('.t-alg').value].def;load()});
 q('.t-in').addEventListener('keydown',e=>{if(e.key==='Enter'&&!cfg.area){e.preventDefault();load()}});
 q('.t-in').value=cfg.algos[0].def;load()}

/* ---------- quizzes ---------- */
function mountQuiz(el,list){let st={};
 function render(){el.innerHTML=list.map((x,i)=>`<div class="qq" data-i="${i}"><h5>${i+1}. ${esc(x.q)}${x.tag?' <span class="pill" style="--c:var(--pol)">college prep</span>':''}</h5>${x.c?`<div class="code nonum">${codeHtml(x.c)}</div>`:''}<div class="opts">${x.o.map((t,j)=>`<button class="opt" data-j="${j}">${esc(t)}</button>`).join('')}</div><div class="why" hidden></div></div>`).join('')+`<div class="qbar"><span class="score"></span><button class="btn ghost" data-reset>Start over</button></div>`;st={};score()}
 function score(){const n=Object.keys(st).length,r=Object.values(st).filter(Boolean).length;$('.score',el).textContent=n?`${r} / ${list.length} correct${n<list.length?' so far':''}`:`${list.length} questions`}
 el.addEventListener('click',e=>{if(e.target.closest('[data-reset]'))return render();const b=e.target.closest('.opt');if(!b)return;const card=b.closest('.qq'),i=+card.dataset.i,j=+b.dataset.j;if(i in st)return;const ok=j===list[i].a;st[i]=ok;
  $$('.opt',card).forEach((o,k)=>{o.disabled=true;if(k===list[i].a)o.classList.add('right')});if(!ok)b.classList.add('wrong');const w=$('.why',card);w.hidden=false;w.textContent=(ok?'Correct. ':'Not quite. ')+list[i].w;score()});
 render()}


const IA=(id,vals,x)=>O(id,'int[]',vals.map((v,k)=>['['+k+']',v]),x);
function tableH(cols,rows,o={}){return '<div class="scroll-x"><table class="ttab"><tr>'+cols.map(c=>`<th>${esc(c)}</th>`).join('')+'</tr>'+rows.map((r,i)=>`<tr class="${o.hiLast&&i===rows.length-1?'on':''}">${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')+'</table></div>'}
function jd(x){if(!isFinite(x))return isNaN(x)?'NaN':(x>0?'Infinity':'-Infinity');if(Number.isInteger(x))return (x===0?0:x).toFixed(1);return String(x)}
function intParse(lo,hi){return s=>{const t=s.trim();if(!/^-?\d+$/.test(t))throw Error('Type a whole number.');const v=parseInt(t,10);if(v<lo||v>hi)throw Error(`Use a number from ${lo} to ${hi} so the trace stays readable.`);return v}}
const TQ={},CARDS=[],QZ=[];
