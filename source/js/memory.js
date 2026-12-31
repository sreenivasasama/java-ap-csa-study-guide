(()=>{
const xy=[V('int','x',5),V('int','y',9)];
stepper($('#stepMem'),{color:'var(--acc)',
 lines:['int x = 5;','int y = x;','y = 9;','Dog a = new Dog("Rex", 3);','Dog b = a;','b.setName("Max");','System.out.println(a.getName());   // Max','Dog c = new Dog("Max", 3);','System.out.println(a == c);        // false','System.out.println(a == b);        // true','a = null;','System.out.println(a.getName());   // crash'],
 start:{stack:M1(),heap:[],line:0,note:'Press <b>Next</b> to run the first line. Each step shows memory right after that line.'},
 steps:[
 {line:1,stack:M1(V('int','x',5)),heap:[],note:'A primitive stores its <b>value</b> right in the variable, on the stack.'},
 {line:2,stack:M1(V('int','x',5),V('int','y',5)),heap:[],note:'<code>y</code> gets a <b>copy</b> of 5. x and y are now independent.'},
 {line:3,stack:M1(...xy),heap:[],note:'Changing y leaves x alone. Primitives copy values.'},
 {line:4,stack:M1(...xy,V('Dog','a','@1')),heap:[dog('@1','Rex',3)],note:'<code>new</code> builds a Dog on the <b>heap</b>. Variable <code>a</code> stores only its address, <code>@1</code>. That is a reference.'},
 {line:5,stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1')),heap:[dog('@1','Rex',3)],note:'<code>b = a</code> copies the <b>address</b>, not the dog. Still one Dog, now with two names. This is called <b>aliasing</b>.'},
 {line:6,stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1')),heap:[dog('@1','Max',3)],flash:['name'],note:'<code>b.setName</code> follows the address and changes the one Dog.'},
 {line:7,out:'Max',stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1')),heap:[dog('@1','Max',3)],note:'<code>a</code> sees the change because it points to the same object.'},
 {line:8,stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1'),V('Dog','c','@2')),heap:[dog('@1','Max',3),dog('@2','Max',3)],note:'A second, separate Dog with identical contents. Different address: <code>@2</code>.'},
 {line:9,out:'false',stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1'),V('Dog','c','@2')),heap:[dog('@1','Max',3),dog('@2','Max',3)],note:'<code>==</code> compares <b>addresses</b>. @1 and @2 differ, so false, even though both dogs look identical.'},
 {line:10,out:'true',stack:M1(...xy,V('Dog','a','@1'),V('Dog','b','@1'),V('Dog','c','@2')),heap:[dog('@1','Max',3),dog('@2','Max',3)],note:'Same address, so true.'},
 {line:11,stack:M1(...xy,V('Dog','a',null),V('Dog','b','@1'),V('Dog','c','@2')),heap:[dog('@1','Max',3),dog('@2','Max',3)],note:'<code>a</code> now points nowhere. The first Dog survives because <code>b</code> still points to it.'},
 {line:12,out:'Exception in thread "main" java.lang.NullPointerException',err:true,stack:M1(...xy,V('Dog','a',null),V('Dog','b','@1'),V('Dog','c','@2')),heap:[dog('@1','Max',3),dog('@2','Max',3)],note:'There is no address to follow, so Java throws <b>NullPointerException</b> and the program stops.'}]});

stepper($('#stepPass'),{color:'var(--acc)',
 lines:['static void rename(Dog d) {','    d.setName("Max");      // follow the address','    d = new Dog("Bo", 1);  // point the COPY elsewhere','}','// in main:','Dog a = new Dog("Rex", 3);','rename(a);','System.out.println(a.getName());'],
 start:{stack:M1(),heap:[],line:0,note:'Predict first: after <code>rename(a)</code>, what is <code>a</code>\'s name? Rex, Max or Bo?'},
 steps:[
 {line:6,stack:M1(V('Dog','a','@1')),heap:[dog('@1','Rex',3)],note:'One Dog on the heap; <code>a</code> holds its address.'},
 {line:7,stack:[F('main()',V('Dog','a','@1')),F('rename(d)',V('Dog','d','@1'))],heap:[dog('@1','Rex',3)],note:'Calling <code>rename</code> pushes a new frame. Parameter <code>d</code> gets a <b>copy of the value in a</b>: the address <code>@1</code>. That is pass-by-value.'},
 {line:2,stack:[F('main()',V('Dog','a','@1')),F('rename(d)',V('Dog','d','@1'))],heap:[dog('@1','Max',3)],flash:['name'],note:'<code>d</code> follows the address to the same Dog and changes it. main\'s dog is affected.'},
 {line:3,stack:[F('main()',V('Dog','a','@1')),F('rename(d)',V('Dog','d','@2'))],heap:[dog('@1','Max',3),dog('@2','Bo',1)],note:'Reassigning <code>d</code> changes only rename\'s copy. <code>a</code> in main still holds <code>@1</code>.'},
 {line:4,stack:M1(V('Dog','a','@1')),heap:[dog('@1','Max',3),dog('@2','Bo',1,{gc:true})],note:'The method returns and its frame is popped. Nothing points to Bo any more.'},
 {line:8,out:'Max',stack:M1(V('Dog','a','@1')),heap:[dog('@1','Max',3),dog('@2','Bo',1,{gc:true})],note:'<b>Max</b>. The method could change the object, but it could not change which object <code>a</code> points to.'}]});

})();
