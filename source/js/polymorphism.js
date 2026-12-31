(()=>{
/* ---------- polymorphism lab ---------- */
(function(){const g=id=>$(id);
 function run(){const ref=g('#pRef').value,obj=g('#pObj').value,m=g('#pMeth').value;
  setCode(g('#pCode'),[`${ref} a = new ${obj}();`,`a.${m}();`]);
  const C=g('#pCompile'),R=g('#pRun'),tip=g('#pTip');tip.hidden=true;
  C.innerHTML='<h6>1. Compile time (looks at <code>'+ref+'</code>)</h6>';R.innerHTML='<h6>2. Run time (looks at the real <code>'+obj+'</code>)</h6>';
  if(!chain(obj).includes(ref)){C.className='phase fail';C.innerHTML+=`<div class="v">Error</div><div style="font:13px var(--mono)">incompatible types: ${obj} cannot be converted to ${ref}</div>`;R.className='phase';R.innerHTML+='<div class="v" style="color:var(--muted)">Never runs</div>';
   tip.hidden=false;tip.innerHTML=`A ${obj} is not a ${ref}, so the assignment itself is illegal. A variable can only hold its own type or a subclass.`;return}
  const rm=methodMap(ref);
  if(!rm[m]){C.className='phase fail';C.innerHTML+=`<div class="v">Error</div><div style="font:13px var(--mono)">cannot find symbol: method ${m}()<br>location: variable a of type ${ref}</div>`;R.className='phase';R.innerHTML+='<div class="v" style="color:var(--muted)">Never runs</div>';
   if(methodMap(obj)[m]){tip.hidden=false;tip.innerHTML=`The object <i>does</i> have ${m}(), but the compiler only trusts the variable's type. Fix: <code>((${methodMap(obj)[m]}) a).${m}();</code>`}return}
  C.className='phase pass';C.innerHTML+=`<div class="v">OK</div><div style="font-size:14px">${ref} has ${m}() (declared in ${rm[m]}).</div>`;
  const om=methodMap(obj)[m];R.className='phase pass';R.innerHTML+=`<div class="v">${esc(CL[om].methods[m])}</div><div style="font-size:14px">Ran <code>${om}.${m}()</code> because the object is a ${obj}${om!==obj?', which inherits it from '+om:''}.</div>`}
 ['#pRef','#pObj','#pMeth'].forEach(i=>g(i).addEventListener('change',run));run();
 const zoo=['Dog','Cat','Puppy','Animal'];
 setCode(g('#zooCode'),['Animal[] zoo = { new Dog(), new Cat(), new Puppy(), new Animal() };','for (Animal a : zoo) {','    a.makeSound();   // same line, different result each time','}']);
 let timers=[];const clear=()=>{timers.forEach(clearTimeout);timers=[];g('#zooOut').innerHTML=''};g('#zooClear').onclick=clear;
 g('#zooRun').onclick=()=>{clear();zoo.forEach((k,i)=>timers.push(setTimeout(()=>{g('#zooOut').insertAdjacentHTML('beforeend',`<div class="z"><span class="pill">${k}</span> &rarr; ${esc(CL[methodMap(k).makeSound].methods.makeSound)}</div>`)},i*450)))}})();

const pv=a=>M1(V('Animal','a',a));
stepper($('#stepPoly'),{color:'var(--pol)',
 lines:['class Animal { void makeSound() { print("..."); } }','class Dog extends Animal { void makeSound() { print("Woof"); } }','class Cat extends Animal { void makeSound() { print("Meow"); } }','// in main:','Animal a = new Dog();','a.makeSound();','a = new Cat();','a.makeSound();'],
 start:{stack:M1(),heap:[],line:0,note:'Press <b>Next</b> to follow the same call twice.'},
 steps:[
 {line:5,stack:pv('@1'),heap:[O('@1','Dog',[])],note:'Reference type is <b>Animal</b>. Object type is <b>Dog</b>. Legal, because a Dog is-an Animal (an automatic upcast).'},
 {line:6,stack:pv('@1'),heap:[O('@1','Dog',[])],note:'<b>Compile time</b>: javac asks "does <code>Animal</code> have makeSound()?" Yes, so it compiles. It never looks at the right-hand side.'},
 {line:[6,2],out:'Woof',stack:pv('@1'),heap:[O('@1','Dog',[])],note:'<b>Run time</b>: the JVM follows the address, reads the object header (Dog), looks in Dog\'s method table and runs <b>Dog\'s</b> makeSound(). This is dynamic dispatch.'},
 {line:7,stack:pv('@2'),heap:[O('@1','Dog',[],{gc:true}),O('@2','Cat',[])],note:'Now <code>a</code> points to a Cat. The old Dog is unreachable.'},
 {line:[8,3],out:'Meow',stack:pv('@2'),heap:[O('@1','Dog',[],{gc:true}),O('@2','Cat',[])],note:'<b>Same line of code</b>, different behaviour, because the object changed. That is polymorphism.'}]});

})();
