(()=>{
/* Boolean playground */
const idiv=(a,b)=>Math.trunc(a/b);
const EXP=[
 ['x > 0',(x,y)=>({v:x>0})],
 ['x % 2 == 0',(x,y)=>({v:x%2===0,n:x%2===0?'x is even':'x is odd'})],
 ['x > 0 && y > 0',(x,y)=>x>0?{v:y>0,n:'Left is true, so the right side decides.'}:{v:false,n:'Left is false, so && skips the right side (short-circuit).'}],
 ['x > 0 || y > 0',(x,y)=>x>0?{v:true,n:'Left is true, so || skips the right side (short-circuit).'}:{v:y>0,n:'Left is false, so the right side decides.'}],
 ['!(x > y)',(x,y)=>({v:!(x>y),n:`Same as x <= y`})],
 ['x >= 10 && x <= 20',(x,y)=>({v:x>=10&&x<=20,n:'Is x between 10 and 20 inclusive?'})],
 ['y != 0 && x / y > 2',(x,y)=>y===0?{v:false,n:'y != 0 is false, so x / y is never evaluated. No crash: this is a guard.'}:{v:idiv(x,y)>2,n:`x / y is ${idiv(x,y)||0} (int division).`}],
 ['x / y > 2 && y != 0',(x,y)=>y===0?{err:true,n:'The division runs first and throws ArithmeticException: / by zero. The guard comes too late.'}:{v:idiv(x,y)>2,n:`x / y is ${idiv(x,y)||0}. Fine for now, but it crashes when y is 0.`}]];
function play(){const x=parseInt($('#bx').value),y=parseInt($('#by').value);if(isNaN(x)||isNaN(y)){$('#bList').innerHTML='<p class="msg">Type two whole numbers.</p>';return}
 $('#bList').innerHTML=EXP.map(([e,f])=>{const r=f(x,y);return `<div class="brow"><code>${esc(e)}</code><span class="tf ${r.err?'err':r.v}">${r.err?'crash':r.v}</span><span class="nt">${esc(r.n||'')}</span></div>`}).join('')}
['#bx','#by'].forEach(i=>$(i).addEventListener('input',play));play();

/* De Morgan */
function dm(){const A=$('#dmA').checked,B=$('#dmB').checked,c=v=>`<span class="tf ${v}">${v}</span>`;
 $('#dmOut').innerHTML=`<div class="blist"><div class="brow"><code>!(A &amp;&amp; B)</code>${c(!(A&&B))}<span class="nt">equals <code>!A || !B</code> → ${c(!A||!B)}</span></div><div class="brow"><code>!(A || B)</code>${c(!(A||B))}<span class="nt">equals <code>!A &amp;&amp; !B</code> → ${c(!A&&!B)}</span></div><div class="brow"><code>!A &amp;&amp; !B</code>${c(!A&&!B)}<span class="nt">is NOT the same as <code>!(A &amp;&amp; B)</code> → ${c(!(A&&B))}${(!A&&!B)!==(!(A&&B))?' (they differ right now!)':''}</span></div></div>`}
['#dmA','#dmB'].forEach(i=>$(i).addEventListener('change',dm));dm();

/* if tracers */
const rungsH=(rs)=>'<div class="rungs">'+rs.map(r=>`<div class="rung ${r.s||''} ${r.cur?'cur':''}"><code>${esc(r.t)}</code><span class="b">${{t:'true',f:'false',s:'skipped',run:'runs'}[r.s]||'not checked'}</span></div>`).join('')+'</div>';
function genLadder(score){const st=[],R=[{t:'score >= 90',l:2,g:'A',ok:score>=90},{t:'score >= 80',l:4,g:'B',ok:score>=80},{t:'score >= 70',l:6,g:'C',ok:score>=70},{t:'else',l:8,g:'F',ok:true}];const rs=R.map(r=>({t:r.t}));let grade='–';
 const P=(line,note)=>st.push({line,html:rungsH(rs.map(r=>({...r}))),vars:{score,grade},note});
 P(1,'Declare grade. Now check the conditions from the top.');
 for(let k=0;k<R.length;k++){rs.forEach(r=>r.cur=false);rs[k].cur=true;
  if(R[k].t==='else'){rs[k].s='run';grade='"F"';P([8,9],'No condition was true, so the else branch runs.');break}
  rs[k].s=R[k].ok?'t':'f';P(R[k].l,`Is ${score} >= ${R[k].t.split('>= ')[1]}? ${R[k].ok?'Yes.':'No, so move to the next else if.'}`);
  if(R[k].ok){grade=`"${R[k].g}"`;P(R[k].l+1,`grade = "${R[k].g}".`);for(let m=k+1;m<R.length;m++)rs[m].s='s';rs.forEach(r=>r.cur=false);P(10,`Every remaining branch is <b>skipped</b>: an else-if chain runs at most one branch. Final grade: <b>${R[k].g}</b>.`);break}}
 return st}
function genSeparate(score){const st=[],R=[{t:'score >= 90',g:'A'},{t:'score >= 80',g:'B'},{t:'score >= 70',g:'C'}];const rs=R.map(r=>({t:r.t}));let grade='"F"';
 const P=(line,note)=>st.push({line,html:rungsH(rs.map(r=>({...r}))),vars:{score,grade},note});
 P(1,'grade starts as "F".');
 R.forEach((r,k)=>{rs.forEach(x=>x.cur=false);rs[k].cur=true;const ok=score>=+r.t.split('>= ')[1];rs[k].s=ok?'t':'f';if(ok)grade=`"${r.g}"`;P(k+2,`Is ${score} >= ${r.t.split('>= ')[1]}? ${ok?`Yes: grade = "${r.g}"${k?' (overwriting the earlier value)':''}.`:'No.'}`)});
 const want=score>=90?'A':score>=80?'B':score>=70?'C':'F';rs.forEach(x=>x.cur=false);
 P(4,grade===`"${want}"`?`Final grade "${want}", which happens to be right for ${score}. Now try 95.`:`<b>Bug!</b> ${score} should get "${want}" but ends with ${grade}. Separate ifs are <b>all</b> checked, so later ones overwrite earlier ones. Fix: use else if, or check from lowest to highest.`);return st}
function genLeap(year){const st=[],a=year%4===0,b=year%100===0,c=year%400===0;let leap='–';const rs=[{t:'year % 4 == 0'},{t:'year % 100 == 0',in:1},{t:'year % 400 == 0',in:1}];
 const P=(line,note)=>st.push({line,html:'<div class="rungs">'+rs.map(r=>`<div class="rung ${r.s||''} ${r.cur?'cur':''}" style="margin-left:${r.in?24:0}px"><code>${esc(r.t)}</code><span class="b">${{t:'true',f:'false',s:'skipped'}[r.s]||'not checked'}</span></div>`).join('')+'</div>',vars:{year,leap},note});
 rs[0].cur=true;rs[0].s=a?'t':'f';P(2,`${year} % 4 is ${year%4}. ${a?'Divisible by 4, so go inside to the nested if.':'Not divisible by 4.'}`);rs[0].cur=false;
 if(!a){rs[1].s='s';rs[2].s='s';leap=false;P(9,'The whole inner block is skipped. leap = false.');return st}
 rs[1].cur=true;rs[1].s=b?'t':'f';P(3,`${year} % 100 is ${year%100}. ${b?'A century year: one more test.':'Not a century year.'}`);rs[1].cur=false;
 if(!b){rs[2].s='s';leap=true;P(6,'So it is a leap year: leap = true.');return st}
 rs[2].cur=true;rs[2].s=c?'t':'f';leap=c;P(4,`${year} % 400 is ${year%400}, so leap = ${c}. (2000 was a leap year; 1900 was not.)`);return st}
tracer($('#trIf'),{label:'input value =',size:10,speed:900,parse:intParse(-100,100000),algos:[
 {name:'else-if chain (grade)',def:'85',gen:genLadder,code:['String grade;','if (score >= 90) {','    grade = "A";','} else if (score >= 80) {','    grade = "B";','} else if (score >= 70) {','    grade = "C";','} else {','    grade = "F";','}']},
 {name:'Separate ifs (buggy grade)',def:'95',gen:genSeparate,code:['String grade = "F";','if (score >= 90) grade = "A";','if (score >= 80) grade = "B";','if (score >= 70) grade = "C";']},
 {name:'Nested if (leap year)',def:'1900',gen:genLeap,code:['boolean leap;','if (year % 4 == 0) {','    if (year % 100 == 0) {','        leap = (year % 400 == 0);','    } else {','        leap = true;','    }','} else {','    leap = false;','}']}]});

TQ.logic=[
 {q:'What is the value of !(5 > 3 && 2 > 4)?',o:['true','false','Compile error','It depends'],a:0,w:'5 > 3 is true, 2 > 4 is false, so the && is false, and ! makes it true.'},
 {q:'Which expression is equivalent to !(x >= 10 || y < 5)?',o:['x < 10 || y >= 5','x < 10 && y >= 5','x <= 10 && y > 5','x >= 10 && y < 5'],a:1,w:'De Morgan: negate each part (x < 10, y >= 5) and swap || to &&.'},
 {q:'If y is 0, what happens when Java evaluates (y != 0 && 10 / y > 1)?',o:['ArithmeticException','It is false and no exception occurs','It is true','Compile error'],a:1,w:'y != 0 is false, so && short-circuits and the division never runs.'},
 {q:'What does this print when x is 15?',c:['if (x > 10) System.out.print("A");','if (x > 5) System.out.print("B");','else System.out.print("C");'],o:['A','AB','ABC','AC'],a:1,w:'The first if is separate and prints A. The second if-else checks x > 5, which is true, so it prints B.'},
 {q:'What does this print when n is 7?',c:['if (n % 2 == 0) {','    System.out.print("even");','} else if (n > 5) {','    System.out.print("big");','} else if (n > 3) {','    System.out.print("medium");','}'],o:['big','medium','bigmedium','Nothing'],a:0,w:'7 is odd, so check n > 5: true. The chain stops there; "medium" is skipped even though 7 > 3.'},
 {q:'Which correctly tests whether String s holds the text "yes"?',o:['s == "yes"','s.equals("yes")','s = "yes"','"yes".compareTo(s) == true'],a:1,w:'equals compares the characters. == compares references and can fail even when the text matches.'}];
CARDS.push(['Short-circuit','&& stops at the first false; || stops at the first true. Put guard checks first.'],['De Morgan\'s laws','!(a && b) == !a || !b;  !(a || b) == !a && !b'],['else if vs separate if','An else-if chain runs at most one branch; separate ifs are all checked.']);
})();
