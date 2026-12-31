(()=>{
/* factorial on the stack */
const fr=(n,ret)=>F(`fact(${n})`,V('int','n',n),...(ret!==undefined?[V('↩','returns',ret)]:[]));
const mx=v=>F('main()',V('int','x',v));
const S=[];
S.push({line:8,stack:[mx('?'),fr(4)],heap:[],note:'main calls <code>fact(4)</code>: a frame with n = 4.'});
S.push({line:5,stack:[mx('?'),fr(4),fr(3)],heap:[],note:'4 is not ≤ 1, so the recursive case runs: <code>4 * fact(3)</code>. fact(4) waits for fact(3).'});
S.push({line:5,stack:[mx('?'),fr(4),fr(3),fr(2)],heap:[],note:'fact(3) needs fact(2). Each frame has its <b>own</b> n.'});
S.push({line:5,stack:[mx('?'),fr(4),fr(3),fr(2),fr(1)],heap:[],note:'fact(2) needs fact(1). Four fact frames are now waiting on the stack.'});
S.push({line:[2,3],stack:[mx('?'),fr(4),fr(3),fr(2),fr(1,1)],heap:[],note:'n is 1: the <b>base case</b>. Return 1 without recursing. Now the stack unwinds.'});
S.push({line:5,stack:[mx('?'),fr(4),fr(3),fr(2,2)],heap:[],note:'fact(1)\'s frame is popped. fact(2) computes 2 * 1 = 2 and returns it.'});
S.push({line:5,stack:[mx('?'),fr(4),fr(3,6)],heap:[],note:'fact(3) computes 3 * 2 = 6.'});
S.push({line:5,stack:[mx('?'),fr(4,24)],heap:[],note:'fact(4) computes 4 * 6 = 24.'});
S.push({line:8,stack:[mx(24)],heap:[],note:'Back in main: <code>x</code> is <b>24</b>. The work happened on the way back up.'});
stepper($('#stepFact'),{color:'var(--grd)',lines:['static int fact(int n) {','    if (n <= 1) {','        return 1;                  // base case','    }','    return n * fact(n - 1);        // recursive case','}','// in main:','int x = fact(4);'],start:{stack:[mx('?')],heap:[],line:0,note:'Predict first: how many fact frames will be on the stack at the deepest point?'},steps:S});

/* generic recursion tracer */
const fmt=v=>typeof v==='string'?`"${v}"`:String(v);
function treeH(calls,cur){return '<div class="ctree">'+calls.map(c=>`<div class="cnode ${c.st} ${c===cur?'cur':''}" style="margin-left:${c.depth*22}px"><code>${esc(c.label)}</code><span>${c.st==='run'?'running':c.st==='wait'?'waiting':c.ret===undefined?'finished':'returned '+esc(fmt(c.ret))}</span></div>`).join('')+'</div>'}
function recSteps(arg,spec){const st=[],calls=[];let out='';
 const snap=(line,note,me)=>st.push({line,html:treeH(calls,me)+(spec.out?`<div class="lbl" style="margin:8px 0 4px">Output</div><pre class="outp">${esc(out)}<span class="cur"></span></pre>`:''),vars:{calls:calls.length,depth:me?me.depth+1:0},note});
 function go(a,depth){const me={label:spec.label(a),depth,st:'run'};calls.push(me);snap(1,`Call <code>${esc(me.label)}</code>.`,me);
  const api={snap:(line,note)=>snap(line,note,me),print:(v,line)=>{out+=v;snap(line,`Print "${esc(v.trim())}".`,me)},rec:(b,line,note)=>{me.st='wait';snap(line,note||`${esc(me.label)} pauses and calls ${esc(spec.label(b))}.`,me);const v=go(b,depth+1);me.st='run';snap(line,`Back in ${esc(me.label)}${v===undefined?'':`: the call returned ${esc(fmt(v))}`}.`,me);return v}};
  const r=spec.body(a,api);me.st='done';me.ret=r;snap(spec.retLine(a),`${esc(me.label)} ${r===undefined?'finishes':'returns '+esc(fmt(r))}.`,me);return r}
 go(arg,0);st[st.length-1].note+=spec.end?' '+spec.end:'';return st}
tracer($('#trRec'),{label:'argument =',size:10,speed:700,parse:intParse(0,5),algos:[
 {name:'printDown(n)',def:'3',gen:n=>recSteps(n,{out:1,label:n=>`printDown(${n})`,retLine:n=>n===0?3:7,end:'Print before the call: numbers come out in calling order.',body:(n,api)=>{if(n===0){api.snap(3,'n is 0: base case, return without recursing.');return}api.print(n+' ',5);api.rec(n-1,6)}}),code:['static void printDown(int n) {','    if (n == 0) {','        return;                   // base case','    }','    System.out.print(n + " ");','    printDown(n - 1);','}']},
 {name:'printUp(n)',def:'3',gen:n=>recSteps(n,{out:1,label:n=>`printUp(${n})`,retLine:n=>n===0?3:7,end:'Print after the call: numbers come out in reverse calling order.',body:(n,api)=>{if(n===0){api.snap(3,'n is 0: base case, return without recursing.');return}api.rec(n-1,5);api.print(n+' ',6)}}),code:['static void printUp(int n) {','    if (n == 0) {','        return;                   // base case','    }','    printUp(n - 1);','    System.out.print(n + " ");','}']},
 {name:'sumDigits(n)',def:'4072',parse:intParse(0,99999999),gen:n=>recSteps(n,{label:n=>`sumDigits(${n})`,retLine:n=>n<10?3:5,body:(n,api)=>{if(n<10){api.snap(3,`${n} < 10: base case, return ${n}.`);return n}const v=api.rec(Math.trunc(n/10),5,`${n} % 10 is ${n%10}, but first it needs sumDigits(${Math.trunc(n/10)}).`);return n%10+v}}),code:['static int sumDigits(int n) {','    if (n < 10) {','        return n;                       // base case','    }','    return n % 10 + sumDigits(n / 10);','}']},
 {name:'reverse(s)',def:'JAVA',parse:s=>{if(s.length>7)throw Error('Use 7 characters or fewer.');return s},gen:s=>recSteps(s,{label:s=>`reverse("${s}")`,retLine:s=>s.length<=1?3:5,body:(s,api)=>{if(s.length<=1){api.snap(3,`Length ${s.length} ≤ 1: base case, return "${esc(s)}".`);return s}const v=api.rec(s.substring(1),5,`Reverse the rest, "${esc(s.substring(1))}", then add "${esc(s[0])}" at the end.`);return v+s[0]}}),code:['static String reverse(String s) {','    if (s.length() <= 1) {','        return s;                       // base case','    }','    return reverse(s.substring(1)) + s.substring(0, 1);','}']}]});

/* recursive binary search */
const A=[3,8,12,17,21,26,30,35,41,47,52,58,63];
function genBin(t){const st=[],calls=[];let res;const view=(lo,hi,mid,hit)=>{const cls={};A.forEach((_,k)=>{if(k<lo||k>hi)cls[k]='dim'});if(mid!=null)cls[mid]=hit?'hit':'on';return cellsH(A,{sm:true,cls,ptr:lo<=hi?ptrs({lo,mid,hi}):{}})};
 const P=(line,lo,hi,mid,note,hit)=>st.push({line,html:view(lo,hi,mid,hit)+'<div style="margin-top:10px"></div>'+treeH(calls.map(c=>({...c})),null),vars:{lo,hi,mid:mid??'–',target:t},note});
 let lo=0,hi=A.length-1,d=0;
 while(true){calls.push({label:`search(a, ${t}, ${lo}, ${hi})`,depth:d,st:'run'});P(1,lo,hi,null,`Call search with lo = ${lo}, hi = ${hi}.`);
  if(lo>hi){P([2,3],lo,hi,null,'lo > hi: the range is empty, so the target isn\'t here. Base case: return -1.');res=-1;break}
  const mid=Math.floor((lo+hi)/2);P(5,lo,hi,mid,`mid = (${lo} + ${hi}) / 2 = ${mid}. a[${mid}] is ${A[mid]}.`);
  if(A[mid]===t){P([6,7],lo,hi,mid,`a[${mid}] == ${t}: found it. Base case: return ${mid}.`,true);res=mid;break}
  calls[calls.length-1].st='wait';
  if(A[mid]<t){P(10,lo,hi,mid,`${A[mid]} < ${t}, so the target can only be in the right half. Recurse on ${mid+1}..${hi}.`);lo=mid+1}else{P(12,lo,hi,mid,`${A[mid]} > ${t}, so the target can only be in the left half. Recurse on ${lo}..${mid-1}.`);hi=mid-1}d++}
 for(let k=calls.length-1;k>=0;k--){calls[k].st='done';calls[k].ret=res}
 st.push({html:cellsH(A,{sm:true,cls:res>=0?{[res]:'hit'}:{}})+'<div style="margin-top:10px"></div>'+treeH(calls,null),vars:{result:res},note:`Every waiting call simply passes ${res} back up. Final answer: <b>${res}</b>, after ${calls.length} call${calls.length===1?'':'s'} on ${A.length} elements.`,line:null});return st}
tracer($('#trBin'),{label:'target =',size:8,speed:900,parse:intParse(-99,999),algos:[
 {name:'search(a, target, 0, 12)',def:'47',gen:genBin,code:['static int search(int[] a, int target, int lo, int hi) {','    if (lo > hi) {','        return -1;                         // base case: not found','    }','    int mid = (lo + hi) / 2;','    if (a[mid] == target) {','        return mid;                        // base case: found','    }','    if (a[mid] < target) {','        return search(a, target, mid + 1, hi);','    }','    return search(a, target, lo, mid - 1);','}']}]});

/* merge sort */
const rng=(lo,hi,c)=>{const o={};for(let k=lo;k<=hi;k++)o[k]=c;return o};
function genMerge(a0){const a=[...a0],st=[],n=a.length;let cmp=0;const B=(lo,hi,cls)=>{const c={};for(let k=0;k<n;k++)if(k<lo||k>hi)c[k]='dimb';return barsH([...a],{cls:{...c,...cls}})};
 function ms(lo,hi,d){st.push({line:1,html:B(lo,hi,rng(lo,hi,'on')),vars:{lo,hi,depth:d,comparisons:cmp},note:`mergeSort(a, ${lo}, ${hi}): sort ${hi-lo+1} element${hi===lo?'':'s'}.`});
  if(lo>=hi){st.push({line:2,html:B(lo,hi,rng(lo,hi,'done')),vars:{lo,hi,depth:d,comparisons:cmp},note:'One element is already sorted: base case, return.'});return}
  const mid=Math.floor((lo+hi)/2);st.push({line:3,html:B(lo,hi,{...rng(lo,mid,'min'),...rng(mid+1,hi,'on')}),vars:{lo,mid,hi,depth:d,comparisons:cmp},note:`Split at mid = ${mid}: left ${lo}..${mid}, right ${mid+1}..${hi}. Sort each half first.`});
  ms(lo,mid,d+1);ms(mid+1,hi,d+1);
  const L=a.slice(lo,mid+1),R=a.slice(mid+1,hi+1),m=[];let i=0,j=0;while(i<L.length&&j<R.length){cmp++;m.push(L[i]<=R[j]?L[i++]:R[j++])}while(i<L.length)m.push(L[i++]);while(j<R.length)m.push(R[j++]);
  st.push({line:6,html:B(lo,hi,{...rng(lo,mid,'min'),...rng(mid+1,hi,'on')}),vars:{lo,mid,hi,depth:d,comparisons:cmp},note:`Merge the sorted halves [${L.join(', ')}] and [${R.join(', ')}]: repeatedly take the smaller front element.`});
  m.forEach((v,k)=>a[lo+k]=v);st.push({line:6,html:B(lo,hi,rng(lo,hi,'done')),vars:{lo,hi,depth:d,comparisons:cmp},note:`Merged: [${m.join(', ')}]. Indexes ${lo} to ${hi} are in order.`})}
 ms(0,n-1,0);st.push({line:7,html:barsH([...a],{cls:rng(0,n-1,'done')}),vars:{comparisons:cmp},note:`Sorted with ${cmp} comparisons. Selection sort would always use n(n − 1)/2 = ${n*(n-1)/2}.`});return st}
const nums=s=>{const a=s.split(/[\s,]+/).filter(Boolean).map(x=>{if(!/^-?\d+$/.test(x))throw Error(`"${x}" is not a whole number.`);return parseInt(x,10)});if(a.length<2||a.length>8)throw Error('Use 2 to 8 numbers.');return a};
tracer($('#trMerge'),{label:'int[] a =',size:24,speed:700,parse:nums,algos:[
 {name:'Merge sort',def:'38, 27, 43, 3, 9, 82, 10, 15',gen:genMerge,code:['static void mergeSort(int[] a, int lo, int hi) {','    if (lo >= hi) return;               // 0 or 1 element: sorted','    int mid = (lo + hi) / 2;','    mergeSort(a, lo, mid);              // sort the left half','    mergeSort(a, mid + 1, hi);          // sort the right half','    merge(a, lo, mid, hi);              // combine the two sorted halves','}']}]});

TQ.recursion=[
 {q:'What does f(4) return?',c:['public static int f(int n) {','    if (n == 1) return 1;','    return n + f(n - 1);','}'],o:['4','10','24','Infinite recursion'],a:1,w:'4 + 3 + 2 + 1 = 10.'},
 {q:'What does g(3) print?',c:['public static void g(int n) {','    if (n > 0) {','        System.out.print(n);','        g(n - 1);','        System.out.print(n);','    }','}'],o:['321','123','321123','123321'],a:2,w:'The first print runs on the way down (3, 2, 1); the second on the way back up (1, 2, 3).'},
 {q:'Which change makes this method run forever for any n > 0?',c:['public static int h(int n) {','    if (n <= 0) return 0;','    return 1 + h(n - 1);','}'],o:['Changing n - 1 to n - 2','Changing n - 1 to n + 1','Changing 1 + to 2 +','Changing <= to <'],a:1,w:'n + 1 moves away from the base case, so the calls never stop: StackOverflowError.'},
 {q:'A recursive binary search runs on a sorted array of 1,000 elements. At most about how many calls does it make?',o:['10','100','500','1,000'],a:0,w:'Each call halves the range: 2^10 = 1,024, so about 10 calls (11 in the worst case, counting the empty range).'},
 {q:'In merge sort, what happens in the merge step?',o:['The array is split in half','Two sorted halves are combined by repeatedly taking the smaller front element','The smallest element is swapped to the front','Each element is inserted into the sorted part'],a:1,w:'Splitting is the recursive part; merging combines sorted halves. The other two options describe selection and insertion sort.'}];
CARDS.push(['Base case','The input a recursive method answers directly, without recursing. Without one: StackOverflowError.'],['Recursion output order','Code before the recursive call runs going down; code after runs coming back up (reverse order).'],['Merge sort','Split in half, sort each half recursively, merge. About n log n work.']);
})();
