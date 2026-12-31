(()=>{
const DEF='name,population,area\nRiverton,52000,40.5\nLakeside,18500,12.0\nHill Park,91000,88.2\nBrookfield,33400,21.7\nPine Bay,7600,9.5';
function fileView(lines,cur){return '<div class="lbl" style="margin-bottom:4px">cities.csv (sample data, made up for practice)</div><div class="rungs">'+lines.map((l,i)=>`<div class="rung ${i===cur?'run cur':i<cur?'s':''}"><code>${esc(l)||'(empty line)'}</code><span class="b">${i===0?'header':'line '+i}</span></div>`).join('')+'</div>'}
function listView(objs){return objs.length?'<div class="lbl" style="margin:10px 0 4px">cities (ArrayList&lt;City&gt;)</div>'+tableH(['index','name','pop','area'],objs.map((o,i)=>[i,o.name,o.pop,o.area.toFixed(1)]),{hiLast:true}):''}
function genFile(text){const lines=text.split('\n').map(l=>l.replace(/\r$/,'')).filter((l,i,a)=>!(i===a.length-1&&l===''));const st=[],objs=[];
 const P=(line,cur,note,extra='',err)=>st.push({line,html:fileView(lines,cur)+extra+listView(objs),vars:{'cities.size()':objs.length},note,err});
 if(!lines.length)return[{line:0,html:'',vars:{},note:'The file is empty.',err:true}];
 P(1,-1,'Open the file with a Scanner. Nothing has been read yet.');
 P(2,0,'Read and throw away the header row, which only names the columns.');
 for(let i=1;i<lines.length;i++){
  P([3,4],i,`hasNextLine() is true, so read line ${i}: "${esc(lines[i])}".`);
  const parts=lines[i].split(',');P(5,i,`split(",") breaks it into ${parts.length} String${parts.length===1?'':'s'}.`,'<div style="margin-top:8px">'+cellsH(parts.map(p=>'"'+p+'"'),{sm:true})+'</div>');
  if(parts.length<3){P(6,i,`Exception: java.lang.ArrayIndexOutOfBoundsException: Index ${parts.length} out of bounds for length ${parts.length}. This row has too few fields.`,'',true);return st}
  if(!/^-?\d+$/.test(parts[1].trim())||parts[1]!==parts[1].trim()){P(6,i,`Exception: java.lang.NumberFormatException: For input string: "${esc(parts[1])}". parseInt needs digits only.`,'',true);return st}
  if(!/^-?\d+(\.\d+)?$/.test(parts[2].trim())){P(7,i,`Exception: java.lang.NumberFormatException: For input string: "${esc(parts[2])}".`,'',true);return st}
  objs.push({name:parts[0],pop:parseInt(parts[1],10),area:parseFloat(parts[2])});
  P([6,7,8],i,`parts[1] becomes the int ${objs[objs.length-1].pop} and parts[2] the double ${objs[objs.length-1].area}. A new City is added at index ${objs.length-1}.`)}
 if(!objs.length){P(3,lines.length,'hasNextLine() is false right away: the file had only a header.');return st}
 const big=objs.reduce((a,b)=>b.pop>a.pop?b:a),avg=objs.reduce((s,o)=>s+o.pop,0)/objs.length,dense=objs.reduce((a,b)=>b.pop/b.area>a.pop/a.area?b:a);
 P(3,lines.length,`hasNextLine() is false: done. ${objs.length} City objects loaded. Analysis: the largest is <b>${esc(big.name)}</b> (${big.pop}); the average population is <b>${avg.toFixed(1)}</b>; the densest is <b>${esc(dense.name)}</b> (${(dense.pop/dense.area).toFixed(1)} per unit of area).`);return st}
tracer($('#trFile'),{label:'file contents',area:6,speed:800,parse:s=>{if(s.split('\n').length>12)throw Error('Keep the file to 12 lines or fewer for this demo.');return s},algos:[
 {name:'Load cities.csv',def:DEF,gen:genFile,code:['Scanner in = new Scanner(new File("cities.csv"));','in.nextLine();                      // skip the header row','while (in.hasNextLine()) {','    String line = in.nextLine();','    String[] parts = line.split(",");','    int pop = Integer.parseInt(parts[1]);','    double area = Double.parseDouble(parts[2]);','    cities.add(new City(parts[0], pop, area));','}']}]});

TQ.data=[
 {q:'What does this print?',c:['ArrayList<Integer> a = new ArrayList<Integer>();','a.add(4);','a.add(6);','int x = a.get(0) + a.get(1);','System.out.println(x);'],o:['46','10','Compile error','[4, 6]'],a:1,w:'get returns Integer objects, which are unboxed to ints and added.'},
 {q:'What happens?',c:['Integer n = null;','int x = n + 1;'],o:['x is 1','x is 0','NullPointerException','Compile error'],a:2,w:'Unboxing null has no int value to produce, so Java throws NullPointerException.'},
 {q:'What is Integer.parseInt("007") + 1?',o:['"0071"','8','7','NumberFormatException'],a:1,w:'parseInt reads "007" as the number 7. Adding 1 gives 8.'},
 {q:'line is "Ana,17,3.9". After String[] p = line.split(","); what is p[1]?',o:['"Ana"','"17"','17','"3.9"'],a:1,w:'split returns Strings, indexed from 0. p[1] is the String "17"; parseInt turns it into a number.'},
 {q:'Which is the best reason to collect only the data a program actually needs?',o:['It makes the code shorter','It reduces privacy risk if the data leaks or is misused','Java limits file sizes','Wrapper classes are slow'],a:1,w:'Data that is never collected can never be leaked or misused.'}];
CARDS.push(['Wrapper classes','Integer and Double let primitives be stored as objects; parseInt and parseDouble convert text to numbers.'],['Reading a file','new Scanner(new File(name)); while (in.hasNextLine()) { String line = in.nextLine(); ... }'],['split','line.split(",") returns a String[] of the fields between commas.']);
})();
