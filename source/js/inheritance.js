(()=>{
/* ---------- inheritance explorer ---------- */
(function(){let sel='Puppy';const tree=$('#inhTree'),panel=$('#inhPanel');
 const kids=p=>Object.keys(CL).filter(k=>CL[k].parent===p);
 function node(k){const ks=kids(k);return `<li><button class="cn" data-c="${k}" aria-pressed="${k===sel}">${k}</button>${ks.length?'<ul>'+ks.map(node).join('')+'</ul>':''}</li>`}
 function show(){tree.innerHTML=`<li><button class="cn" disabled style="opacity:.7">Object</button><ul>${node('Animal')}</ul></li>`;const ch=chain(sel);const rows=[];
  ch.forEach(k=>CL[k].fields.forEach(f=>rows.push({kind:'field',name:f[1],from:k,over:null})));
  const mm={};ch.forEach(k=>Object.keys(CL[k].methods).forEach(n=>{mm[n]={from:k,over:mm[n]?mm[n].from:null}}));
  Object.keys(mm).forEach(n=>rows.push({kind:'method',name:n+'()',from:mm[n].from,over:mm[n].over}));
  rows.push({kind:'method',name:'toString(), equals()...',from:'Object',over:null});
  const body=rows.map(r=>{let tag,cls;if(r.over&&r.from===sel){tag=`<span class="pill ovr">overrides ${r.over}</span>`;cls='pol'}else if(r.over){tag=`<span class="pill ovr">from ${r.from} (overrides ${r.over})</span>`;cls='pol'}else if(r.from===sel){tag='<span class="pill own">own</span>';cls='inh'}else{tag=`<span class="pill mute">inherited from ${r.from}</span>`;cls='muted'}
   return `<tr class="${r.from===sel?'':'inh'}" style="--c:var(--${cls})"><td><code>${r.name}</code></td><td>${r.kind}</td><td>${tag}</td></tr>`}).join('');
  const isa=['Object',...Object.keys(CL)].map(k=>{const y=k==='Object'||ch.includes(k);return `<span class="pill" style="--c:${y?'var(--good)':'var(--muted)'}">${sel} is-a ${k}: ${y?'yes':'no'}</span>`}).join(' ');
  const src=[`class ${sel}${CL[sel].parent?' extends '+CL[sel].parent:''} {`];
  CL[sel].fields.forEach(f=>src.push(`  ${f[0]} ${f[1]};`));
  Object.keys(CL[sel].methods).forEach(n=>{const ov=CL[sel].parent&&methodMap(CL[sel].parent)[n];if(ov)src.push('  @Override');src.push(`  void ${n}() { print("${CL[sel].methods[n]}"); }`)});
  src.push('}');
  panel.innerHTML=`<h4 style="font-size:20px;margin-bottom:8px">${['Object',...ch].join(' &rarr; ')}</h4><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">${isa}</div>
   <div class="scroll-x"><table class="memt"><tr><th>Member</th><th>Kind</th><th>Where from</th></tr>${body}</table></div>
   <div class="lbl" style="margin:12px 0 6px">What you actually write for ${sel}</div><div class="code">${codeHtml(src)}</div>`}
 tree.addEventListener('click',e=>{const b=e.target.closest('.cn');if(b&&b.dataset.c){sel=b.dataset.c;show()}});show()})();

const inhF=(n,t)=>[['name',n,'Animal'],['tricks',t,'Dog']];
const dd=v=>F('main()',V('Dog','d',v));
stepper($('#stepInh'),{color:'var(--inh)',
 lines:['class Animal {','    String name;','    Animal(String name) { this.name = name; }','}','class Dog extends Animal {','    int tricks;','    Dog(String name) {','        super(name);       // parent first','        this.tricks = 2;','    }','}','// in main:','Dog d = new Dog("Rex");'],
 start:{stack:M1(),heap:[],line:0,note:'Press <b>Next</b> to run <code>new Dog("Rex")</code>.'},
 steps:[
 {line:13,stack:[dd('?')],heap:[O('@1','Dog',inhF('null',0))],note:'<code>new</code> allocates <b>one</b> object with room for Animal\'s and Dog\'s fields, all at default values.'},
 {line:7,stack:[dd('?'),F('Dog(name)',V('Dog','this','@1'),V('String','name','"Rex"'))],heap:[O('@1','Dog',inhF('null',0))],note:'The <b>Dog</b> constructor starts. <code>this</code> is the new object.'},
 {line:8,stack:[dd('?'),F('Dog(name)',V('Dog','this','@1'),V('String','name','"Rex"')),F('Animal(name)',V('Dog','this','@1'),V('String','name','"Rex"'))],heap:[O('@1','Dog',inhF('null',0))],note:'<code>super(name)</code> calls the <b>Animal</b> constructor first, with the <b>same</b> <code>this</code>. The parent part gets ready before the child adds to it.'},
 {line:3,stack:[dd('?'),F('Dog(name)',V('Dog','this','@1'),V('String','name','"Rex"')),F('Animal(name)',V('Dog','this','@1'),V('String','name','"Rex"'))],heap:[O('@1','Dog',inhF('"Rex"',0))],flash:['name'],note:'Animal sets <code>name</code>. (Before this, Animal\'s own hidden <code>super()</code> ran Object\'s constructor.)'},
 {line:9,stack:[dd('?'),F('Dog(name)',V('Dog','this','@1'),V('String','name','"Rex"'))],heap:[O('@1','Dog',inhF('"Rex"',2))],flash:['tricks'],note:'Animal\'s frame is popped. Back in Dog, it sets its own field.'},
 {line:13,stack:[dd('@1')],heap:[O('@1','Dog',inhF('"Rex"',2))],note:'Constructors done. The address lands in <code>d</code>. Order: Object, then Animal, then Dog.'}]});

})();
