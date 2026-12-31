(()=>{
/* division & remainder calculator */
function calc(){const out=$('#dvOut'),a=parseInt($('#dvA').value),b=parseInt($('#dvB').value);
 if(isNaN(a)||isNaN(b)){out.innerHTML='<p class="msg">Type two whole numbers.</p>';return}
 const z=b===0,boom='ArithmeticException: / by zero',q=z?null:Math.trunc(a/b),r=z?null:(a%b||0);
 const rows=[
  [`${a} / ${b}`,z?boom:String(q||0),'int ÷ int gives an int: the decimal part is cut off (toward zero).'],
  [`${a} % ${b}`,z?boom:String(r),'The remainder. Its sign follows the left number.'],
  [`(double) ${a} / ${b}`,jd(a/b),z?'Dividing a double by zero gives Infinity (or NaN for 0 / 0), not a crash.':'Cast first, so this is a real division.'],
  [`(double) (${a} / ${b})`,z?boom:jd(q||0),'Brackets first: the int division already threw away any decimal part.']];
 out.innerHTML='<div class="scroll-x"><table class="cmp"><tr><th>Expression</th><th>Value</th><th>Why</th></tr>'+rows.map(r=>`<tr><td><code>${esc(r[0])}</code></td><td><b style="font-family:var(--mono)">${esc(r[1])}</b></td><td>${esc(r[2])}</td></tr>`).join('')+'</table></div>'+(z?'':`<p class="msg ok" style="margin-top:10px">Check: <code>${b} * (${a} / ${b}) + ${a} % ${b}</code> = ${b} × ${q||0} + ${r} = <b>${b*(q||0)+r}</b>, which is <code>a</code> again. Division and remainder always fit together like this.</p>`)}
['#dvA','#dvB'].forEach(i=>$(i).addEventListener('input',calc));calc();

/* expression reducer */
const EX=[
 ['Precedence: * before +',['3 + 4 * 2','3 + 8','11'],['*, / and % run before + and −.','Now the addition. Both are ints, so the result is an int.']],
 ['Left to right, with int division',['10 / 4 * 4','2 * 4','8'],['/ and * have the same precedence, so go left to right. 10 / 4 is int division: 2, not 2.5.','Multiplying back can\'t restore the lost .5.']],
 ['One double changes everything',['10 / 4.0 * 4','2.5 * 4','10.0'],['4.0 is a double, so this is a real division.','double × int gives a double, printed as 10.0.']],
 ['Remainder in the middle',['17 % 5 + 2 * 3','2 + 2 * 3','2 + 6','8'],['% has the same precedence as * and /. 17 = 3 × 5 + 2, so 17 % 5 is 2.','Next the multiplication.','Finally the addition.']],
 ['Cast too late',['(double) (7 / 2)','(double) 3','3.0'],['Brackets first: 7 / 2 is int division, giving 3.','Casting 3 to double gives 3.0. The .5 was already gone.']],
 ['Cast first',['(double) 7 / 2','7.0 / 2','3.5'],['A cast applies to the value right after it, before the division.','double ÷ int is a real division.']],
 ['Casting truncates',['(int) 3.99','3'],['Casting a double to int chops off the decimal part. It does not round.']],
 ['Rounding with a cast',['(int) (2.6 + 0.5)','(int) 3.1','3'],['Add 0.5 first (inside the brackets).','Then truncate. Together this rounds a positive number to the nearest int.']],
 ['Overflow',['Integer.MAX_VALUE + 1','2147483647 + 1','-2147483648'],['Integer.MAX_VALUE is the largest possible int.','The true answer doesn\'t fit in 32 bits, so it wraps around to the most negative int. No error is reported.']],
 ['Strings join left to right',['"Sum: " + 3 + 4','"Sum: 3" + 4','"Sum: 34"'],['String + int gives a String: the 3 is joined on.','Again String + int: joined, not added. "Sum: " + (3 + 4) would give "Sum: 7".']],
 ['Negative division',['-7 / 2 + -7 % 2','-3 + -7 % 2','-3 + -1','-4'],['Integer division truncates toward zero: −3.5 becomes −3 (not −4).','The remainder takes the sign of the left operand: −7 % 2 is −1.','Finally the addition.']],
 ['Mixed types in a condition',['5 / 2 == 2.5','2 == 2.5','false'],['5 / 2 is int division: 2.','2 is widened to 2.0, and 2.0 is not 2.5.']]];
let ex=0,k=0;const sel=$('#exSel');sel.innerHTML=EX.map((e,i)=>`<option value="${i}">${esc(e[0])}</option>`).join('');
function drawEx(){const e=EX[ex],steps=e[1];$('#exSteps').innerHTML=steps.slice(0,k+1).map((s,i)=>`<div class="${i===k?'last':''}">${i?'→ ':''}${hl(s)}</div>`).join('');
 const n=$('#exNote');n.className='msg'+(k===steps.length-1?' ok':'');n.innerHTML=k===0?'What will this evaluate to? Decide, then press <b>Next step</b>.':esc(e[2][k-1])+(k===steps.length-1?' <b>Final value.</b>':'');$('#exNext').disabled=k>=steps.length-1}
sel.addEventListener('change',()=>{ex=+sel.value;k=0;drawEx()});
$('#exNext').onclick=()=>{if(k<EX[ex][1].length-1)k++;drawEx()};
$('#exAll').onclick=()=>{k=EX[ex][1].length-1;drawEx()};drawEx();

TQ.basics=[
 {q:'What is the value of 13 / 4 + 13 % 4?',o:['3.25','4','6','7'],a:1,w:'13 = 3 × 4 + 1, so 13 / 4 is 3 and 13 % 4 is 1. The total is 4.'},
 {q:'What does this print?',c:['double d = 9 / 2;','System.out.println(d);'],o:['4.5','4.0','4','Compile error'],a:1,w:'9 / 2 is evaluated first as int division (4), then widened to 4.0 when stored in the double.'},
 {q:'Which expression gives 2.5?',o:['(double) (5 / 2)','5 / 2','(double) 5 / 2','(int) 5.0 / 2'],a:2,w:'The cast applies to 5 first, so it becomes 5.0 / 2 = 2.5.'},
 {q:'What is x after this code?',c:['int x = 20;','x -= 5;','x *= 2;','x %= 7;'],o:['30','2','4','6'],a:1,w:'20 − 5 = 15, 15 × 2 = 30, 30 % 7 = 2.'},
 {q:'What happens?',c:['int big = Integer.MAX_VALUE;','big++;','System.out.println(big);'],o:['Prints 2147483648','Prints -2147483648','ArithmeticException','Compile error'],a:1,w:'int overflow wraps around silently to Integer.MIN_VALUE.'},
 {q:'A program runs without crashing but prints the wrong average. What kind of error is this?',o:['Compile-time error','Run-time error','Logic error','Syntax error'],a:2,w:'It compiled and ran, so the mistake is in the logic, for example integer division.'}];
CARDS.push(['Integer division','int / int truncates toward zero: 7 / 2 is 3, -7 / 2 is -3.'],['% (remainder)','What is left after division: 17 % 5 is 2. n % 2 == 0 means even.'],['Casting','(int) 3.99 is 3 (truncates). (double) 7 / 2 is 3.5.'],['Overflow','Going past Integer.MAX_VALUE wraps to Integer.MIN_VALUE without an error.']);
})();
