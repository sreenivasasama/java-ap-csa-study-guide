(()=>{
/* ---------- array playground ---------- */
(function(){let type='int',arr=Array(5).fill('0'),last='int[] a = new int[5];';const D={int:'0',double:'0.0',boolean:'false',String:'null'};
 const box=$('#apCells'),msg=$('#apMsg');
 function say(t,c){msg.className='msg '+(c||'');msg.innerHTML=t}
 function draw(hl,c='on'){box.innerHTML=arr.length?cellsH(arr,{cls:hl!=null?{[hl]:c}:{}}):'<span class="unset">an empty array: no slots at all</span>';$('#apLen').textContent=arr.length;setCode($('#apLine'),[last])}
 $('#apNew').onclick=()=>{type=$('#apType').value;const n=parseInt($('#apSize').value);if(isNaN(n)||n<0){last=`${type}[] a = new ${type}[${isNaN(n)?'?':n}];`;draw();return say('Exception: NegativeArraySizeException. A size must be 0 or more.','err')}if(n>12)return say('Keep it to 12 or fewer here so it fits on screen.','');arr=Array(n).fill(D[type]);last=`${type}[] a = new ${type}[${n}];`;draw();say(`A new ${type} array of length ${n}. Every slot starts at the default value <b>${D[type]}</b>${type==='String'?': no String objects exist yet, just empty references':''}.`,'ok')};
 $('#apInit').onclick=()=>{type='int';$('#apType').value='int';arr=['4','8','15','16','23','42'];last='int[] a = {4, 8, 15, 16, 23, 42};';draw();say('An initializer list creates and fills the array in one step. Its length is the number of values: 6.','ok')};
 const idx=()=>parseInt($('#apIdx').value);
 function inside(i,code){if(isNaN(i)){say('Type an index first.','');return false}if(i<0||i>=arr.length){last=code;draw();say(`Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ${i} out of bounds for length ${arr.length}`,'err');return false}return true}
 $('#apSet').onclick=()=>{const i=idx(),raw=$('#apVal').value.trim();let v;
  if(type==='int'){if(!/^-?\d+$/.test(raw))return say(`error: incompatible types: ${esc(raw)||'(empty)'} is not an int`,'err');v=String(parseInt(raw))}
  else if(type==='double'){const x=Number(raw);if(raw===''||isNaN(x))return say('error: that is not a number','err');v=Number.isInteger(x)?x.toFixed(1):String(x)}
  else if(type==='boolean'){if(raw!=='true'&&raw!=='false')return say('error: a boolean can only be true or false','err');v=raw}
  else v=raw==='null'?'null':'"'+raw.replace(/"/g,'')+'"';
  const code=`a[${isNaN(i)?'?':i}] = ${v};`;if(!inside(i,code))return;arr[i]=v;last=code;draw(i,'hit');say(`Stored ${esc(v)} in slot ${i}. The other slots are unchanged.`,'ok')};
 $('#apGet').onclick=()=>{const i=idx(),code=`System.out.println(a[${isNaN(i)?'?':i}]);`;if(!inside(i,code))return;last=code;draw(i);say(`Prints <b>${esc(arr[i])}</b>.`+(arr[i]==='null'?` Calling a method on it, such as a[${i}].length(), would throw NullPointerException.`:''),'ok')};
 draw();say('The array has length 5, so its last index is 4. Press <b>print a[i]</b> with i = 5 and see what happens.','')})();

/* ---------- array algorithms ---------- */
const numParse=max=>s=>{const a=s.split(/[\s,]+/).filter(Boolean).map(x=>{const v=Number(x);if(!Number.isInteger(v)||Math.abs(v)>999)throw Error(`"${x}" is not a whole number between -999 and 999.`);return v});if(a.length<2)throw Error('Enter at least 2 numbers, separated by commas.');if(a.length>max)throw Error(`Use ${max} numbers or fewer so the trace stays readable.`);return a};
function genSum(a){const st=[],n=a.length;let sum=0;const P=(line,i,note,all)=>{const cls={};a.forEach((_,k)=>{if(all||(i!=null&&k<i))cls[k]='hit'});if(i!=null&&!all)cls[i]='on';st.push({line,html:cellsH(a,{ptr:i!=null&&!all?{[i]:'i'}:{},cls}),vars:{i:i??'–',sum,'a.length':n},note})};
 P(1,null,'An <b>accumulator</b> starts at 0.');
 for(let i=0;i<n;i++){P(2,i,`i = ${i}, and ${i} < ${n}, so enter the loop.`);sum+=a[i];P(3,i,`sum += a[${i}] (${a[i]}), so sum is now ${sum}.`)}
 P(5,null,`Loop done. avg = (double) ${sum} / ${n} = <b>${+(sum/n).toFixed(3)}</b>. ${sum%n?`Without the (double) cast, int division would give ${Math.trunc(sum/n)}: the decimal part is thrown away.`:'This one divides evenly; try 1, 2 to see what int division does without the cast.'}`,true);return st}
function genMax(a){const st=[],n=a.length;let max=a[0],mi=0;const P=(line,i,note)=>{const cls={};if(i!=null)cls[i]='on';cls[mi]='hit';st.push({line,html:cellsH(a,{ptr:ptrs({i,best:mi}),cls}),vars:{i:i??'–',max},note})};
 P(1,null,`Start with the first element, a[0] = ${a[0]}, as the best so far. (Starting at 0 would be wrong if every number were negative.)`);
 for(let i=1;i<n;i++){const big=a[i]>max;P(3,i,`Is a[${i}] (${a[i]}) > max (${max})? ${big?'Yes.':'No, keep max.'}`);if(big){max=a[i];mi=i;P(4,i,`New best: max = ${max}.`)}}
 P(2,null,`The loop ends. Largest value: <b>${max}</b>, first found at index ${mi}. (Using > rather than >= keeps the first one.)`);return st}
function genRevArr(a0){const a=[...a0],st=[];let lo=0,hi=a.length-1,temp='–';const P=(line,note,cls={})=>st.push({line,html:cellsH([...a],{ptr:lo<=hi?ptrs({lo,hi}):{},cls}),vars:{lo,hi,temp},note});
 P(1,'Two pointers, one at each end.');
 while(lo<hi){temp=a[lo];P(3,`Save a[${lo}] (${temp}) in temp before it is overwritten.`,{[lo]:'on'});a[lo]=a[hi];P(4,`Copy a[${hi}] into a[${lo}]. For a moment ${a[hi]} appears twice: without temp, ${temp} would be lost.`,{[lo]:'bad',[hi]:'on'});a[hi]=temp;P(5,`Put temp into a[${hi}]. Swap complete.`,{[lo]:'hit',[hi]:'hit'});lo++;hi--;P([6,7],'Move both pointers inward.')}
 P(2,'lo < hi is false. The array is reversed <b>in place</b>, with no second array.');return st}
function genShift(a0){const a=[...a0],st=[],n=a.length;let first='–';const P=(line,i,note,cls={})=>st.push({line,html:cellsH([...a],{ptr:i!=null?{[i]:'i'}:{},cls}),vars:{i:i??'–',first},note});
 first=a[0];P(1,null,`Save a[0] (${first}): it would be overwritten otherwise.`,{0:'on'});
 for(let i=0;i<n-1;i++){a[i]=a[i+1];P(3,i,`a[${i}] = a[${i+1}]: copy the right neighbour one step left.`,{[i]:'hit',[i+1]:'on'})}
 a[n-1]=first;P(5,null,`The loop stops at i < a.length − 1, because a[i + 1] would go out of bounds. Put the saved value at the end: every element moved one place left (a <b>rotation</b>).`,{[n-1]:'hit'});return st}
function genDup(a){const st=[],n=a.length;let dup=false,cmp=0;
 st.push({line:1,html:cellsH(a),vars:{dup},note:'Compare every pair once: i picks an element, j scans everything to its right.'});
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){cmp++;const s=a[i]===a[j];if(s)dup=true;st.push({line:s?[4,5]:4,html:cellsH(a,{ptr:ptrs({i,j}),cls:{[i]:s?'hit':'on',[j]:s?'hit':'sel'}}),vars:{i,j,dup,comparisons:cmp},note:`a[${i}] (${a[i]}) == a[${j}] (${a[j]})? ${s?'<b>Yes: duplicate found.</b>':'No.'}`})}
 st.push({line:8,html:cellsH(a),vars:{dup,comparisons:cmp},note:`Done: ${cmp} comparisons for ${n} elements, which is n(n−1)/2. Double the array and the work roughly quadruples: O(n²). A <code>break</code> or <code>return true</code> could stop at the first match.`});return st}
tracer($('#trArr'),{label:'int[] a =',size:24,parse:numParse(10),algos:[
 {name:'Sum and average',def:'4, 8, 15, 16, 23, 41',gen:genSum,code:['int sum = 0;','for (int i = 0; i < a.length; i++) {','    sum += a[i];','}','double avg = (double) sum / a.length;']},
 {name:'Find the maximum',def:'7, 2, 19, 4, 19, 11',gen:genMax,code:['int max = a[0];','for (int i = 1; i < a.length; i++) {','    if (a[i] > max) {','        max = a[i];','    }','}']},
 {name:'Reverse in place (swap)',def:'1, 2, 3, 4, 5, 6',gen:genRevArr,code:['int lo = 0, hi = a.length - 1;','while (lo < hi) {','    int temp = a[lo];','    a[lo] = a[hi];','    a[hi] = temp;','    lo++;','    hi--;','}']},
 {name:'Rotate left by one (shift)',def:'10, 20, 30, 40, 50',gen:genShift,code:['int first = a[0];','for (int i = 0; i < a.length - 1; i++) {','    a[i] = a[i + 1];','}','a[a.length - 1] = first;']},
 {name:'Any duplicates? (all pairs)',def:'5, 3, 9, 3, 7',gen:genDup,code:['boolean dup = false;','for (int i = 0; i < a.length; i++) {','    for (int j = i + 1; j < a.length; j++) {','        if (a[i] == a[j]) {','            dup = true;','        }','    }','}']}]});

/* ---------- sorting ---------- */
const doneTo=k=>Object.fromEntries(Array.from({length:k},(_,x)=>[x,'done']));
function genSel(a0){const a=[...a0],st=[],n=a.length;let cmp=0;const B=cls=>barsH([...a],{cls});
 for(let i=0;i<n-1;i++){let m=i;st.push({line:2,html:B({...doneTo(i),[i]:'min'}),vars:{i,minIdx:m,comparisons:cmp},note:`Pass ${i+1}: assume a[${i}] (${a[i]}) is the smallest of the unsorted part.`});
  for(let j=i+1;j<n;j++){cmp++;const sm=a[j]<a[m];st.push({line:sm?[4,5]:4,html:B({...doneTo(i),[m]:'min',[j]:'on'}),vars:{i,j,minIdx:sm?j:m,comparisons:cmp},note:`Is a[${j}] (${a[j]}) < a[minIdx] (${a[m]})? ${sm?'Yes: new smallest.':'No.'}`});if(sm)m=j}
  const was=m;[a[i],a[m]]=[a[m],a[i]];st.push({line:[8,9,10],html:B(doneTo(i+1)),vars:{i,minIdx:was,comparisons:cmp},note:was===i?`a[${i}] was already the smallest. It is now in its final place.`:`Swap a[${i}] and a[${was}]. Green bars are in their final place and never move again.`})}
 st.push({line:11,html:B(doneTo(n)),vars:{comparisons:cmp},note:`Sorted. Selection sort always makes n(n−1)/2 = ${n*(n-1)/2} comparisons, even if the array started sorted.`});return st}
function genIns(a0){const a=[...a0],st=[],n=a.length;let cmp=0;const B=cls=>barsH([...a],{cls});
 st.push({line:1,html:B({0:'done'}),vars:{comparisons:0},note:'One element on its own is already sorted. Grow the sorted part (green) one element at a time.'});
 for(let i=1;i<n;i++){const key=a[i];let j=i-1;st.push({line:[2,3],html:B({...doneTo(i),[i]:'key'}),vars:{i,key,j,comparisons:cmp},note:`Take key = a[${i}] (${key}). Where does it belong in the green part?`});
  while(j>=0){cmp++;if(a[j]>key){st.push({line:4,html:B({...doneTo(i+1),[j]:'on'}),vars:{i,key,j,comparisons:cmp},note:`a[${j}] (${a[j]}) > key (${key}), so shift it one place right.`});a[j+1]=a[j];st.push({line:[5,6],html:B({...doneTo(i+1),[j+1]:'on'}),vars:{i,key,j:j-1,comparisons:cmp},note:`a[${j+1}] = a[${j}]. ${a[j]} appears twice for a moment; key is safe in its own variable.`});j--}
   else{st.push({line:4,html:B({...doneTo(i+1),[j]:'on'}),vars:{i,key,j,comparisons:cmp},note:`a[${j}] (${a[j]}) is not > ${key}. Stop shifting.`});break}}
  a[j+1]=key;st.push({line:8,html:B({...doneTo(i+1),[j+1]:'key'}),vars:{i,key,j,comparisons:cmp},note:`Drop key into a[${j+1}].`})}
 st.push({line:9,html:B(doneTo(n)),vars:{comparisons:cmp},note:`Sorted with ${cmp} comparisons. On already sorted input insertion sort needs only n − 1 = ${n-1}; on reversed input, n(n−1)/2 = ${n*(n-1)/2}.`});return st}
tracer($('#trSort'),{label:'int[] a =',size:26,speed:650,parse:numParse(9),algos:[
 {name:'Selection sort',def:'29, 10, 14, 37, 13, 5, 22',gen:genSel,code:['for (int i = 0; i < a.length - 1; i++) {','    int minIdx = i;','    for (int j = i + 1; j < a.length; j++) {','        if (a[j] < a[minIdx]) {','            minIdx = j;','        }','    }','    int temp = a[i];','    a[i] = a[minIdx];','    a[minIdx] = temp;','}']},
 {name:'Insertion sort',def:'29, 10, 14, 37, 13, 5, 22',gen:genIns,code:['for (int i = 1; i < a.length; i++) {','    int key = a[i];','    int j = i - 1;','    while (j >= 0 && a[j] > key) {','        a[j + 1] = a[j];','        j--;','    }','    a[j + 1] = key;','}']}]});

/* ---------- search race ---------- */
(function(){const A=Array.from({length:24},(_,k)=>2+3*k);let tm=null;
 function linF(t){const f=[];for(let k=0;k<A.length;k++){const cls={};for(let x=0;x<k;x++)cls[x]='dim';const hit=A[k]===t;cls[k]=hit?'hit':'on';f.push({cls,ptr:{[k]:'i'},found:hit});if(hit)break}return f}
 function binF(t){const f=[];let lo=0,hi=A.length-1;while(lo<=hi){const mid=Math.floor((lo+hi)/2),cls={};A.forEach((_,x)=>{if(x<lo||x>hi)cls[x]='dim'});const hit=A[mid]===t;cls[mid]=hit?'hit':'on';f.push({cls,ptr:ptrs({lo,mid,hi}),found:hit});if(hit)break;if(A[mid]<t)lo=mid+1;else hi=mid-1}return f}
 function frame(el,cnt,f,k){const fr=f[Math.min(k,f.length-1)];$(el).innerHTML=cellsH(A,{sm:true,cls:fr?fr.cls:{},ptr:fr?fr.ptr:{}});$(cnt).textContent=`${Math.min(k+1,f.length)} check${Math.min(k+1,f.length)===1?'':'s'}`}
 function idle(){$('#raceLin').innerHTML=cellsH(A,{sm:true});$('#raceBin').innerHTML=cellsH(A,{sm:true});$('#raceLc').textContent='0 checks';$('#raceBc').textContent='0 checks'}
 $('#raceGo').onclick=()=>{clearInterval(tm);const t=parseInt($('#raceT').value);if(isNaN(t)){$('#raceOut').textContent='Type a whole number to search for.';return}
  const L=linF(t),B=binF(t),end=Math.max(L.length,B.length);let k=0;$('#raceOut').className='msg';$('#raceOut').textContent='Racing...';
  const tick=()=>{frame('#raceLin','#raceLc',L,k);frame('#raceBin','#raceBc',B,k);k++;if(k>=end){clearInterval(tm);const lf=L[L.length-1].found;$('#raceOut').className='msg ok';$('#raceOut').innerHTML=`${lf?`Found ${t}.`:`${t} is not in the array.`} Linear search: <b>${L.length}</b> checks. Binary search: <b>${B.length}</b> checks. ${lf?'':'Binary search knew it was missing once lo passed hi.'}`}};
  tick();tm=setInterval(tick,550)};
 idle()})();

const a3=[V('int[]','a','@1')];
stepper($('#stepArr'),{color:'var(--arr)',
 lines:['int[] a = {4, 8, 15};','int[] b = a;','b[0] = 99;','int[] c = Arrays.copyOf(a, a.length);','c[1] = 0;','Dog[] pack = new Dog[2];','pack[0] = new Dog("Rex", 3);'],
 start:{stack:M1(),heap:[],line:0,note:'Press <b>Next</b>. Watch how many array objects exist at each step.'},
 steps:[
 {line:1,stack:M1(...a3),heap:[IA('@1',[4,8,15])],note:'One array object on the heap. <code>a</code> holds its address.'},
 {line:2,stack:M1(...a3,V('int[]','b','@1')),heap:[IA('@1',[4,8,15])],note:'<code>b = a</code> copies the <b>address</b>. Still only one array.'},
 {line:3,stack:M1(...a3,V('int[]','b','@1')),heap:[IA('@1',[99,8,15])],flash:['[0]'],note:'Changing <code>b[0]</code> changes <code>a[0]</code> too: same array. This is <b>aliasing</b>.'},
 {line:4,stack:M1(...a3,V('int[]','b','@1'),V('int[]','c','@2')),heap:[IA('@1',[99,8,15]),IA('@2',[99,8,15])],note:'<code>Arrays.copyOf</code> (or a loop) builds a <b>second</b> array with the same values.'},
 {line:5,stack:M1(...a3,V('int[]','b','@1'),V('int[]','c','@2')),heap:[IA('@1',[99,8,15]),IA('@2',[99,0,15])],flash:['[1]'],note:'Changing the copy leaves the original alone.'},
 {line:6,stack:M1(...a3,V('int[]','b','@1'),V('int[]','c','@2'),V('Dog[]','pack','@3')),heap:[IA('@1',[99,8,15]),IA('@2',[99,0,15]),O('@3','Dog[]',[['[0]',null],['[1]',null]])],note:'An array of objects holds <b>references</b>. <code>new Dog[2]</code> creates the array, but <b>zero</b> Dogs: both slots are <code>null</code>.'},
 {line:7,stack:M1(...a3,V('int[]','b','@1'),V('int[]','c','@2'),V('Dog[]','pack','@3')),heap:[IA('@1',[99,8,15]),IA('@2',[99,0,15]),O('@3','Dog[]',[['[0]','@4'],['[1]',null]]),dog('@4','Rex',3)],flash:['[0]'],note:'Now slot 0 points to a real Dog. <code>pack[1]</code> is still <code>null</code>, so <code>pack[1].getName()</code> would throw NullPointerException.'}]});

})();
