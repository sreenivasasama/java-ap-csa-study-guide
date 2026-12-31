(()=>{
/* number loops with trace tables */
function genDigitSum(n0){const st=[],rows=[];let n=n0,sum=0,pass=0;const P=(line,note,hi=true)=>st.push({line,html:tableH(['pass','n','n % 10','sum','n after n /= 10'],rows.map(r=>[...r]),{hiLast:hi}),vars:{n,sum},note});
 P(1,'sum starts at 0. Nothing in the trace table yet.',false);
 while(n>0){P(2,`Is n (${n}) > 0? Yes, so do another pass.`);pass++;const d=n%10;sum+=d;rows.push([pass,n,d,sum,'…']);P(3,`n % 10 is the last digit, ${d}. sum becomes ${sum}.`);n=Math.trunc(n/10);rows[rows.length-1][4]=n;P(4,`n /= 10 drops the last digit: n is now ${n}.`)}
 P(2,`Is n (0) > 0? No, so the loop ends after ${pass} pass${pass===1?'':'es'}. The digit sum of ${n0} is <b>${sum}</b>.`,false);return st}
function genReverseNum(n0){const st=[],rows=[];let n=n0,rev=0,pass=0;const P=(line,note,hi=true)=>st.push({line,html:tableH(['pass','n','n % 10','rev','n after /= 10'],rows.map(r=>[...r]),{hiLast:hi}),vars:{n,rev},note});
 P(1,'rev starts at 0.',false);
 while(n>0){P(2,`Is n (${n}) > 0? Yes.`);pass++;const d=n%10;rev=rev*10+d;rows.push([pass,n,d,rev,'…']);P(3,`rev = rev * 10 + ${d}: shift rev left one digit and append ${d}. rev is ${rev}.`);n=Math.trunc(n/10);rows[rows.length-1][4]=n;P(4,`n is now ${n}.`)}
 P(2,`The loop ends. ${n0} reversed is <b>${rev}</b>.${String(n0).endsWith('0')?' Trailing zeros disappear, because 0 is the same as 00.':''}`,false);return st}
function genDivisors(n){const st=[],rows=[];let count=0;const P=(line,note,hi=true)=>st.push({line,html:tableH(['d','n % d','divides?','count'],rows.map(r=>[...r]),{hiLast:hi}),vars:{n,count},note});
 P(1,'count starts at 0.',false);
 for(let d=1;d<=n;d++){const r=n%d,y=r===0;if(y)count++;rows.push([d,r,y?'yes':'no',count]);P(y?[3,4]:3,`d = ${d}: ${n} % ${d} is ${r}${y?`, so ${d} divides ${n}. count is ${count}.`:'. Not a divisor.'}`)}
 P(2,`d is ${n+1}, and ${n+1} <= ${n} is false: the loop ends. ${n} has <b>${count}</b> divisor${count===1?'':'s'}${count===2?', so it is <b>prime</b>':n>1?', so it is not prime':''}.`,false);return st}
tracer($('#trLoop'),{label:'int n =',size:12,speed:700,parse:intParse(1,999999999),algos:[
 {name:'Sum of digits (while)',def:'4072',gen:genDigitSum,code:['int sum = 0;','while (n > 0) {','    sum += n % 10;','    n /= 10;','}']},
 {name:'Count divisors (for)',def:'12',gen:genDivisors,parse:intParse(1,60),code:['int count = 0;','for (int d = 1; d <= n; d++) {','    if (n % d == 0) {','        count++;','    }','}']},
 {name:'Reverse a number (while)',def:'1230',gen:genReverseNum,code:['int rev = 0;','while (n > 0) {','    rev = rev * 10 + n % 10;','    n /= 10;','}']}]});

/* nested loop patterns */
function nest(n,inner,body,label){const st=[];let out='',runs=0;const P=(line,i,j,note)=>st.push({line,html:`<pre class="outp">${esc(out)}<span class="cur"></span></pre>`,vars:{i:i??'–',j:j??'–','inner runs':runs},note});
 P(null,null,null,'Output is empty. Press Step or Play.');
 for(let i=1;i<=n;i++){const lim=inner(i,n);
  for(let j=1;j<=lim;j++){runs++;out+=body(i,j);P(3,i,j,`i = ${i}, j = ${j}: print "${esc(body(i,j))}".${j===1?` The inner loop starts again from 1 for row ${i}.`:''}`)}
  out+='\n';P(5,i,null,`Inner loop done (${lim} pass${lim===1?'':'es'}). println moves to a new line.`)}
 st[st.length-1].note=`Done. The inner statement ran <b>${runs}</b> times. ${label(n)}`;return st}
const nestParse=intParse(1,6);
tracer($('#trNest'),{label:'rows n =',size:6,speed:350,parse:nestParse,algos:[
 {name:'Square of stars',def:'4',gen:n=>nest(n,(i,n)=>n,()=>'*',n=>`n × n = ${n*n}.`),code:['for (int i = 1; i <= n; i++) {','    for (int j = 1; j <= n; j++) {','        System.out.print("*");','    }','    System.out.println();','}']},
 {name:'Right triangle of stars',def:'4',gen:n=>nest(n,i=>i,()=>'*',n=>`1 + 2 + … + ${n} = n(n + 1) / 2 = ${n*(n+1)/2}.`),code:['for (int i = 1; i <= n; i++) {','    for (int j = 1; j <= i; j++) {','        System.out.print("*");','    }','    System.out.println();','}']},
 {name:'Upside-down triangle',def:'4',gen:n=>nest(n,(i,n)=>n-i+1,()=>'*',n=>`${n} + … + 1 = ${n*(n+1)/2}. The inner bound n − i + 1 shrinks each row.`),code:['for (int i = 1; i <= n; i++) {','    for (int j = 1; j <= n - i + 1; j++) {','        System.out.print("*");','    }','    System.out.println();','}']},
 {name:'Multiplication table',def:'4',gen:n=>nest(n,(i,n)=>n,(i,j)=>i*j+' ',n=>`n × n = ${n*n} products.`),code:['for (int i = 1; i <= n; i++) {','    for (int j = 1; j <= n; j++) {','        System.out.print(i * j + " ");','    }','    System.out.println();','}']}]});

/* statement counter */
const SH=[
 {name:'Single loop',code:['for (int i = 0; i < n; i++) {','    count++;      // counted','}'],f:n=>n,formula:'n',big:'linear'},
 {name:'Step by 2',code:['for (int i = 0; i < n; i += 2) {','    count++;','}'],f:n=>Math.ceil(n/2),formula:'about n / 2 (rounded up)',big:'linear'},
 {name:'Doubling',code:['for (int i = 1; i < n; i *= 2) {','    count++;','}'],f:n=>{let c=0;for(let i=1;i<n;i*=2)c++;return c},formula:'about log₂ n',big:'logarithmic: barely grows'},
 {name:'Two loops in a row',code:['for (int i = 0; i < n; i++) {','    count++;','}','for (int j = 0; j < n; j++) {','    count++;','}'],f:n=>2*n,formula:'n + n = 2n',big:'linear'},
 {name:'Nested, full square',code:['for (int i = 0; i < n; i++) {','    for (int j = 0; j < n; j++) {','        count++;','    }','}'],f:n=>n*n,formula:'n × n = n²',big:'quadratic'},
 {name:'Nested, triangle',code:['for (int i = 0; i < n; i++) {','    for (int j = 0; j < i; j++) {','        count++;','    }','}'],f:n=>n*(n-1)/2,formula:'0 + 1 + … + (n − 1) = n(n − 1) / 2',big:'quadratic'}];
$('#ccShape').innerHTML=SH.map((s,i)=>`<option value="${i}">${esc(s.name)}</option>`).join('');
function cc(){const s=SH[+$('#ccShape').value],n=+$('#ccN').value;$('#ccNv').textContent=n;setCode($('#ccCode'),s.code);lit($('#ccCode'),s.code.map((l,i)=>l.includes('count++')?i+1:0));
 $('#ccOut').innerHTML=`<div class="msg ok"><b style="font:800 30px var(--disp)">${s.f(n).toLocaleString()}</b> executions of <code>count++</code> for n = ${n}<br>Formula: ${esc(s.formula)}</div>`+tableH(['n','executions'],[10,100,1000,1000000].map(k=>[k.toLocaleString(),s.f(k).toLocaleString()]))+`<p style="margin-top:8px;color:var(--muted)">Growth: <b>${esc(s.big)}</b>.</p>`}
['#ccShape','#ccN'].forEach(i=>$(i).addEventListener('input',cc));cc();

TQ.loops=[
 {q:'How many times does the body run?',c:['for (int k = 3; k <= 12; k += 3) {','    // body','}'],o:['3','4','5','9'],a:1,w:'k takes the values 3, 6, 9 and 12: four passes. 15 fails the test.'},
 {q:'What is printed?',c:['int n = 345, s = 0;','while (n > 0) {','    s += n % 10;','    n /= 10;','}','System.out.println(s);'],o:['345','12','543','3'],a:1,w:'It adds the digits: 5 + 4 + 3 = 12.'},
 {q:'What does this print?',c:['for (int i = 1; i <= 3; i++) {','    for (int j = 1; j <= i; j++) {','        System.out.print(i);','    }','}'],o:['123','112233','122333','111222333'],a:2,w:'Row i prints the digit i, i times: 1, 22, 333, all on one line.'},
 {q:'How many times does x++ execute?',c:['for (int i = 0; i < 4; i++) {','    for (int j = 0; j < 3; j++) {','        x++;','    }','}'],o:['7','12','16','9'],a:1,w:'The inner loop runs 3 times for each of the 4 outer passes: 4 × 3 = 12.'},
 {q:'Which loop never ends?',o:['for (int i = 0; i < 10; i++) {}','int i = 0; while (i < 10) { i += 3; }','int i = 0; while (i != 10) { i += 3; }','int i = 10; while (i > 0) { i -= 3; }'],a:2,w:'i goes 0, 3, 6, 9, 12, ... and is never exactly 10.'},
 {q:'How many times does count++ execute for n = 6?',c:['for (int i = 0; i < n; i++) {','    for (int j = i + 1; j < n; j++) {','        count++;','    }','}'],o:['36','21','15','30'],a:2,w:'5 + 4 + 3 + 2 + 1 + 0 = 15 = n(n − 1) / 2.'}];
CARDS.push(['Loop count','for (int i = a; i < b; i++) runs b − a times; with <= it runs b − a + 1 times.'],['Trace table','One row per loop pass, one column per variable; the exam-day way to trace loops.'],['Nested loop count','Full square: n²; triangle (j < i): n(n − 1) / 2.']);
})();
