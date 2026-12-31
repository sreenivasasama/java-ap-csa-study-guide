(()=>{
/* header anatomy */
const PARTS=[['public','Access modifier','Anyone, from any class, can call this method. (private would allow only this class.)'],
 ['static','Class method','The method belongs to the class, not to an object. Call it as Grades.average(90, 85), with no object needed.'],
 ['double','Return type','The method hands back one double. A method that hands back nothing says void here.'],
 ['average','Method name','A verb-like name in camelCase. Together with the parameter types it forms the signature: average(int, int).'],
 ['(int a, int b)','Parameter list','Two inputs, both int. Inside the method they are variables named a and b, holding copies of the arguments.'],
 ['{ return (a + b) / 2.0; }','Body','The code that runs. return sends the value back and ends the method immediately. 2.0 makes the division real.']];
let cur=0;function anat(){$('#anat').innerHTML=PARTS.map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===cur}">${esc(p[0])}</button>`).join('');const p=PARTS[cur];$('#anatMsg').innerHTML=`<b>${esc(p[1])}:</b> ${esc(p[2])}`}
$('#anat').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.i;anat()}});anat();

/* random range */
function roll(){const lo=parseInt($('#rLo').value),hi=parseInt($('#rHi').value),f=$('#rForm').value,msg=$('#rMsg');
 if(isNaN(lo)||isNaN(hi)||hi<lo){msg.className='msg err';msg.textContent='Make low a whole number that is not bigger than high.';return}
 if(hi-lo>24){msg.className='msg';msg.textContent='Use a range of 25 values or fewer so the chart fits.';return}
 const n=hi-lo+1,code={ok:`(int) (Math.random() * (${hi} - ${lo} + 1)) + ${lo}`,cast:`(int) Math.random() * (${hi} - ${lo} + 1) + ${lo}`,plus:`(int) (Math.random() * (${hi} - ${lo})) + ${lo}`}[f];
 setCode($('#rCode'),[`int r = ${code};`]);
 const counts={};for(let k=lo;k<=hi;k++)counts[k]=0;
 for(let t=0;t<1000;t++){const r=Math.random();const v=f==='ok'?Math.floor(r*n)+lo:f==='cast'?0*n+lo:Math.floor(r*(n-1))+lo;counts[v]=(counts[v]||0)+1}
 const mx=Math.max(...Object.values(counts),1);
 $('#rHist').innerHTML=Object.keys(counts).sort((a,b)=>a-b).map(k=>`<div><b>${counts[k]}</b><i style="height:${Math.max(2,counts[k]/mx*110)}px"></i><span>${k}</span></div>`).join('');
 msg.className='msg '+(f==='ok'?'ok':'err');
 msg.innerHTML=f==='ok'?`Every value from ${lo} to ${hi} appears, each about ${Math.round(1000/n)} times. Count of possible values: high − low + 1 = ${n}.`:f==='cast'?`Every roll is ${lo}. The cast applies to Math.random() alone, turning a number in [0, 1) into 0, so the rest is 0 × ${n} + ${lo}.`:`${hi} never appears. Without + 1 there are only ${n-1} possible values, ${lo} to ${hi-1}.`}
$('#rRoll').onclick=roll;['#rLo','#rHi','#rForm'].forEach(i=>$(i).addEventListener('change',roll));roll();

/* call stack */
const mf=v=>F('main()',V('int','total',v));
stepper($('#stepCall'),{color:'var(--enc)',
 lines:['static int square(int n) {','    int result = n * n;','    return result;','}','static int sumSquares(int a, int b) {','    return square(a) + square(b);','}','// in main:','int total = sumSquares(3, 4);'],
 start:{stack:[mf('?')],heap:[],line:0,note:'Predict first: what ends up in <code>total</code>?'},
 steps:[
 {line:9,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4))],heap:[],note:'Calling <code>sumSquares(3, 4)</code> pushes a new frame. The arguments 3 and 4 are copied into parameters <code>a</code> and <code>b</code>. main waits.'},
 {line:6,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4)),F('square(n)',V('int','n',3))],heap:[],note:'To compute <code>square(a)</code>, Java calls <code>square(3)</code>: another frame on top.'},
 {line:2,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4)),F('square(n)',V('int','n',3),V('int','result',9))],heap:[],note:'A local variable <code>result</code> exists only inside this frame.'},
 {line:3,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4),V('int','square(a)',9))],heap:[],note:'<code>return</code> sends 9 back and the square frame is popped. Its <code>n</code> and <code>result</code> are gone.'},
 {line:6,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4),V('int','square(a)',9)),F('square(n)',V('int','n',4))],heap:[],note:'Now <code>square(b)</code>: a brand-new frame with its own <code>n</code>, this time 4.'},
 {line:2,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4),V('int','square(a)',9)),F('square(n)',V('int','n',4),V('int','result',16))],heap:[],note:'result is 16 in this frame.'},
 {line:3,stack:[mf('?'),F('sumSquares(a, b)',V('int','a',3),V('int','b',4),V('int','square(a)',9),V('int','square(b)',16))],heap:[],note:'Returns 16; that frame is popped too.'},
 {line:6,stack:[mf('?')],heap:[],note:'9 + 16 = 25 is returned to main, and the sumSquares frame is popped.'},
 {line:9,stack:[mf(25)],heap:[],note:'<code>total</code> is <b>25</b>. Only main\'s frame is left.'}]});

TQ.methods=[
 {q:'Which call matches public static double area(int w, int h)?',o:['double x = area(3.0, 4.0);','double x = area(3, 4);','int x = area(3, 4);','area(3);'],a:1,w:'Two int arguments match (int w, int h). Storing a double in an int, passing doubles into int parameters, or passing one argument all fail to compile.'},
 {q:'Which expression gives a random integer from 5 to 10 inclusive?',o:['(int) (Math.random() * 10) + 5','(int) (Math.random() * 6) + 5','(int) Math.random() * 6 + 5','(int) (Math.random() * 5) + 5'],a:1,w:'There are 10 − 5 + 1 = 6 possible values, so multiply by 6 and add 5. The cast must wrap the multiplication.'},
 {q:'What is the type and value of Math.sqrt(25)?',o:['int 5','double 5.0','double 25.0','int 25'],a:1,w:'Math.sqrt always returns a double.'},
 {q:'Which pair of methods can NOT both exist in one class?',o:['int f(int x) and int f(double x)','int f(int x) and double f(int x)','int f(int x) and int f(int x, int y)','void f() and void f(String s)'],a:1,w:'Same name and same parameter list: they differ only by return type, which Java can\'t use to tell calls apart.'},
 {q:'What does this print?',c:['public static int addOne(int n) {','    n = n + 1;','    return n;','}','// in main:','int x = 5;','addOne(x);','System.out.println(x);'],o:['5','6','Compile error','0'],a:0,w:'n is a copy of x. The method\'s result (6) was never stored, and x itself never changed.'},
 {q:'A method has the precondition "list is not empty". On the AP exam, should your answer check for an empty list?',o:['Yes, always','No, you may assume preconditions are met','Only with try/catch','Only if the method is static'],a:1,w:'Preconditions are promises from the caller. Spend your time on what the question actually asks.'}];
CARDS.push(['Method signature','The name plus parameter types, e.g. average(int, int).'],['Parameter vs argument','Parameters are in the header; arguments are the values passed in the call.'],['Random range','(int) (Math.random() * (high - low + 1)) + low'],['Precondition','Something the caller guarantees before the call; you may assume it on the exam.']);
})();
