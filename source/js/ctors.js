(()=>{
const BX=(id,s,x)=>O(id,'Box',[['size',s]],x);
const mv=(a,b,c)=>F('main()',V('Box','a',a),...(b!==undefined?[V('Box','b',b)]:[]),...(c!==undefined?[V('Box','c',c)]:[]));
stepper($('#stepBox'),{color:'var(--inh)',
 lines:['public class Box {','    private int size;','    public Box(int s) { size = s; }','    public void grow() { size++; }','    public Box bigger() { return new Box(size + 1); }','}','// in main:','Box a = new Box(3);','a.grow();','Box b = a.bigger();','Box c = b;'],
 start:{stack:[F('main()')],heap:[],line:0,note:'Predict first: after line 11, how many Box objects exist, and what sizes do they have?'},
 steps:[
 {line:8,stack:[mv('?'),F('Box(s)',V('Box','this','@1'),V('int','s',3))],heap:[BX('@1',0)],note:'<code>new</code> creates a Box on the heap with <code>size</code> at its default, 0. Then the constructor runs with <code>this</code> = the new object.'},
 {line:3,stack:[mv('?'),F('Box(s)',V('Box','this','@1'),V('int','s',3))],heap:[BX('@1',3)],flash:['size'],note:'<code>size = s</code> sets the field.'},
 {line:8,stack:[mv('@1')],heap:[BX('@1',3)],note:'The constructor frame is popped and the reference is stored in <code>a</code>.'},
 {line:[9,4],stack:[mv('@1'),F('grow()',V('Box','this','@1'))],heap:[BX('@1',4)],flash:['size'],note:'<code>a.grow()</code>: inside the method, <code>this</code> is <code>a</code>\'s object, so <code>size++</code> changes <b>that</b> object. This is a mutator.'},
 {line:[10,5],stack:[mv('@1'),F('bigger()',V('Box','this','@1'))],heap:[BX('@1',4),BX('@2',5)],note:'<code>bigger()</code> builds a <b>new</b> Box with size 4 + 1 and returns its reference. The original is unchanged.'},
 {line:10,stack:[mv('@1','@2')],heap:[BX('@1',4),BX('@2',5)],note:'<code>b</code> holds the returned reference.'},
 {line:11,stack:[mv('@1','@2','@2')],heap:[BX('@1',4),BX('@2',5)],note:'<code>c = b</code> copies the reference: two names, one object. Two Box objects exist, sizes 4 and 5.'}]});

/* scope checker */
const SRC=['public class Counter {','    private int count;              // instance variable','    private static int total;       // class (static) variable','    public void add(int amount) {   // parameter','        int before = count;         // local variable','        count += amount;','        for (int i = 0; i < 2; i++) {','            total++;','        }','        // i no longer exists here','    }','    public int getCount() {','        return count;','    }','}'];
const base=['count (instance)','total (static)'];
const SC={1:{v:[],n:'The class header. Nothing declared yet.'},2:{v:['count (instance)'],n:'Instance variables are visible in every instance method of the class.'},3:{v:base,n:'A static variable is shared by all Counter objects.'},
 4:{v:[...base,'amount (parameter)'],n:'A parameter exists from the start of its method to the end.'},5:{v:[...base,'amount (parameter)','before (local)'],n:'A local variable exists from its declaration to the closing brace of its block.'},6:{v:[...base,'amount (parameter)','before (local)'],n:'count is the field; amount and before are local to this call.'},
 7:{v:[...base,'amount (parameter)','before (local)','i (loop)'],n:'A variable declared in a for header exists only inside the loop.'},8:{v:[...base,'amount (parameter)','before (local)','i (loop)'],n:'Inside the loop body, i is visible.'},9:{v:[...base,'amount (parameter)','before (local)','i (loop)'],n:'The loop ends here.'},
 10:{v:[...base,'amount (parameter)','before (local)'],gone:['i (loop)'],n:'Using i here would be a compile error: "cannot find symbol".'},11:{v:[...base,'amount (parameter)','before (local)'],n:'At this brace the method ends, and amount and before disappear.'},
 12:{v:base,gone:['amount (parameter)','before (local)'],n:'A different method: add\'s parameter and locals are not visible here.'},13:{v:base,n:'An accessor can read the field.'},14:{v:base,n:''},15:{v:[],n:'End of the class.'}};
setCode($('#scCode'),SRC);
function sc(l){lit($('#scCode'),[l]);const s=SC[l];$('#scLine').textContent=l;$('#scChips').innerHTML=s.v.map(v=>`<span>${esc(v)}</span>`).join('')+(s.gone||[]).map(v=>`<span class="gone">${esc(v)}</span>`).join('')||'<span class="unset">nothing</span>';$('#scMsg').textContent=s.n||'Click another line.'}
$('#scCode').addEventListener('click',e=>{const ln=e.target.closest('.ln');if(ln)sc(+ln.dataset.l)});sc(8);

TQ.ctors=[
 {q:'Which is a correct constructor header for class Lamp?',o:['public void Lamp(boolean on)','public Lamp(boolean on)','public Lamp Lamp(boolean on)','public static Lamp(boolean on)'],a:1,w:'Same name as the class and no return type at all.'},
 {q:'What does new Lamp().isOn() return?',c:['public class Lamp {','    private boolean on;','    public Lamp() { }','    public boolean isOn() { return on; }','}'],o:['true','false','null','Compile error'],a:1,w:'The constructor sets nothing, so the boolean field keeps its default value, false.'},
 {q:'Which method can NOT be static in this class?',c:['public class Account {','    private double balance;','    // ...','}'],o:['A method that converts dollars to cents','A method that returns balance','A method that checks whether a PIN has 4 digits','A method that returns the interest rate constant'],a:1,w:'Reading balance needs a specific Account object. The others work only with their parameters or constants.'},
 {q:'What is printed?',c:['public static void reset(int[] a, int n) {','    a[0] = 0;','    n = 0;','}','// in main:','int[] arr = {5, 6};','int x = 5;','reset(arr, x);','System.out.println(arr[0] + " " + x);'],o:['0 0','5 5','0 5','5 0'],a:2,w:'The method follows the array reference and changes the real array, but n is just a copy of x.'},
 {q:'Where is the local variable temp in scope?',c:['public void swap() {','    if (a > b) {','        int temp = a;','        a = b;','        b = temp;','    }','    // line X','}'],o:['Everywhere in the class','The whole swap method','From its declaration to the end of the if block','Only on its own line'],a:2,w:'A local variable lives from its declaration to the closing brace of the block it was declared in. At line X it no longer exists.'},
 {q:'A method header is public int getTotal(). Which statement must appear in its body?',o:['System.out.println(total);','return total;','total = 0;','this.total;'],a:1,w:'A non-void method must return a value of the declared type on every path.'}];
CARDS.push(['Accessor / mutator','Accessor (getter) reports state without changing it; mutator changes state.'],['Scope','A variable is visible from its declaration to the end of the block where it was declared.'],['Shadowing','A parameter or local with the same name as a field hides it; use this.field.']);
})();
