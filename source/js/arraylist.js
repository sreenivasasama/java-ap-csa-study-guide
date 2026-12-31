(()=>{
/* playground */
let L=[10,20,30,40];const START=[10,20,30,40];
function draw(cls={},code=''){$('#alCells').innerHTML=L.length?cellsH(L,{cls}):'<span class="unset">empty list: []</span>';$('#alSize').textContent=L.length;if(code)setCode($('#alLine'),[code])}
function say(t,c){const m=$('#alMsg');m.className='msg '+(c||'');m.innerHTML=t}
function oob(i,code){draw({},code);say(`Exception in thread "main" java.lang.IndexOutOfBoundsException: Index ${i} out of bounds for length ${L.length}`,'err')}
document.querySelector('[data-tab="arraylist"] .lab').addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(!b)return;const op=b.dataset.op,i=parseInt($('#alIdx').value),v=parseInt($('#alVal').value);
 if(op==='reset'){L=[...START];draw({},'ArrayList<Integer> list = ...;  // [10, 20, 30, 40]');return say('Back to [10, 20, 30, 40].')}
 if(op!=='get'&&op!=='remove'&&isNaN(v))return say('Type a whole number for value.','');
 if(op!=='add'&&isNaN(i))return say('Type an index.','');
 if(op==='add'){if(L.length>=10)return say('That\'s plenty for this demo. Press Reset.','');L.push(v);draw({[L.length-1]:'hit'},`list.add(${v});`);return say(`Appended ${v} at index ${L.length-1}. Returns true. size() is now ${L.length}.`,'ok')}
 if(op==='addAt'){const code=`list.add(${i}, ${v});`;if(i<0||i>L.length)return oob(i,code);if(L.length>=10)return say('That\'s plenty for this demo. Press Reset.','');L.splice(i,0,v);const cls={[i]:'hit'};for(let k=i+1;k<L.length;k++)cls[k]='sel';draw(cls,code);return say(`Inserted ${v} at index ${i}. ${L.length-1-i?`The ${L.length-1-i} element${L.length-1-i===1?'':'s'} after it shifted right, so their indexes went up by 1.`:'It was added at the end, so nothing moved.'}`,'ok')}
 if(op==='set'){const code=`list.set(${i}, ${v});`;if(i<0||i>=L.length)return oob(i,code);const old=L[i];L[i]=v;draw({[i]:'hit'},code);return say(`Replaced ${old} with ${v}. set returns the old value, <b>${old}</b>. Nothing shifts and the size stays ${L.length}.`,'ok')}
 if(op==='get'){const code=`list.get(${i});`;if(i<0||i>=L.length)return oob(i,code);draw({[i]:'on'},code);return say(`Returns <b>${L[i]}</b>. The list is unchanged.`,'ok')}
 if(op==='remove'){const code=`list.remove(${i});`;if(i<0||i>=L.length)return oob(i,code);const r=L.splice(i,1)[0];const cls={};for(let k=i;k<L.length;k++)cls[k]='sel';draw(cls,code);return say(`Removed and returned <b>${r}</b>. ${L.length-i?`The ${L.length-i} element${L.length-i===1?'':'s'} after it slid left (highlighted), so each index went down by 1.`:'It was the last element, so nothing moved.'}`,'ok')}});
draw({},'ArrayList<Integer> list = ...;  // [10, 20, 30, 40]');say('Pick an operation. Valid indexes for get, set and remove are 0 to size() − 1.');

/* removal tracers */
const listParse=s=>{const a=s.replace(/[\[\]]/g,'').split(/[\s,]+/).filter(Boolean).map(x=>{if(!/^-?\d+$/.test(x))throw Error(`"${x}" is not a whole number.`);return parseInt(x,10)});if(a.length<1)throw Error('Enter at least one number.');if(a.length>10)throw Error('Use 10 numbers or fewer.');return a};
function genRemove(mode){return a0=>{const a=[...a0],st=[];const P=(line,i,note,cls={})=>st.push({line,html:cellsH([...a],{ptr:i!=null&&i>=0&&i<a.length?{[i]:'i'}:{},cls}),vars:{i:i??'–','size()':a.length},note});
 const skipped=[];
 if(mode==='back'){P(null,null,'Start from the last index and walk backwards.');for(let i=a.length-1;i>=0;i--){const ev=a[i]%2===0;P(2,i,`i = ${i}: is ${a[i]} even? ${ev?'Yes.':'No.'}`,{[i]:ev?'bad':'on'});if(ev){a.splice(i,1);P(3,i-1<0?null:i-1,`Removed it. Only elements to the RIGHT of i slid left, and we've already checked those. Nothing is skipped.`)}}
  P(1,null,`Done: [${a.join(', ')}]. Every even number is gone.`,Object.fromEntries(a.map((_,k)=>[k,'hit'])));return st}
 P(null,null,'Start at index 0 and walk forwards.');
 for(let i=0;i<a.length;i++){P(1,i,`i = ${i}, and ${i} < size() (${a.length}), so check list.get(${i}).`);const ev=a[i]%2===0;P(2,i,`Is ${a[i]} even? ${ev?'Yes.':'No.'}`,{[i]:ev?'bad':'on'});
  if(ev){const gone=a.splice(i,1)[0];const cls={};for(let k=i;k<a.length;k++)cls[k]='sel';
   if(mode==='fix'){P([3,4],i,`Removed ${gone}. Everything after it slid left, so ${i<a.length?`${a[i]} is now at index ${i}`:'nothing is left after it'}. i-- cancels the coming i++, so index ${i} is checked again.`,cls);i--}
   else{P(3,i,`Removed ${gone}. Everything after it slid left${i<a.length?`: ${a[i]} is now at index ${i}`:''}.`,cls);if(i<a.length){skipped.push(a[i]);P(1,i+1<a.length?i+1:null,`i++ moves on to index ${i+1}, so <b>${a[i]} at index ${i} is never checked</b>!`,{[i]:'bad'})}}}}
 const left=a.filter(x=>x%2===0);P(null,null,mode==='bug'?(left.length?`<b>Bug:</b> the result [${a.join(', ')}] still contains ${left.join(', ')}. Elements that slid into a just-removed slot were skipped.`:`Result [${a.join(', ')}]. It happened to work this time (skipped: ${skipped.length?skipped.join(', '):'none'}), but try 2, 4, 6.`):`Done: [${a.join(', ')}]. The i-- makes sure nothing is skipped.`);return st}}
tracer($('#trAL'),{label:'list =',size:24,parse:listParse,algos:[
 {name:'Forward loop (buggy)',def:'2, 4, 5, 6, 8, 7',gen:genRemove('bug'),code:['for (int i = 0; i < list.size(); i++) {','    if (list.get(i) % 2 == 0) {','        list.remove(i);','    }','}']},
 {name:'Fix 1: i-- after removing',def:'2, 4, 5, 6, 8, 7',gen:genRemove('fix'),code:['for (int i = 0; i < list.size(); i++) {','    if (list.get(i) % 2 == 0) {','        list.remove(i);','        i--;','    }','}']},
 {name:'Fix 2: loop backwards',def:'2, 4, 5, 6, 8, 7',gen:genRemove('back'),code:['for (int i = list.size() - 1; i >= 0; i--) {','    if (list.get(i) % 2 == 0) {','        list.remove(i);','    }','}']}]});

TQ.arraylist=[
 {q:'What is the list after these calls?',c:['ArrayList<String> L = new ArrayList<String>();','L.add("a"); L.add("b"); L.add("c");','L.add(1, "x");','L.remove(2);'],o:['[a, x, c]','[a, b, c]','[x, b, c]','[a, x, b]'],a:0,w:'After add(1, "x"): [a, x, b, c]. remove(2) removes "b": [a, x, c].'},
 {q:'What does list.set(0, 99) return if list is [4, 5, 6]?',o:['99','4','true','Nothing (void)'],a:1,w:'set returns the element that was replaced.'},
 {q:'list is [3, 6, 8, 5]. After this loop, what is list?',c:['for (int i = 0; i < list.size(); i++) {','    if (list.get(i) % 2 == 0) {','        list.remove(i);','    }','}'],o:['[3, 5]','[3, 8, 5]','[3, 6, 5]','[6, 8]'],a:1,w:'Removing 6 at index 1 slides 8 into index 1, then i++ moves to index 2 (the 5). 8 is skipped.'},
 {q:'Which declaration compiles?',o:['ArrayList<int> a = new ArrayList<int>();','ArrayList<Integer> a = new ArrayList<Integer>();','ArrayList a<Integer> = new ArrayList();','int[] a = new ArrayList<Integer>();'],a:1,w:'Type parameters must be object types, so use the wrapper class Integer.'},
 {q:'list has 3 elements. Which call throws IndexOutOfBoundsException?',o:['list.add(3, 7)','list.get(2)','list.get(3)','list.remove(0)'],a:2,w:'Valid indexes for get are 0 to 2. add(3, 7) is allowed because inserting at size() appends.'},
 {q:'Why is a for-each loop a bad choice for removing items from an ArrayList?',o:['It is slower','It throws ConcurrentModificationException when the list changes','It skips the first element','It can only read Strings'],a:1,w:'The for-each loop detects that the list was modified while it was walking it and throws.'}];
CARDS.push(['ArrayList methods','size(), add(x), add(i, x), get(i), set(i, x) returns old, remove(i) returns removed.'],['Remove while looping','Loop backwards, or i-- after remove. Never remove in a for-each.'],['Autoboxing','int ↔ Integer conversion happens automatically when adding to or reading from a list.']);
})();
