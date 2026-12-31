(()=>{
/* ---------- abstraction demo ---------- */
(function(){const g=id=>$(id);let del=false;
 const src=()=>['abstract class Shape {','    abstract double area();','}','class Circle extends Shape {',del?'    // area() deleted':'    double area() { return Math.PI * r * r; }','}','class Rect extends Shape {','    double area() { return w * h; }','}','class Tri extends Shape {','    double area() { return 0.5 * b * h; }','}'];
 function draw(){setCode(g('#absCode'),src());if(del)lit(g('#absCode'),[4,5]);
  const r=+g('#sR').value,w=+g('#sW').value,h=+g('#sH').value,t=+g('#sT').value,s=1.05;
  const fill='color-mix(in srgb,var(--abs) 30%,transparent)';
  g('#absSvg').innerHTML=`<circle cx="60" cy="65" r="${r*s}" style="fill:${fill};stroke:var(--abs);stroke-width:3"/><rect x="${180-w*s/2}" y="${65-h*s/2}" width="${w*s}" height="${h*s}" style="fill:${fill};stroke:var(--abs);stroke-width:3"/><polygon points="${300-t*s/2},${65+t*s/2} ${300+t*s/2},${65+t*s/2} 300,${65-t*s/2}" style="fill:${fill};stroke:var(--abs);stroke-width:3"/>`;
  const a=[Math.PI*r*r,w*h,0.5*t*t];const tot=a.reduce((x,y)=>x+y,0);
  g('#absAreas').innerHTML=`<span>Circle <b>${a[0].toFixed(0)}</b></span><span>Rect <b>${a[1].toFixed(0)}</b></span><span>Tri <b>${a[2].toFixed(0)}</b></span><span>Total <b>${tot.toFixed(0)}</b></span>`;
  if(del){const m=g('#absMsg');m.className='msg err';m.innerHTML='Circle.java: error: Circle is not abstract and does not override abstract method area() in Shape'}}
 ['#sR','#sW','#sH','#sT'].forEach(i=>g(i).addEventListener('input',draw));
 g('#absNew').onclick=()=>{const m=g('#absMsg');m.className='msg err';m.innerHTML='Main.java: error: Shape is abstract; cannot be instantiated<br>&nbsp;&nbsp;Shape s = new Shape();'};
 g('#absDel').onchange=e=>{del=e.target.checked;if(!del){const m=g('#absMsg');m.className='msg ok';m.innerHTML='Contract restored: every Shape can compute its area.'}draw()};draw()})();

})();
