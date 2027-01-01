// The architectural drawing is generated from a single dimetric projection.
// Run "node scripts/platform.mjs" from the project root to regenerate.
import { writeFileSync } from 'node:fs';

let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 610" fill="none" stroke-linejoin="round" stroke-linecap="round">
<title>Layers of a software platform</title>
<defs>
  <linearGradient id="sheet" x1="0" y1="0" x2=".9" y2="1">
    <stop stop-color="#d8e7ff"/><stop offset=".44" stop-color="#fff"/><stop offset="1" stop-color="#ecf3ff"/>
  </linearGradient>
  <linearGradient id="base" x1=".6" y1="0" x2=".3" y2="1">
    <stop stop-color="#afc5f0"/><stop offset=".62" stop-color="#e4edff"/><stop offset="1" stop-color="#fff"/>
  </linearGradient>
  <linearGradient id="glass" x1=".3" y1=".12" x2=".81" y2=".96">
    <stop stop-color="#86c5ff"/><stop offset=".35" stop-color="#518ffb"/><stop offset=".72" stop-color="#1551fc"/><stop offset="1" stop-color="#276aff"/>
  </linearGradient>
  <linearGradient id="sky" x1="0" y1=".14" x2="1" y2=".85">
    <stop stop-color="#8bc3ff"/><stop offset=".42" stop-color="#4785ff"/><stop offset="1" stop-color="#2761ff"/>
  </linearGradient>
  <linearGradient id="west" x1=".24" y1="0" x2=".61" y2="1">
    <stop stop-color="#377eff"/><stop offset=".6" stop-color="#1750fb"/><stop offset="1" stop-color="#1641ea"/>
  </linearGradient>
  <linearGradient id="east" x1="0" y1=".1" x2=".7" y2="1">
    <stop stop-color="#1746ff"/><stop offset=".6" stop-color="#002cc6"/><stop offset="1" stop-color="#0028b7"/>
  </linearGradient>
  <linearGradient id="westWhite" x1="0" y1=".48" x2="1" y2=".1">
    <stop stop-color="#eff6ff"/><stop offset="1" stop-color="#e0ebff"/>
  </linearGradient>
  <linearGradient id="eastWhite" x1=".65" y1=".3" x2=".13" y2=".65">
    <stop stop-color="#d1dffc"/><stop offset="1" stop-color="#abbfee"/>
  </linearGradient>
  <radialGradient id="paper">
    <stop offset="0" stop-color="#fff"/><stop offset=".57" stop-color="#fff"/><stop offset=".98" stop-color="#000"/>
  </radialGradient>
  <mask id="fade"><rect width="720" height="610" fill="url(#paper)"/></mask>
  <filter id="haze" x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="near" x="-.4" y="-.4" width="1.8" height="1.8"><feGaussianBlur stdDeviation="4"/></filter>
  <style>
    @keyframes travel { to {stroke-dashoffset:-190} }
    @keyframes blink { 40% {opacity:1} 57% {opacity:.27} 80% {opacity:1} }
    @media (prefers-reduced-motion:no-preference) {
      .signal{stroke-dasharray:5 185;animation:travel 5.5s linear infinite}
      .later{animation-delay:-2.75s;animation-duration:7s}
      .node{animation:blink 6s ease-in-out infinite}
    }
  </style>
</defs>`;
const blue='#1a51f4', navy='#193e90', border='#4c70bb', light='#9cb5e7';
const n = a=>Math.round(a*100)/100;
const proj = ([x,y,z]) => [n(358+(x-y)*1.08),n(416+(x+y)*.505-z)];
const points = v=>v.map(q=>proj(q).join(',')).join(' ');
const line = (v,col=blue,w=1,extra='')=>{svg+=`<polyline points="${points(v)}" stroke="${col}" stroke-width="${w}" ${extra}/>`};
const shape = (v,fill,stroke='none',w=.8,extra='')=>{svg+=`<polygon points="${points(v)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" ${extra}/>`};
const group = (attrs='',fn)=>{svg+=`<g ${attrs}>`;fn();svg+='</g>'};
const dot = (v,r,col=blue,edge='none',w=1,extra='')=>{
 const [x,y]=proj(v);
 svg+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${edge}" stroke-width="${w}" ${extra}/>`;
};
const cross = (v,s=4,col=blue)=>{let [x,y]=proj(v);svg+=`<path d="M${n(x-s)} ${y}h${2*s}M${x} ${n(y-s)}v${2*s}" stroke="${col}" stroke-width="1.05"/>`};
const flat=(x,y,z,a,b=a)=>[[x,y,z],[x+a,y,z],[x+a,y+b,z],[x,y+b,z]];
const face=(r,z)=>flat(-r,-r,z,2*r);
const grid = (x,y,z,a,b,steps,ink,w=.6,op=.5)=>{
 let all='';
 for(let i=1;i<steps;i++){
  const xx=x+a*i/steps, yy=y+b*i/steps;
  all+='M'+points([[xx,y,z],[xx,y+b,z]])+'M'+points([[x,yy,z],[x+a,yy,z]]);
 }
 svg+=`<path d="${all}" stroke="${ink}" stroke-width="${w}" opacity="${op}"/>`;
};
function trace(v,ink=blue,w=1.3,ends=true,spark=false){
 line(v,ink,w);
 if(spark) line(v,ink==='#fff'?'#c2faff':'#003fdb',w+1.35,'class="signal '+(v[0][0]>0?'later':'')+'"');
 if(ends) [v.at(-1),v[0]].forEach(k=>dot(k,w*1.6,ink));
}
function pin(k,r=3.5,ink=blue){
 dot(k,r+2.2,'#fff');dot(k,r,ink);
}
function sides(x,y,z,a,b,height,bright=false,edge=border,weight=1) {
 const h=z+height, X=x+a,Y=y+b;
 shape([[x,Y,z],[X,Y,z],[X,Y,h],[x,Y,h]], bright?'url(#west)':'url(#westWhite)',edge,weight);
 shape([[X,y,z],[X,Y,z],[X,Y,h],[X,y,h]], bright?'url(#east)':'url(#eastWhite)',edge,weight);
}
function wireframe(x,y,z,a,b,h,color=blue,w=.9,dash=false){
 const attr=dash?'stroke-dasharray="3 4"':'';
 shape(flat(x,y,z+h,a,b),'none',color,w,attr);
 line([[x,y+b,z+h],[x,y+b,z],[x+a,y+b,z],[x+a,y,z],[x+a,y,z+h]],color,w,attr);
 line([[x+a,y+b,z+h],[x+a,y+b,z]],color,w,attr);
 line([[x,y+b,z],[x,y,z],[x+a,y,z]],color,w*.7,'stroke-dasharray="3 3" opacity=".48"');
 line([[x,y,z+h],[x,y,z]],color,w*.7,'stroke-dasharray="3 3" opacity=".48"');
}
function slab(z,h,bright,cap,r=102,edge=bright?'#0c4aeb':border) {
 sides(-r,-r,z-h,2*r,2*r,h,bright,edge,1);
 shape(face(r,z),cap,edge,1);
}
function rail(z,r,ink='#fff',w=.8,extra='') {
 line([[-r,r,z],[r,r,z],[r,-r,z]],ink,w,extra);
}
function hatchX(x,y,z,w,h,gap,ink,weight,alpha=1){
 let d='';for (let i=.3;i<w;i+=gap) d+='M'+points([[x+i,y,z],[x+i,y,z+h]]);
 svg+=`<path d="${d}" stroke="${ink}" stroke-width="${weight}" opacity="${alpha}"/>`;
}
function hatchY(x,y,z,w,h,gap,ink,weight,alpha=1){
 let d='';for (let i=.3;i<w;i+=gap) d+='M'+points([[x,y+i,z],[x,y+i,z+h]]);
 svg+=`<path d="${d}" stroke="${ink}" stroke-width="${weight}" opacity="${alpha}"/>`;
}
// Construction lines and the floor grid.
group('mask="url(#fade)"',()=>{
 grid(-446,-446,0,892,892,36,'#b7c9e8',.65,.56);
 grid(-440,-440,224,880,880,22,'#cadbf9',.55,.64);
 grid(-450,-450,108,900,900,12,'#9cb5ea',.65,.52);
 for(const i of [-250,-182,-120,-102,-54,0,54,102,120,182,250]){
  line([[i,-i,-260],[i,-i,550]],'#b7cff0',.65);
 }
});
shape(face(103,-26),'#3859ab','none',0,'opacity=".19" filter="url(#haze)"');
for(const [x,y,z] of [[-167,36,61],[-129,-47,264],[91,-147,158],[148,48,-44],[-36,155,-26],[161,-116,24],[-138,133,224],[-98,-81,234],[-26,-149,252],[67,-130,290],[-89,161,178],[173,-61,130]]){
 cross([x,y,z],3.7,'#769ae1');
}
for(const [x,y,t,b] of [[-102,-102,265,0],[-102,102,265,-58],[102,-102,276,-57],[-74,28,312,0],[26,-68,320,0],[121,-11,278,-51],[-20,118,287,-59],[-154,69,252,-17],[108,-155,207,17],[-141,-39,246,0],[32,-173,257,-22]]){
 line([[x,y,t],[x,y,b]],'#7b9ee4',.86,'stroke-dasharray="3 4"');
}
group('opacity=".95"',()=>{
 // Lines leading out from the hidden edges of three independent planes.
 const pipes=[
 [[-84,28,224],[-170,28,224],[-170,73,224],[-199,73,224]],
 [[-75,44,224],[-156,44,224],[-156,92,224],[-194,92,224]],
 [[-102,68,224],[-133,68,224],[-133,118,224],[-175,118,224]],
 [[37,-99,224],[37,-151,224],[79,-151,224],[79,-198,224]],
 [[63,-91,224],[63,-126,224],[110,-126,224],[110,-182,224]],
 [[88,-80,224],[88,-112,224],[154,-112,224],[154,-157,224]],
 [[-90,92,108],[-135,92,108],[-135,122,108],[-175,122,108]],
 [[-102,51,108],[-163,51,108],[-163,98,108],[-212,98,108]],
 [[70,-100,108],[70,-143,108],[141,-143,108],[141,-173,108]],
 [[95,-82,108],[147,-82,108],[147,-115,108],[190,-115,108]],
 [[-47,57,0],[-47,174,0],[-88,174,0],[-88,214,0]],
 [[-22,75,0],[-22,153,0],[-57,153,0],[-57,223,0]],
 [[104,-52,0],[186,-52,0],[186,-102,0]],
 [[88,-25,0],[150,-25,0],[150,-64,0],[218,-64,0]]
 ];
 pipes.forEach((v,i)=>{
  const strong=i%3===1;
  trace(v,strong?'#2862ff':'#8babed',strong?1.35:.85,false,strong);
  if(i%3===2) dot(v.at(-1),3,'#fff',blue,1.1);else pin(v.at(-1),strong?3.8:2.1,strong?blue:'#83a8ef');
 });
});
wireframe(-155,75,157,19,19,20,'#76a1fb',.95);
wireframe(79,-177,220,20,20,20,'#4779f1',.9);
wireframe(161,-92,88,14,14,14,'#729af2',.95);
pin([-74,28,312],3.1);
pin([26,-68,320],3.1);
pin([121,-11,278],2.7);
pin([-154,69,45],3.2);
pin([-20,118,287],2.6);
pin([32,-173,257],2.6);
// Base and backplane.
slab(-13,8,false,'url(#base)',102,'#6789ca');
rail(-19,101.8,'#87a7dc',.7);
slab(-6,6,false,'url(#base)',99,'#5876b6');
slab(2,8,false,'url(#base)');
grid(-102,-102,2,204,204,24,'#789bd7',.55,.6);
hatchX(-78,102,-5,105,6,2,'#507bca',.85,.9);
hatchY(102,-93,-5,73,6,2,'#507bca',.85,.9);
for(const i of [34,45,56,67,78])line([[i,102,-2],[i+5,102,-2]],blue,2.8);
for(const i of [34,45,56,67,78])line([[102,i,-2],[102,i+5,-2]],'#1b48c6',2.8);
rail(1,101.7);
shape(face(96,2),'none','#688cdb',.9);
shape(face(62,2),'#9ab9ee','#557bcb',1,'opacity=".5"');
shape(face(88,2),'#4078ef','none',0,'opacity=".16" filter="url(#haze)"');
for(const i of [18,24,30,36,42,48,54,60,66,72]){
 line([[i,53,2],[i,84,2],[i+9,84,2],[i+9,96,2]],'#6891e2',.7);
 line([[56,i,2],[76,i,2],[76,i+11,2],[95,i+11,2]],'#6186d5',.75);
}
for (const k of [[-84,83,2],[83,-84,2],[83,83,2]]) dot(k,3.6,blue,'white',1.5);
for(const [x,y] of [[26,79],[61,91],[91,60],[85,-12],[-53,86],[-41,87],[-21,76],[82,-49]]) {
 line([[x,y,2],[x,y,96]],'#275def',.95,'stroke-dasharray="3 3"');
 dot([x,y,2],2.3,'#3261dc','#fff',1.2);
}
// Floating blue integration plane.
shape(face(99,94),'#3777ed','none',0,'opacity=".17" filter="url(#haze)"');
slab(99,6,true,'url(#sky)',101);
rail(97.5,101,'#99dcff',.9);
slab(110,10,true,'url(#glass)');
grid(-102,-102,110,204,204,24,'#e0f8ff',.54,.42);
shape(face(95,110),'none','#b7ddff',.85);
shape(face(35,110),'url(#east)','#9ef7ff',.8,'opacity=".74"');
grid(-35,-35,110,70,70,9,'#6cbbff',.5,.8);
for (let j=0;j<4;j++) {
 const spin=(x,y)=>[[x,y,110],[-y,x,110],[-x,-y,110],[y,-x,110]][j];
 for(let i=0;i<8;i++){
  const y=-25+i*7, x=44+(i%3)*8;
  const path=[spin(35,y),spin(x,y),spin(x,y+(i-3)*10),spin(89-i%2*7,y+(i-3)*10)];
  line(path,'#cdf0ff',i%4===1?1.5:.9,'opacity=".93"');
  if(i%4===1)line(path,'#fff',2,'class="signal"');
  dot(path.at(-1),i%4===1?2.4:1.6,'#e7faff');
 }
}
for(let i=0;i<4;i++){
 const a=-82+i*46;
 hatchX(a,102,101,29,8,2.5,'#9cd1ff',.75,.93);
 hatchY(102,a,100,29,9,2.5,'#66bbff',.7,.94);
}
rail(109.6,102,'#b2ebff',1.05);
rail(99.3,102,'#90bcff',.8);
for(const [x,y] of [[-82,85],[-35,71],[2,77],[70,77],[78,-79],[81,-49],[77,-6],[66,19],[78,63]]) {
 line([[x,y,110],[x,y,215]],'#205bf6',1.05,'stroke-dasharray="3 3"');
 dot([x,y,110],2.9,'white','#2d75f2',.75);
}

// Top layer. Orthogonal traces connect the software modules.
slab(211,4,false,'url(#base)',98,'#587cb7');
slab(221,10,false,'url(#sheet)',102,'#3c67bc');
grid(-102,-102,221,204,204,24,'#9ebbee',.6,.73);
shape(face(96,221),'none','#89abea',.85);
for (const a of [-92,-42,8,58]) {
 hatchX(a,102,212,34,8,2.9,'#5379c8',.75,.8);
 hatchY(102,a,212,34,8,2.9,'#375fc3',.75,.8);
}
rail(220.5,102,'white',.85);
const network=[
 [[-80,-81],[-80,-39],[-48,-39],[-48,11],[-85,11],[-85,71],[-61,71]],
 [[-71,-60],[-71,-48],[-38,-48],[-38,26],[-16,26],[-16,77],[31,77]],
 [[-29,-76],[-29,-34],[58,-34],[58,-62]],
 [[-12,-29],[0,-29],[0,17],[58,17],[58,66]],
 [[-63,48],[-41,48],[-41,86],[47,86],[47,45],[82,45],[82,-44]],
 [[-38,6],[13,6],[13,-19],[74,-19],[74,-73]],
 [[-48,19],[-28,19],[-28,38],[10,38],[10,66]],
 [[-70,6],[-70,-13],[10,-13],[10,-47]],
 [[-60,-87],[27,-87],[27,-55],[90,-55],[90,62],[71,62]],
 [[-28,-69],[15,-69],[15,-44],[28,-44],[28,42],[65,42]],
 [[-8,26],[49,26],[49,4],[65,4],[65,-24]],
 [[-87,53],[-87,85],[-57,85],[-57,38],[-35,38]]
];
network.forEach((v,i)=>trace(v.map(([x,y])=>[x,y,221]),i%3===0?'#6394f5':blue,i%3===0?.95:1.5,true,i%3===1));
for(const [x,y] of [[-90,-90],[90,-90],[90,90],[-90,90],[-16,77],[58,17],[-48,11],[-28,38],[13,6],[47,45],[82,45],[-41,86],[-70,-13],[28,-44]]){
 dot([x,y,221],3.7,'white',blue,1.15);
 dot([x,y,221],1.25,blue);
}
function cube(x,y,z,a,b,h,type,style='') {
 const X=x+a,Y=y+b,H=z+h;
 const isBlue=type==='blue';
 const ink=isBlue?'#113dc2':'#4567a8';
 const dark=isBlue?'#91caff':'#809ed7';
 const small=a<20;
 shape(flat(x-1,y-1,z,a+10,b+6),'#1953d1','none',0,'filter="url(#near)" opacity=".22"');
 sides(x,y,z,a,b,h,isBlue,ink,.95);
 if(style==='stripe') {
  hatchX(x+1.6,Y,z+1,a-2,h-2,2.75,dark,.65,.9);
  hatchY(X,y+1.6,z+1,b-2,h-2,2.75,ink,.6,.7);
 }
 if(style==='grid') {
  let faceSteps=6;
  hatchX(x+a/faceSteps,Y,z,a-1-a/faceSteps,h,a/faceSteps,dark,.6,.85);
  hatchY(X,y+b/faceSteps,z,b-1-b/faceSteps,h,b/faceSteps,dark,.6,.7);
  for(let i=1;i<6;i++) {
   line([[x,Y,z+h*i/6],[X,Y,z+h*i/6],[X,y,z+h*i/6]],dark,.6,'opacity=".76"');
  }
  line([[X,Y,z],[X,Y,H]],'#8dceff',1.05);
 }
 if(style==='rack'){
  for(let i=1;i<4;i++){
   line([[x,Y,z+h*i/4],[X,Y,z+h*i/4],[X,y,z+h*i/4]],ink,.72);
   line([[x,Y,z+h*i/4+1.2],[X,Y,z+h*i/4+1.2],[X,y,z+h*i/4+1.2]],'#fff',1);
  }
  for(let i=0;i<4;i++) {
   hatchY(X,y+5,z+h*i/4+2,b-10,h/4-4,2,ink,.9,.78);
   for(let j=0;j<3;j++)dot([x+5+j*4.5,Y,z+h*i/4+h/8],1.05,blue);
  }
 }
 shape(flat(x,y,H,a,b),isBlue?'url(#sky)':'url(#sheet)',ink,.95);
 if(!small) {
  line([[x,Y,H],[X,Y,H],[X,y,H]],isBlue?'#a6d4ff':'#fff',.85);
  if(style==='grid'||style==='stripe') grid(x,y,H,a,b,style==='grid'?6:5,isBlue?'#95c8ff':'#98ade1',.65,.82);
 }
}
cube(-55,-52,221,59,59,63,'blue','grid');
cube(-73,32,221,42,40,41,'white','stripe');
cube(30,-71,221,44,40,31,'white','rack');
cube(-12,50,221,21,20,16,'blue');
cube(40,-7,221,24,23,28,'blue','stripe');
cube(20,33,221,28,28,31,'white','stripe');
cube(67,58,221,11,11,12,'blue');
wireframe(-84,-26,221,19,19,22,'#507edb',.98);
wireframe(-8,-85,221,15,15,15,'#4274d7',.96);
wireframe(68,15,221,16,16,16,'#4274d7',.96);
// Projected edges, survey marks and peripheral paths.
for(const [x,y,t,b] of [[102,102,201,-58],[102,-102,221,-41],[-102,102,221,-41],[136,34,194,7],[-68,149,171,-19],[149,-68,182,-19]]){
 line([[x,y,t],[x,y,b]],'#6386dc',.88,'stroke-dasharray="3 4"');
}
for(const [x,y,z] of [[102,102,221],[102,-102,221],[-102,102,221],[102,102,110],[102,-102,110],[-102,102,110],[102,102,2],[-102,102,2],[102,-102,2]]){
 dot([x,y,z],3.1,'#fff',blue,1.4);
}
for(const d of [
 [[110,82,110],[131,82,110],[131,123,110],[187,123,110]],
 [[102,48,110],[151,48,110],[151,88,110],[207,88,110]],
 [[44,102,110],[44,153,110],[74,153,110],[74,197,110]],
 [[9,102,110],[9,144,110],[-23,144,110],[-23,188,110]],
 [[102,5,110],[167,5,110],[167,-20,110],[217,-20,110]],
 [[-38,102,110],[-38,142,110],[-80,142,110],[-80,176,110]]
]) {
 const bright=d[1][0]===151||d[1][0]===9;
 trace(d,bright?blue:'#598bfb',bright?1.55:.88,false,bright);
 dot(d[0],2.25,blue);
 if(bright)dot(d.at(-1),4.1,blue,'#fff',1.05,'class="node"');
 else dot(d.at(-1),2.9,'#fff',blue,1);
}
wireframe(-18,202,62,15,15,15,'#5b83d4',1);
wireframe(169,-4,22,22,22,21,'#7095ee',.95);
for(const k of [[102,102,-44],[136,34,194],[-68,149,171],[149,-68,182],[-102,102,-35],[102,-102,-35]])dot(k,2.45,blue);
svg+='</svg>';
writeFileSync(new URL('../assets/platform.svg', import.meta.url),svg);

