(()=>{
/* ---------- grid explorer ---------- */
(function(){const G=[[3,8,1,9,4],[7,2,6,5,0],[4,9,3,8,2],[6,1,7,2,5]];let mode='pick',sel=[1,3],timers=[];const box=$('#gx'),info=$('#gxInfo');
 const ROW=['for (int r = 0; r < grid.length; r++) {         // rows outside','    for (int c = 0; c < grid[r].length; c++) {   // columns inside','        visit(grid[r][c]);','    }','}'];
 const COL=['for (int c = 0; c < grid[0].length; c++) {      // columns outside','    for (int r = 0; r < grid.length; r++) {      // rows inside','        visit(grid[r][c]);','    }','}'];
 function stopT(){timers.forEach(clearTimeout);timers=[]}
 function draw(){const cls={},[r,c]=sel;
  if(mode==='pick'){G.forEach((row,rr)=>row.forEach((_,cc)=>{if(rr===r||cc===c)cls[rr+','+cc]='line'}));cls[r+','+c]='on';info.className='msg';info.innerHTML=`<code>grid[${r}][${c}]</code> is <b>${G[r][c]}</b>. Row ${r} first (counting from the top, starting at 0), then column ${c} (from the left).`}
  else{let n=0,s=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const rr=r+dr,cc=c+dc;if(rr>=0&&rr<G.length&&cc>=0&&cc<G[0].length){cls[rr+','+cc]='nb';n++;s+=G[rr][cc]}}cls[r+','+c]='on';info.className='msg';info.innerHTML=`<code>grid[${r}][${c}]</code> has <b>${n}</b> neighbours inside the grid (their sum is ${s}). ${n<8?'An edge or corner cell has fewer than 8: the bounds check skips positions outside the array.':'A cell in the middle has all 8.'}`}
  box.innerHTML=gridH(G,{cls,click:true})}
 function setMode(m){stopT();mode=m;$('#gxPick').setAttribute('aria-pressed',m==='pick');$('#gxNb').setAttribute('aria-pressed',m==='nb');draw()}
 box.addEventListener('click',e=>{const td=e.target.closest('td[data-r]');if(!td)return;stopT();sel=[+td.dataset.r,+td.dataset.c];draw()});
 box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const td=e.target.closest('td[data-r]');if(td){e.preventDefault();td.click()}}});
 $('#gxPick').onclick=()=>setMode('pick');$('#gxNb').onclick=()=>setMode('nb');
 function walk(colMajor){stopT();const ord={},order=[];if(colMajor){for(let c=0;c<5;c++)for(let r=0;r<4;r++)order.push([r,c])}else{for(let r=0;r<4;r++)for(let c=0;c<5;c++)order.push([r,c])}
  setCode($('#gxCode'),colMajor?COL:ROW);info.className='msg';info.innerHTML=colMajor?'<b>Column-major</b>: go down column 0, then column 1, and so on. The <b>outer</b> loop picks the column.':'<b>Row-major</b>: read row 0 left to right, then row 1, like reading a page. The <b>outer</b> loop picks the row. This is the usual order.';
  order.forEach(([r,c],k)=>timers.push(setTimeout(()=>{ord[r+','+c]=k+1;const cls={};Object.keys(ord).forEach(x=>cls[x]='seen');cls[r+','+c]='on';box.innerHTML=gridH(G,{cls,ord,click:true});lit($('#gxCode'),[1,2,3])},k*200)))}
 $('#gxRow').onclick=()=>walk(false);$('#gxCol').onclick=()=>walk(true);
 setCode($('#gxCode'),ROW);draw()})();

/* ---------- grid algorithms ---------- */
const gridParse=s=>{const g=s.split('/').map(r=>r.trim().split(/[\s,]+/).filter(Boolean).map(x=>{const v=Number(x);if(!Number.isInteger(v)||Math.abs(v)>999)throw Error(`"${x}" is not a whole number between -999 and 999.`);return v}));if(g.length<2||g.some(r=>r.length<2))throw Error('Use at least 2 rows of at least 2 numbers, with rows separated by /');if(g.some(r=>r.length!==g[0].length))throw Error('For this demo every row needs the same number of values.');if(g.length*g[0].length>30)throw Error('Keep it to 30 numbers or fewer.');return g};
function seenRM(g,r,c){const cls={};g.forEach((row,rr)=>row.forEach((_,cc)=>{if(r!=null&&(rr<r||(rr===r&&c!=null&&cc<c)))cls[rr+','+cc]='seen'}));return cls}
function seenCM(g,r,c){const cls={};g.forEach((row,rr)=>row.forEach((_,cc)=>{if(c!=null&&(cc<c||(cc===c&&r!=null&&rr<r)))cls[rr+','+cc]='seen'}));return cls}
function genRowSum(g){const st=[],R=g.length,C=g[0].length,rs=Array(R).fill(0);const P=(line,r,c,note)=>{const cls=seenRM(g,r,c);if(r!=null&&c!=null)cls[r+','+c]='on';st.push({line,html:gridH(g,{cls,rowSum:[...rs]}),vars:{r:r!=null&&r<R?r:'–',c:c??'–','rowSum[r]':r!=null&&r<R?rs[r]:'–'},note})};
 P(1,null,null,'rowSum gets one slot per row, all starting at 0.');
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){rs[r]+=g[r][c];P(4,r,c,`rowSum[${r}] += grid[${r}][${c}] (${g[r][c]}), giving ${rs[r]}.${c===C-1?` Row ${r} is finished.`:''}`)}
 P(6,R,null,'Done. The outer loop moved down the rows; the inner loop went across each row. That is <b>row-major</b> order.');return st}
function genColSum(g){const st=[],R=g.length,C=g[0].length,cs=Array(C).fill(0);const P=(line,r,c,note)=>{const cls=seenCM(g,r,c);if(r!=null&&c!=null)cls[r+','+c]='on';st.push({line,html:gridH(g,{cls,colSum:[...cs]}),vars:{c:c!=null&&c<C?c:'–',r:r??'–','colSum[c]':c!=null&&c<C?cs[c]:'–'},note})};
 P(1,null,null,'colSum gets one slot per column. Note the size: grid[0].length.');
 for(let c=0;c<C;c++)for(let r=0;r<R;r++){cs[c]+=g[r][c];P(4,r,c,`colSum[${c}] += grid[${r}][${c}] (${g[r][c]}), giving ${cs[c]}.${r===R-1?` Column ${c} is finished.`:''}`)}
 P(6,null,C,'Done. Here the <b>outer</b> loop picks the column and the inner loop goes down it: <b>column-major</b> order. Notice we still write grid[r][c], row first.');return st}
function genGMax(g){const st=[],R=g.length,C=g[0].length;let best=g[0][0],br=0,bc=0;const P=(line,r,c,note)=>{const cls=seenRM(g,r,c);cls[br+','+bc]='hit';if(r!=null&&c!=null&&r<R)cls[r+','+c]='on';st.push({line,html:gridH(g,{cls}),vars:{r:r!=null&&r<R?r:'–',c:c??'–',best,bestR:br,bestC:bc},note})};
 P(1,null,null,'Start with the top-left value as the best so far, and remember its position.');
 for(let r=0;r<R;r++)for(let c=0;c<C;c++){const big=g[r][c]>best;P(4,r,c,`grid[${r}][${c}] is ${g[r][c]}. Bigger than ${best}? ${big?'Yes.':'No.'}`);if(big){best=g[r][c];br=r;bc=c;P(5,r,c,`New best: ${best} at row ${r}, column ${c}.`)}}
 P(8,R,null,`Largest value <b>${best}</b> at grid[${br}][${bc}]. FRQs often ask for the location, so store both indexes, not just the value.`);return st}
tracer($('#trGrid'),{label:'grid (rows separated by /)',size:30,parse:gridParse,algos:[
 {name:'Row sums',def:'3 8 1 9 / 7 2 6 5 / 4 9 3 8',gen:genRowSum,code:['int[] rowSum = new int[grid.length];','for (int r = 0; r < grid.length; r++) {','    for (int c = 0; c < grid[r].length; c++) {','        rowSum[r] += grid[r][c];','    }','}']},
 {name:'Column sums',def:'3 8 1 9 / 7 2 6 5 / 4 9 3 8',gen:genColSum,code:['int[] colSum = new int[grid[0].length];','for (int c = 0; c < grid[0].length; c++) {','    for (int r = 0; r < grid.length; r++) {','        colSum[c] += grid[r][c];','    }','}']},
 {name:'Maximum and its location',def:'3 8 1 9 / 7 2 6 5 / 4 9 3 8',gen:genGMax,code:['int best = grid[0][0], bestR = 0, bestC = 0;','for (int r = 0; r < grid.length; r++) {','    for (int c = 0; c < grid[r].length; c++) {','        if (grid[r][c] > best) {','            best = grid[r][c]; bestR = r; bestC = c;','        }','    }','}']}]});

const G2=[V('int[][]','g','@1')];
stepper($('#stepGrid'),{color:'var(--grd)',
 lines:['int[][] g = new int[2][3];','g[1][2] = 7;','int[] row = g[1];','row[0] = 5;','int[][] t = new int[3][];','t[0] = new int[1];','t[2] = new int[3];'],
 start:{stack:M1(),heap:[],line:0,note:'Predict first: how many array objects does line 1 create?'},
 steps:[
 {line:1,stack:M1(...G2),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[0,0,0])],note:'<b>Three</b> arrays: an outer array holding 2 references, plus one array per row. A 2D array is an array of arrays.'},
 {line:2,stack:M1(...G2),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[0,0,7])],flash:['[2]'],note:'<code>g[1][2]</code>: follow <code>g</code> to @1, take slot [1] to reach row @3, then slot [2].'},
 {line:3,stack:M1(...G2,V('int[]','row','@3')),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[0,0,7])],note:'<code>g[1]</code> is a whole row, an <code>int[]</code>. <code>row</code> now shares it (no copy).'},
 {line:4,stack:M1(...G2,V('int[]','row','@3')),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[5,0,7])],flash:['[0]'],note:'Changing <code>row[0]</code> changes <code>g[1][0]</code>: same row array.'},
 {line:5,stack:M1(...G2,V('int[]','row','@3'),V('int[][]','t','@4')),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[5,0,7]),O('@4','int[][]',[['[0]',null],['[1]',null],['[2]',null]])],note:'<code>new int[3][]</code> builds only the outer array. Every row is <code>null</code>: <code>t[0].length</code> would throw NullPointerException.'},
 {line:6,stack:M1(...G2,V('int[]','row','@3'),V('int[][]','t','@4')),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[5,0,7]),O('@4','int[][]',[['[0]','@5'],['[1]',null],['[2]',null]]),IA('@5',[0])],flash:['[0]'],note:'Row 0 gets an array of length 1.'},
 {line:7,stack:M1(...G2,V('int[]','row','@3'),V('int[][]','t','@4')),heap:[O('@1','int[][]',[['[0]','@2'],['[1]','@3']]),IA('@2',[0,0,0]),IA('@3',[5,0,7]),O('@4','int[][]',[['[0]','@5'],['[1]',null],['[2]','@6']]),IA('@5',[0]),IA('@6',[0,0,0])],flash:['[2]'],note:'Row 2 has length 3. Rows of different lengths make a <b>jagged</b> array. That\'s why careful code uses <code>t[r].length</code> for each row.'}]});

})();
