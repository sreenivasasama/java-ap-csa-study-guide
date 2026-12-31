(()=>{
/* ---------- encapsulation demo ---------- */
(function(){let mode='private',bal=100;const log=[];const fmt=v=>(v<0?'-':'')+'$'+Math.abs(v).toFixed(2);
 const lines=()=>['public class BankAccount {',`  ${mode} double balance;`,'  public double getBalance() { return balance; }','  public void deposit(double amt) {','    if (amt > 0) balance += amt;','  }','  public void withdraw(double amt) {','    if (amt > 0 && amt <= balance) balance -= amt;','  }','}'];
 function draw(){const box=$('#encCode');box.innerHTML='<div class="code"></div>';setCode($('.code',box),lines());
  $('#encPriv').setAttribute('aria-pressed',mode==='private');$('#encPub').setAttribute('aria-pressed',mode==='public');
  const b=$('#encBal');b.textContent=fmt(bal);b.classList.toggle('bad',bal<0);$('#encLog').innerHTML=log.slice(0,6).map(x=>`<div>${esc(x)}</div>`).join('')}
 function say(t,c,ls){const m=$('#encMsg');m.className='msg '+(c||'');m.innerHTML=t;log.unshift(m.textContent);draw();if(ls){const code=$('#encCode .code');lit(code,ls);setTimeout(()=>lit(code,[]),1400)}}
 const amt=()=>parseFloat($('#encAmt').value)||0;
 $('#encPriv').onclick=()=>{mode='private';say('<b>private</b>: only code inside BankAccount can touch balance.','ok')};
 $('#encPub').onclick=()=>{mode='public';say('<b>public</b>: anyone can touch balance directly. Try the red button.','')};
 $('#encDep').onclick=()=>{const a=amt();if(a>0){bal+=a;say(`<b>deposit(${a})</b> accepted.`,'ok',[4,5])}else say(`<b>deposit(${a})</b> rejected: amount must be positive.`,'err',[5])};
 $('#encWd').onclick=()=>{const a=amt();if(a>0&&a<=bal){bal-=a;say(`<b>withdraw(${a})</b> accepted.`,'ok',[8])}else say(`<b>withdraw(${a})</b> rejected: the method protects the balance.`,'err',[8])};
 $('#encHackBtn').onclick=()=>{const v=parseFloat($('#encHack').value)||0;
  if(mode==='private')say(`BankAccount.java: error: balance has private access in BankAccount<br>&nbsp;&nbsp;acct.balance = ${v};`,'err',[2]);
  else{bal=v;say(`acct.balance = ${v}: nothing checked it. The invariant "balance is never negative" is broken.`,'err',[2])}};
 draw()})();

/* ---------- leak demo ---------- */
(function(){let safe=false,inner,caller,ran;
 const src=()=>['public class Gradebook {','    private int[] scores = {90, 85, 77};','    public int[] getScores() {',safe?'        return scores.clone();   // hand out a copy':'        return scores;           // hands out the address','    }','}','// caller, somewhere else:','int[] s = book.getScores();','s[0] = 0;'];
 function reset(){inner=[90,85,77];caller=null;ran=false;draw();const m=$('#lkMsg');m.className='msg';m.textContent='Pick a getter version, then run the caller\'s code.'}
 const tag=(a,col)=>`<span class="addr" style="background:var(${col})">${a}</span>`;
 function cells(arr,hit){return arr?arr.map((v,i)=>`<span class="${hit&&i===0?'hit':''}">${v}</span>`).join(''):'<span style="border-style:dashed;color:var(--muted);font-size:13px">not called yet</span>'}
 function draw(){$('#lkCode').innerHTML='<div class="code"></div>';setCode($('#lkCode .code'),src());
  $('#lkLeak').setAttribute('aria-pressed',!safe);$('#lkSafe').setAttribute('aria-pressed',safe);
  $('#lkInner').innerHTML=cells(inner,ran&&!safe);$('#lkCaller').innerHTML=cells(caller,ran);
  $('#lkA1').innerHTML=tag('@1','--r3');$('#lkA2').innerHTML=caller?(safe?tag('@2','--r2'):tag('@1','--r3')):''}
 $('#lkRun').onclick=()=>{inner=[90,85,77];if(safe){caller=inner.slice();caller[0]=0}else{inner[0]=0;caller=inner}ran=true;draw();lit($('#lkCode .code'),[8,9]);
  const m=$('#lkMsg');if(safe){m.className='msg ok';m.innerHTML='The caller changed its own copy (<code>@2</code>). The private array is untouched.'}else{m.className='msg err';m.innerHTML='Both variables hold <code>@1</code>, the same array. The caller just changed private data without calling any Gradebook method.'}};
 $('#lkLeak').onclick=()=>{safe=false;reset()};$('#lkSafe').onclick=()=>{safe=true;reset()};$('#lkReset').onclick=reset;reset()})();

})();
