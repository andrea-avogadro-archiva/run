'use strict';
// The pickup: its shape and how it drives. What each value means is explained in index.html, at "the vehicles"; K holds what the game lends to it.
RALLY.vehicles.pickup=K=>{
const{CAT,GLZ,Mesh,cabin,curveAt,darker,doors,flares,lampRound,lampsAt,lerp,pale,pane,plate,roughWheel,shell,wiper}=K;
// Pickup: grey, an open bed behind the cab, a black roll bar with two lamps
const PCAB=[[-.68,1.08],[-.63,1.45],[-.56,1.72],[-.42,1.82],[0,1.85],[.32,1.82],[.52,1.72],[1.18,1.08]],PX=y=>.80-(y-1.12)*.27;
function pickupMesh(L){const F=L.fine,Q=F?4:1,G=F?new Mesh():null,M=new Mesh(),C=L.col,K='#17191b',W=[-1.45,1.50],R=.40,g={g:.8,p:F?25:0},bed=[-2.31,-.74],ZR=y=>-curveAt(PCAB,y,0,.36),ZF=y=>-curveAt(PCAB,y,1,.7);
  shell(M,[[-2.41,.86,.46,1.12],[-2.36,.885,.44,1.13],[1.0,.89,.44,1.13,.06],[1.9,.875,.45,1.07,.09],[2.28,.83,.47,1.01,.09],[2.38,.77,.50,.97,.08]],(x,y,f)=>x>.6&&W.some(c=>Math.hypot(f-c,y-R)<.47)||f<bed[1]&&f>bed[0]&&y>1.12&&x<.86||F&&y>1.11&&x<.6&&f>-.60&&f<1.04?null:C,g);
  // the bed: floor, sides, and the edge all round
  {const[a,b]=bed.map(f=>-f),x=.76,y=.74,t=1.13;M.quad([-x,y,a],[x,y,a],[x,y,b],[-x,y,b],'#26292b',{g:.1});for(const s of[-1,1]){M.quad([s*x,y,a],[s*x,y,b],[s*x,t,b],[s*x,t,a],K);M.box(Math.min(s*x,s*.875),t-.012,b,Math.max(s*x,s*.875),t+.014,a,'#141516',{g:.3})}M.quad([-x,y,a],[x,y,a],[x,t,a],[-x,t,a],K);M.quad([-x,y,b],[x,y,b],[x,t,b],[-x,t,b],K);M.box(-.86,t-.012,a,.86,t+.014,2.40,'#141516',{g:.3});for(let i=0;i<7;i++)M.box(-.66+i*.22-.015,y,b,-.66+i*.22+.015,y+.012,a,'#33373a')}
  M.box(-.70,.28,-2.2,.70,.56,2.2,'#0a0a0a');for(const f of W){M.box(-.66,.4,-f-.5,.66,f<0?.73:.95,-f+.5,'#0a0a0a');M.tube([-.7,R,-f],[.7,R,-f],.05,.05,'#1c1d1e',{},8)}
  // the cab
  const cab=(u,v)=>{const[f,H]=CAT(PCAB,v),r=Math.min(.09,Math.max(.002,(H-1.06)*.4)),k=u*3;let x,y;if(k<1){y=lerp(1.06,H-r,k);x=PX(y)}else if(k<2){const a=(k-1)*Math.PI/2;y=H-r+Math.sin(a)*r;x=PX(H-r)-(1-Math.cos(a))*r}else{x=(PX(H-r)-r)*(3-k);y=H+.015*(k-2)}return[x,y,-f]};
  for(const s of[1,-1]){M.grid(18*Q,44*Q,(u,v)=>{const p=cab(u,v);return[p[0]*s,p[1],p[2]]},F?(u,v)=>{const p=cab(u,v),f=-p[2],t=(p[1]-1.18)/.51;return t>.04&&t<.96&&(u<.34?f>lerp(-.44,-.38,t)+.014&&f<lerp(.98,.46,t)-.014:f>.45&&p[0]<lerp(.70,.57,t)-.014)?null:C}:C,g,-s);const p=(f,y)=>[s*(PX(y)+.006),y,-f];pane(G||M,[p(-.44,1.18),p(.98,1.18),p(.46,1.69),p(-.38,1.69)],F?GLZ:{g:1});pane(M,[p(-.02,1.175),p(.05,1.175),p(.05,1.695),p(-.02,1.695)].map(q=>[q[0]+s*.003,q[1],q[2]]),g,C);M.box(s*.845-.085,1.17,-.98,s*.845+.085,1.33,-.90,K,{g:.3})}
  const win=(Z,o,y0,y1,w0,w1,c,m,T=M)=>T.grid(6,6,(u,v)=>{const y=lerp(y0,y1,v);return[(u*2-1)*lerp(w0,w1,v),y,Z(y)+o-(o<0?.02*(1-Math.abs(u*2-1)):0)]},c,m,o>0?1:-1);// the windscreen bulges in the middle, like the cab behind it
  win(ZR,.008,1.17,1.69,.62,.55,'#141517',{g:.2});win(ZR,.016,1.195,1.665,.595,.53,'#0c1216',{g:1});win(ZF,-.012,1.17,1.70,.70,.57,'#0c1216',F?GLZ:{g:1},G||M);M.box(-.13,1.775,.485,.13,1.80,.52,'#c3170c',{g:.9,p:1,e:.05});
  // the roll bar, a little behind the cab and outside the window
  for(const s of[-1,1]){M.tube([s*.72,.74,.98],[s*.70,1.94,.94],.036,.036,K,{g:.5},10);M.tube([s*.70,1.72,.95],[s*.72,1.13,1.62],.03,.03,K,{g:.5},10);M.box(s*.36-.12,1.965,.86,s*.36+.12,2.09,.98,K,{g:.3});M.box(s*.36-.105,1.98,.85,s*.36+.105,2.075,.862,'#f4ecc4',{g:1,e:.1})}M.tube([-.715,1.94,.94],[.715,1.94,.94],.036,.036,K,{g:.5},10);
  // the tailgate with its pressed panel and handle, lamps, plate, chromed step
  const N=Array(4).fill([0,.1,.99]),pan=(x,y0,y1,c,o,z)=>M.quad([-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z],c,o,N);pan(.70,.545,1.10,darker(C,.635),{g:.4,p:g.p},2.414);pan(.692,.553,1.092,C,g,2.418);pan(.60,.75,1.04,darker(C,.855),g,2.422);pan(.11,.955,1.015,K,{g:.4},2.426);
  lampsAt(M,.735,.845,.72,1.06,2.416);plate(M,.60,2.43,L.num);M.box(-.88,.40,2.40,.88,.545,2.54,'#8d9498',{g:1});M.box(-.32,.546,2.41,.32,.552,2.53,K);M.tube([.62,.34,2.1],[.62,.34,2.5],.036,.036,'#9aa0a3',{g:.8},10);
  // the front
  M.box(-.55,.62,-2.415,.55,.90,-2.36,K,{g:.3});for(let i=0;i<4;i++)M.box(-.53,.655+i*.066,-2.425,.53,.672+i*.066,-2.41,'#aab1b5',{g:.9});for(const s of[-1,1]){M.box(s*.68-.115,.70,-2.40,s*.68+.115,.89,-2.28,'#2a2c2d',{g:.6});M.box(s*.68-.10,.715,-2.41,s*.68+.10,.875,-2.395,'#e8eef0',{g:1,e:.12})}M.box(-.87,.40,-2.50,.87,.58,-2.30,'#2b2d2f',{g:.3});
  flares(M,W,R,.80,.925,.485);doors(M,.89,.50,1.08,[-.46,.92],.23,pale(C)&&!F?'#1b1d20':'#f4f2ec',L.num,F?26:0);
  if(F){const ST='#aab1b5';for(const s of[-1,1]){const x=s*.68;M.box(x-.10,.715,-2.412,x+.10,.875,-2.41,'#aeb8bd',{g:1});for(let i=0;i<9;i++)M.box(x-.092+i*.022,.72,-2.416,x-.088+i*.022,.87,-2.411,'#dfe5e8',{g:1});M.tube([x,.795,-2.41],[x,.795,-2.42],.042,.036,'#fffbe8',{g:1,e:.35},14);M.box(s*.80-.018,.72,-2.40,s*.80+.018,.87,-2.385,'#f0962a',{g:1,e:.04});
      for(const c of W)for(let i=0;i<7;i++){const a=(.06+i*.147)*Math.PI;M.tube([s*.918,R+Math.sin(a)*.468,-(c+Math.cos(a)*.468)],[s*.928,R+Math.sin(a)*.468,-(c+Math.cos(a)*.468)],.010,.010,ST,{g:.9},6)}for(const z of[1.0,1.6,2.2]){M.tube([s*.868,1.144,z-.05],[s*.868,1.175,z-.05],.008,.008,ST,{g:.9},6);M.tube([s*.868,1.144,z+.05],[s*.868,1.175,z+.05],.008,.008,ST,{g:.9},6);M.tube([s*.868,1.175,z-.05],[s*.868,1.175,z+.05],.008,.008,ST,{g:.9},6)}
      lampRound(M,s*.55,.49,-2.50,.055);M.tube([s*.36,2.028,.849],[s*.36,2.028,.845],.045,.045,'#fff8dc',{g:1,e:.2},14);M.tube([s*.26,.46,-2.50],[s*.26,.46,-2.57],.014,.014,'#c8261c',{g:.6},8);M.tube([s*.18,.46,-2.57],[s*.26,.46,-2.57],.014,.014,'#c8261c',{g:.6},8);M.tube([s*.18,.46,-2.57],[s*.18,.46,-2.50],.014,.014,'#c8261c',{g:.6},8);M.box(s*.885-.03,.37,-.98,s*.885+.03,.41,.70,'#1b1d1f',{g:.3})}
    M.tube([.884,.92,1.02],[.899,.92,1.02],.068,.064,'#1b1d1f',{g:.5},18);M.tube([-.74,1.12,-1.15],[-.76,1.98,-.98],.007,.004,'#141517',{},5);
    const WS=(x,y)=>[x,y,ZF(y)-.016-.02*(1-Math.abs(x)/.65)];wiper(M,WS,-.12,-.54,1.20,1.32);wiper(M,WS,.46,.04,1.20,1.32);cabin(M,{fl:.56,f:-.05,x:.36,dash:.62,dy:1.15,w:.68,top:1.74,hoop:null,tw:.5})}
  return F?{m:M.done(),g:G.done()}:M.done('keep')}
return{name:'Pickup',col:'#646d74',body:pickupMesh,wheel:L=>roughWheel(L,.40,.26,'#b9bfc4',6),whl:[-1.45,1.50],wx:.785,wr:.40,w:.93,l:2.52,out:[[.93,1.5],[.87,2.5],[.93,-1.45],[.89,-2.54]],cam:[.75,.4],hood:[1.9,1.08],back:2.41,
  dents:[[1,.15,.88,.90,1.98,.36,-.11,0,-.02],[1,.5,.76,.86,2.42,.40,-.05,0,-.15],[1,.95,.70,.46,2.52,.40,0,-.08,-.12],[0,.15,.89,.78,.50,.40,-.09,0,0],[0,.4,.80,.70,-2.34,.44,-.08,-.03,.16],[0,.9,.36,1.02,-2.0,.42,0,-.08,.05]],
  tag:{w:1.0,h:.25,at:(x,y)=>[x,1.44+y,.024-curveAt(PCAB,1.44+y,0,.36)]},
  drive:{heft:.08,top:.93,acc:.9,steer:.95,offLim:1.7,offDec:.72,water:.5,mud:.62,mudGrip:.7,slide:.67},eng:{pitch:.82,cut:.85,vol:1.06,sub:.28,lope:.2,turbo:.35}}};
