// node tools/smoke.mjs [url]  — opens the built site in headless Edge/Chrome and exercises it
import {spawn} from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const exe=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].find(f=>fs.existsSync(f));
const url=process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href, shots=process.argv[3];
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'smoke-'));
const br=spawn(exe,['--headless=new','--remote-debugging-port=9333','--user-data-dir='+dir,'--no-first-run','about:blank']);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let tabs;for(let i=0;i<60&&!tabs;i++){await sleep(250);try{tabs=await (await fetch('http://127.0.0.1:9333/json')).json()}catch{}}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const wait={},errs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)wait[m.id](m);
 if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
 if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errs.push(m.params.args.map(a=>a.value||a.description).join(' '))};
const send=(method,params={})=>new Promise(r=>{wait[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const js=async x=>{const m=await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(m.result.exceptionDetails)throw Error(m.result.exceptionDetails.exception.description);return m.result.result.value};
await send('Runtime.enable');await send('Page.enable');
const size=(w,h)=>send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<600});
const shot=async n=>{if(shots)fs.writeFileSync(path.join(shots,n+'.png'),Buffer.from((await send('Page.captureScreenshot')).result.data,'base64'))};
await size(1280,900);await send('Page.navigate',{url});await sleep(3000);
await js('window.confirm=()=>true;window.alert=()=>{};localStorage.clear()');
const pages=await js(`(async()=>{const out=[];for(const t of TABS){location.hash=t;await new Promise(r=>setTimeout(r,60));const s=document.querySelector('[data-tab="'+t+'"]');out.push({t,shown:!!s&&!s.hidden,chars:s?s.innerText.length:0,quiz:s?s.querySelectorAll('.qz .qq').length:0,wide:document.documentElement.scrollWidth>innerWidth+1})}return out})()`);
console.table(pages);
for(const x of 'ABC'){
 const r=await js(`(async()=>{location.hash='exam${x}';await new Promise(r=>setTimeout(r,100));const h=document.querySelector('#ex${x}');
  const click=s=>h.querySelector(s).click();
  click('[data-act=begin]');let n=0;
  while(true){click('.exopt[data-j="0"]');n++;const nx=h.querySelector('[data-act=next]');if(nx.disabled)break;nx.click()}
  const clock=h.querySelector('#extime').textContent;
  click('[data-act=finish1]');
  ;if(h.querySelector('[data-act=go]'))click('[data-act=go]');const boxes=h.querySelectorAll('textarea').length;click('[data-act=submit]');
  const ap=h.querySelector('.exap').textContent;click('[data-view=mcq]');const rev=h.querySelectorAll('.exrev').length;
  click('[data-view=frq]');const rub=h.querySelectorAll('[data-tick]').length;
  return {n,clock,boxes,ap,rev,rub}})()`);
 console.log('exam ${x}'.replace('${x}',x),JSON.stringify(r));
}
if(shots){for(const t of ['home','strings','examB']){await js(`location.hash='${t}'`);await sleep(300);await shot(t)}
 await js(`location.hash='strings'`);await sleep(100);await js(`document.querySelector('#strings-m').scrollIntoView()`);await sleep(300);await shot('master');
 await size(390,844);await js(`scrollTo(0,0)`);await sleep(300);await js(`document.querySelector('#strings-m').scrollIntoView()`);await sleep(300);await shot('phone')}
console.log('errors:',errs.length?errs:'none');ws.close();br.kill();
