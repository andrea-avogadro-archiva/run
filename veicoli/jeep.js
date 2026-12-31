'use strict';
// The jeep: its shape and how it drives. What each value means is explained in index.html, at "the vehicles"; K holds what the game lends to it.
RALLY.vehicles.jeep=K=>{
const{GLZ,Mesh,cabin,darker,doors,flares,lampRound,lampsAt,lerp,pale,pane,plate,rimOn,roughWheel,shell,wiper}=K;
// Jeep: olive tub, black canvas top, spare wheel on the tailgate, as in the original game
const JZ=y=>1.86-.13*(y-1.12)/.7,JX=y=>.755*(1-.115*(y-1.10)/.74);// the canvas top: how far back and how wide it is at each height
function jeepMesh(L){const F=L.fine,G=F?new Mesh():null,M=new Mesh(),C=L.col,K='#1b1d1f',W=[-1.12,1.28],R=.42,g={g:.55,p:F?25:0},hole=(x,y,f)=>x>.64&&Math.hypot(f-W[0],y-R)<.485||F&&y>1.10&&x<.60&&f<.52&&f>-1.74;// open under the cabin, when that can be seen
  shell(M,[[-1.86,.78,.50,1.12],[.62,.78,.50,1.12]],(x,y,f)=>hole(x,y,f)?null:C,g);shell(M,[[.60,.76,.52,1.12,.07],[.78,.70,.52,1.13,.09],[1.5,.64,.52,1.09,.09],[1.82,.61,.52,1.04,.07]],C,g);
  M.box(-.60,.30,-1.80,.60,.56,1.80,'#0a0a0a');M.box(-.665,.42,.60,.665,1.0,1.64,'#0a0a0a');for(const f of W)M.tube([-.7,R,-f],[.7,R,-f],.05,.05,'#1c1d1e',{},8);
  // the front: upright slots, round lights, a steel bumper with a hook on each side
  M.box(-.61,.56,-1.86,.61,1.03,-1.81,C,g);for(let i=0;i<7;i++)M.box(-.294+i*.09,.64,-1.868,-.246+i*.09,.97,-1.858,'#070808');for(const s of[-1,1]){M.tube([s*.47,.84,-1.84],[s*.47,.84,-1.885],.118,.115,'#2a2c2d',{g:.6},16);M.tube([s*.47,.84,-1.88],[s*.47,.84,-1.892],.098,.09,'#e8eef0',{g:1,e:.12},16);M.tube([s*.47,.66,-1.85],[s*.47,.66,-1.875],.042,.04,'#f0a032',{g:.8},10);M.box(s*.6-.03,.60,-2.06,s*.6+.03,.68,-1.96,'#a81a10')}
  M.box(-.88,.46,-2.02,.88,.60,-1.86,K,{g:.25});M.box(-.34,1.125,-1.35,.34,1.145,-.95,darker(C,.82),g);
  // the canvas top with its windows, the windscreen in its frame
  const top=(f,y)=>{const t=(y-1.12)/.7;return f+t*lerp(.13,-.22,(f+1.86)/2.46)};const WIN=[[-.50,.46,.30,-.50],[-1.64,-.62,-.62,-1.56]],glass=(x,y,f)=>{const t=(y-1.18)/.52;return x>.5&&t>.03&&t<.97&&WIN.some(([a,b,c,d])=>f>lerp(a,d,t)+.012&&f<lerp(b,c,t)-.012)};
  shell(M,[[-1.86,.755,1.10,1.84,.09,.01],[.60,.755,1.10,1.84,.09,.01]],F?(x,y,f)=>glass(x,y,f)?null:'#25261f':'#25261f',{g:.06},{tp:.115,sk:top,caps:1,...F?{step:.02,m:30}:{}});
  for(const s of[-1,1]){const p=(f,y)=>[s*(JX(y)+.007),y,-f];for(const[a,b,c,d]of WIN){const q=[p(a,1.18),p(b,1.18),p(c,1.70),p(d,1.70)];pane(G||M,q,F?GLZ:{g:1});if(F)for(let i=0;i<4;i++)M.tube(q[i],q[(i+1)%4],.013,.013,'#141517',{g:.2},6)}M.box(s*.80,1.16,-.62,s*.93,1.32,-.55,K,{g:.3})}
  pane(M,[[-.60,1.24,JZ(1.24)+.006],[.60,1.24,JZ(1.24)+.006],[.56,1.74,JZ(1.74)+.006],[-.56,1.74,JZ(1.74)+.006]],{g:.1},'#3a3c33');pane(M,[[-.575,1.265,JZ(1.265)+.012],[.575,1.265,JZ(1.265)+.012],[.535,1.715,JZ(1.715)+.012],[-.535,1.715,JZ(1.715)+.012]]);
  {const a=[-.70,1.12,-.62],b=[.70,1.12,-.62],c=[.64,1.82,-.385],d=[-.64,1.82,-.385],z=(p,k)=>[p[0]*.95,p[1]+k,p[2]-.012];pane(G||M,[z(a,.05),z(b,.05),z(c,-.05),z(d,-.05)],F?GLZ:{g:1});for(const[p,q]of[[a,b],[b,c],[c,d],[d,a]])M.tube(p,q,.035,.035,C,g,8)}
  // the tailgate: hinges, spare wheel, lamps, bumper with the plate and the tow hitch
  for(const x of[-.5,.5])M.box(x-.004,.54,1.86,x+.004,1.10,1.866,'#0b0c0d');for(const y of[.70,.98])M.box(.46,y-.02,1.86,.58,y+.02,1.885,darker(C,.575),g);
  {const y=.95,r=.34,z=1.90,pr=[[0,r*.62],[0,r*.86],[.05,r*.99],[.17,r*.99],[.215,r*.86],[.20,r*.60]];M.grid(40,5,(u,v)=>{const k=Math.round(v*5),a=u*6.28319,l=(k===2||k===3)&&Math.round(u*40)&1?.02:0;return[Math.cos(a)*(pr[k][1]-l),y+Math.sin(a)*(pr[k][1]-l),z+pr[k][0]]},'#17181a',{g:.1});if(L.rim)rimOn(M,L.rim,r*.62,(a,b,o)=>[a,y+b,z+.168+o]);else{M.tube([0,y,z-.04],[0,y,z+.165],r*.63,r*.63,'#c9ccc9',{g:.6},24);for(let i=0;i<8;i++){const a=i*.7854,X=Math.cos(a)*r*.42,Y=y+Math.sin(a)*r*.42;M.tube([X,Y,z+.16],[X,Y,z+.169],r*.08,r*.08,'#101112',{},8)}M.tube([0,y,z+.16],[0,y,z+.19],.07,.055,'#3b3d3b',{g:.5},12)}}
  lampsAt(M,.625,.735,.80,1.05,1.868);M.box(-.88,.40,1.87,.88,.55,2.0,K,{g:.25});plate(M,.415,2.006,L.num);M.tube([.55,.33,1.7],[.55,.33,1.98],.035,.035,'#9aa0a3',{g:.8},10);
  flares(M,W,R,.60,.945,.505);doors(M,.78,.56,1.10,[-.50,.50],-.02,pale(C)&&!F?'#1b1d20':'#ffffff',L.num,F?26:0);
  if(F){const ST='#aab1b5';for(const s of[-1,1]){lampRound(M,s*.47,.84,-1.892,.094);for(const y of[.70,.98])M.tube([s*.792,y-.035,-.535],[s*.792,y+.035,-.535],.014,.014,'#2a2d2f',{g:.5},8);M.box(s*.60-.02,1.125,-1.50,s*.60+.02,1.15,-1.40,'#2a2d2f',{g:.4});M.tube([s*.60,1.09,-1.45],[s*.60,1.15,-1.45],.010,.010,ST,{g:.9},6);M.tube([s*.62,1.125,-.72],[s*.62,1.16,-.60],.02,.02,'#2a2d2f',{g:.4},8);
      for(const c of W)for(let i=0;i<7;i++){const a=(.06+i*.147)*Math.PI;M.tube([s*.938,R+Math.sin(a)*.490,-(c+Math.cos(a)*.490)],[s*.948,R+Math.sin(a)*.490,-(c+Math.cos(a)*.490)],.010,.010,ST,{g:.9},6)}M.box(s*.70-.05,.52,-2.024,s*.70+.05,.56,-2.018,'#f0962a',{g:1,e:.04});for(const x of[.2,.8])M.tube([s*x,.53,-2.018],[s*x,.53,-2.03],.016,.014,ST,{g:.9},6)
      M.box(s*.80-.05,.40,-.50,s*.80+.05,.44,.62,'#1b1d1f',{g:.2})}
    for(let i=0;i<9;i++)M.tube([-.56+i*.14,1.80,-.36],[-.56+i*.14,1.812,-.36],.010,.008,ST,{g:.9},6);M.tube([.786,.90,1.55],[.80,.90,1.55],.065,.062,'#1b1d1f',{g:.5},18);M.tube([.70,1.12,-1.2],[.74,1.95,-1.05],.007,.004,'#141517',{},5);M.box(-.30,1.146,-1.32,.30,1.152,-1.30,'#0b0c0d');for(let i=0;i<4;i++)M.box(-.26,1.146,-1.27+i*.07,.26,1.155,-1.25+i*.07,'#0f1011',{g:.2});M.box(.50,.80,1.862,.56,.84,1.90,ST,{g:.9});
    const wy=y=>(y-1.12)/.70,WS=(x,y)=>[x,y,lerp(-.632,-.397,wy(y))];wiper(M,WS,-.12,-.52,1.19,1.30);wiper(M,WS,.44,.04,1.19,1.30);cabin(M,{fl:.56,f:-.22,x:.35,dash:.36,dy:1.14,w:.66,top:1.72,hoop:-.60,tw:.60})}
  return F?{m:M.done(),g:G.done()}:M.done('keep')}
return{name:'Jeep',col:'#4b5f27',body:jeepMesh,wheel:L=>roughWheel(L,.42,.27,'#c9ccc9',0),whl:[-1.12,1.28],wx:.775,wr:.42,w:.945,l:2.06,out:[[.945,1.28],[.88,2.02],[.945,-1.12],[.88,-2.0],[.3,-2.12]],cam:[.35,.4],hood:[1.45,1.13],back:1.86,
  dents:[[1,.15,.78,.86,1.72,.30,-.10,0,-.02],[1,.5,.72,.92,1.88,.34,-.06,0,-.13],[1,.95,.68,.46,1.98,.38,0,-.08,-.11],[0,.15,.78,.80,.44,.27,-.075,0,0],[0,.4,.80,.55,-1.94,.40,-.06,-.05,.15],[0,.9,.36,1.08,-1.45,.38,0,-.07,.04]],
  tag:{w:.98,h:.25,at:(x,y)=>[x,1.50+y,JZ(1.50+y)+.02]},
  drive:{heft:.12,top:.85,acc:.8,steer:.9,offLim:2.4,offDec:.45,water:.62,mud:.75,mudGrip:.85,slide:.35},eng:{pitch:.66,cut:.72,vol:1.12,sub:.55,lope:.4,turbo:0},spare:1}};
