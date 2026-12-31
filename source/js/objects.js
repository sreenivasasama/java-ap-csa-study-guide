(()=>{
/* ---------- objects demo ---------- */
(function(){let dogs=[{n:'Rex',a:3},{n:'Luna',a:5}],cnt=2;const cards=$('#objCards');
 function render(){cards.innerHTML=dogs.map((d,i)=>`<div class="dog"><span class="vn">d${i+1}</span><span class="nm">${esc(d.n)}</span><span class="ag">age = ${d.a}</span><button class="btn ghost" data-i="${i}">d${i+1}.birthday()</button></div>`).join('');
  $('#objCount').textContent=cnt;const l=dogs[dogs.length-1];setCode($('#objLine'),[`Dog d${dogs.length} = new Dog("${l.n}", ${l.a});   // Dog.count is now ${cnt}`])}
 cards.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;dogs[+b.dataset.i].a++;render()});
 $('#objForm').addEventListener('submit',e=>{e.preventDefault();if(dogs.length>=8){dogs.shift()}
   const n=$('#objName').value.trim()||'Dog';const a=Math.max(0,Math.min(20,parseInt($('#objAge').value)||0));dogs.push({n,a});cnt++;render()});
 render()})();

})();
