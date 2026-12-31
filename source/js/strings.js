(()=>{
/* ---------- String explorer ---------- */
function cmpJ(a,b){const n=Math.min(a.length,b.length);for(let i=0;i<n;i++){const d=a.charCodeAt(i)-b.charCodeAt(i);if(d)return d}return a.length-b.length}
(function(){const g=id=>$(id);
 function run(){const s=g('#sxIn').value,m=g('#sxM').value,a=parseInt(g('#sxA').value),b=parseInt(g('#sxB').value),t=g('#sxT').value;const ch=s.split(''),n=ch.length;const cls={};let code='',res='',note='',err=false;const q=x=>'"'+x+'"';
  g('#sxAw').hidden=!['sub2','sub1','charAt'].includes(m);g('#sxBw').hidden=m!=='sub2';g('#sxTw').hidden=!['indexOf','equals','compareTo'].includes(m);
  if(m==='length'){code='s.length()';res=String(n);note=`There are ${n} characters, so the last index is ${n-1}.`;ch.forEach((_,i)=>cls[i]='sel')}
  else if(m==='sub2'){code=`s.substring(${a}, ${b})`;if(isNaN(a)||isNaN(b)||a<0||b>n||a>b){err=true;res='StringIndexOutOfBoundsException';note=`substring needs 0 ≤ start ≤ end ≤ length (${n}).`}else{res=q(s.slice(a,b));for(let i=a;i<b;i++)cls[i]='on';if(b<n)cls[b]='bad';note=`From index ${a} up to <b>but not including</b> index ${b}${b<n?' (red)':''}. Result length = ${b} − ${a} = <b>${b-a}</b>.`}}
  else if(m==='sub1'){code=`s.substring(${a})`;if(isNaN(a)||a<0||a>n){err=true;res='StringIndexOutOfBoundsException';note=`start must be between 0 and ${n}.`}else{res=q(s.slice(a));for(let i=a;i<n;i++)cls[i]='on';note=`From index ${a} to the end. Same as s.substring(${a}, ${n}).`}}
  else if(m==='charAt'){code=`s.charAt(${a})`;if(isNaN(a)||a<0||a>=n){err=true;res='StringIndexOutOfBoundsException';note=`Valid indexes are 0 to ${n-1}.`}else{res=`'${ch[a]}'`;cls[a]='on';note=`Returns a <b>char</b> (single quotes), not a String. s.substring(${a}, ${a+1}) gives the same letter as a String.`}}
  else if(m==='indexOf'){code=`s.indexOf(${q(t)})`;const k=t===''?0:s.indexOf(t);res=String(k);if(k>=0&&t!==''){for(let i=k;i<k+t.length;i++)cls[i]='hit';note=`The <b>first</b> match starts at index ${k}.`}else if(t==='')note='Searching for "" matches at index 0.';else note='Not found, so it returns <b>-1</b>. Check for -1 before using the result as an index.'}
  else if(m==='equals'){code=`s.equals(${q(t)})`;res=String(s===t);note=s===t?'Same characters in the same order.':(s.toLowerCase()===t.toLowerCase()?'Only upper/lower case differs, and equals is case-sensitive. (equalsIgnoreCase would return true.)':'Different characters.')}
  else{code=`s.compareTo(${q(t)})`;const r=cmpJ(s,t);res=String(r);let i=0;while(i<Math.min(s.length,t.length)&&s[i]===t[i])i++;if(i<n&&r)cls[i]='on';note=r===0?'Zero: the Strings are equal.':`${r<0?'Negative':'Positive'}: s comes <b>${r<0?'before':'after'}</b> ${esc(q(t))} in Unicode (dictionary-like) order. `+(i<Math.min(s.length,t.length)?`First difference at index ${i}: '${esc(s[i])}' (${s.charCodeAt(i)}) vs '${esc(t[i])}' (${t.charCodeAt(i)}).`:'One String is a prefix of the other, so the lengths decide.')}
  g('#sxCells').innerHTML=n?cellsH(ch,{cls}):'<span class="unset">empty String ""</span>';setCode(g('#sxCode'),[`String s = "${s}";`,`${code}   // ${res}`]);const msg=g('#sxMsg');msg.className='msg '+(err?'err':'ok');msg.innerHTML=(err?esc(res)+'<br>':'<b>Result: '+esc(res)+'</b><br>')+note}
 ['#sxIn','#sxM','#sxA','#sxB','#sxT'].forEach(i=>g(i).addEventListener('input',run));run()})();

/* ---------- String algorithms ---------- */
function genReverse(s){const st=[],ch=s.split(''),n=ch.length;let rev='';const P=(line,i,note)=>st.push({line,html:cellsH(ch,{ptr:i!=null&&i>=0?{[i]:'i'}:{},cls:i!=null&&i>=0?{[i]:'on'}:{}}),vars:{'s.length()':n,i:i??'–',rev:'"'+rev+'"'},note});
 P(1,null,'Start with an empty String. The answer is built one letter at a time, starting from the <b>end</b> of s.');
 for(let i=n-1;i>=0;i--){P(2,i,`i = ${i}. Is ${i} >= 0? Yes, so run the loop body.`);rev+=ch[i];P(3,i,`s.substring(${i}, ${i+1}) is "${esc(ch[i])}". Add it to the end of rev.`)}
 P(2,-1,'i is now -1. Is -1 >= 0? No, so the loop ends.');P(5,null,`Prints <b>${esc(rev)}</b>.`);return st}
function genVowels(s){const st=[],ch=s.split(''),n=ch.length;let count=0;const hits={};
 const P=(line,i,note,cur)=>{const cls={...hits};if(i!=null&&i<n)cls[i]=cur||'on';st.push({line,html:cellsH(ch,{ptr:i!=null&&i<n?{[i]:'i'}:{},cls}),vars:{i:i??'–',ch:i!=null&&i<n?'"'+ch[i]+'"':'–',count},note})};
 P(1,null,'count starts at 0.');
 for(let i=0;i<n;i++){P(3,i,`i = ${i}: take the one-letter String "${esc(ch[i])}" with s.substring(i, i + 1).`);const v='AEIOUaeiou'.indexOf(ch[i]);
  if(v>=0){P(4,i,`"AEIOUaeiou".indexOf("${esc(ch[i])}") is ${v}, which is >= 0: a vowel.`,'hit');count++;hits[i]='hit';P(5,i,`count goes up to ${count}.`,'hit')}
  else P(4,i,`"AEIOUaeiou".indexOf("${esc(ch[i])}") is -1: not a vowel, skip it.`)}
 P(2,n,`i = ${n}, and ${n} < ${n} is false, so the loop ends. Answer: <b>${count}</b> vowel${count===1?'':'s'}.`);return st}
function genPal(s){const st=[],ch=s.split(''),n=ch.length;let lo=0,hi=n-1,pal=true;const ok={};
 const P=(line,note,bad)=>{const cls={...ok};if(lo<=hi&&n){cls[lo]=bad?'bad':'on';cls[hi]=bad?'bad':'on'}st.push({line,html:cellsH(ch,{ptr:lo<=hi?ptrs({lo,hi}):{},cls}),vars:{lo,hi,pal},note})};
 P([1,2,3],'Two pointers: lo starts at the left end, hi at the right end.');
 while(lo<hi){const diff=ch[lo]!==ch[hi];P(5,`Compare "${esc(ch[lo])}" (index ${lo}) with "${esc(ch[hi])}" (index ${hi}). ${diff?'Different!':'Same.'}`,diff);
  if(diff){pal=false;P([6,7],'They differ, so it is not a palindrome: set pal = false and break out of the loop.',true);break}
  ok[lo]='hit';ok[hi]='hit';lo++;hi--;P([9,10],'They match. Move both pointers one step inward.')}
 if(pal)P(4,`lo (${lo}) is no longer less than hi (${hi}): every pair matched. <b>pal is true.</b> The loop only ran about half the length.`);
 else st.push({...st[st.length-1],line:11,note:'Result: <b>pal is false</b>. "R" and "r" count as different characters, so use toLowerCase() first if case shouldn\'t matter.'});return st}
tracer($('#trStr'),{label:'String s =',size:16,parse:s=>{if(!s.length)throw Error('Type a word first.');if(s.length>14)throw Error('Use 14 characters or fewer so the trace stays short.');return s},algos:[
 {name:'Reverse a String',def:'JAVA',gen:genReverse,code:['String rev = "";','for (int i = s.length() - 1; i >= 0; i--) {','    rev += s.substring(i, i + 1);','}','System.out.println(rev);']},
 {name:'Count vowels',def:'COMPUTER',gen:genVowels,code:['int count = 0;','for (int i = 0; i < s.length(); i++) {','    String ch = s.substring(i, i + 1);','    if ("AEIOUaeiou".indexOf(ch) >= 0) {','        count++;','    }','}']},
 {name:'Palindrome check',def:'RACECAR',gen:genPal,code:['int lo = 0;','int hi = s.length() - 1;','boolean pal = true;','while (lo < hi) {','    if (!s.substring(lo, lo + 1).equals(s.substring(hi, hi + 1))) {','        pal = false;','        break;','    }','    lo++;','    hi--;','}']}]});

/* ---------- memory steppers for Strings, arrays, 2D ---------- */
const SO=(id,v,x)=>O(id,'String',[['value','"'+v+'"']],x);
stepper($('#stepStr'),{color:'var(--str)',
 lines:['String s = "cat";','String t = s;','s.toUpperCase();          // result is thrown away!','s = s.toUpperCase();','System.out.println(s + " " + t);'],
 start:{stack:M1(),heap:[],line:0,note:'Predict first: what will line 5 print?'},
 steps:[
 {line:1,stack:M1(V('String','s','@1')),heap:[SO('@1','cat')],note:'A String object lives on the heap. <code>s</code> holds its address.'},
 {line:2,stack:M1(V('String','s','@1'),V('String','t','@1')),heap:[SO('@1','cat')],note:'<code>t</code> gets the same address. Sharing is safe because nobody can ever change "cat".'},
 {line:3,stack:M1(V('String','s','@1'),V('String','t','@1')),heap:[SO('@1','cat'),SO('@2','CAT',{gc:true})],note:'<code>toUpperCase()</code> builds a <b>new</b> String "CAT", but we didn\'t store its address anywhere. It is garbage immediately, and <code>s</code> is still "cat".'},
 {line:4,stack:M1(V('String','s','@3'),V('String','t','@1')),heap:[SO('@1','cat'),SO('@2','CAT',{gc:true}),SO('@3','CAT')],note:'This time we store the new String\'s address in <code>s</code>. The original "cat" object is untouched.'},
 {line:5,out:'CAT cat',stack:M1(V('String','s','@3'),V('String','t','@1')),heap:[SO('@1','cat'),SO('@2','CAT',{gc:true}),SO('@3','CAT')],note:'<code>t</code> still sees "cat". No String was ever modified; <code>s</code> was just pointed at a different one.'}]});

})();
