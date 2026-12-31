'use strict';
// The SUV: its shape and how it drives. What each value means is explained in index.html, at "the vehicles"; K holds what the game lends to it.
RALLY.vehicles.suv=K=>{
const{CAT,GLZ,Mesh,cabin,clamp,curveAt,darker,flares,lampRound,lampsAt,lerp,letters,numW,pale,pane,plate,roughWheel,wiper}=K;
// SUV: a compact one, five doors, tall and square, inspired by the Dacia Duster but with no maker's mark: black mouldings round the wheels and along the bottom, high bonnet with two ribs, bars on the roof
const SCAB=[[-2.04,1.10],[-1.97,1.36],[-1.85,1.61],[-1.62,1.685],[-.9,1.72],[-.2,1.72],[.24,1.68],[.46,1.60],[1.08,1.09]],SX=y=>.835-(y-1.09)*.27;// the outline of its cabin, and how wide it is at each height
function suvMesh(L){const F=L.fine,Q=F?3:1,G=F?new Mesh():null,M=new Mesh(),C=L.col,K='#1a1c1e',SV='#a4abaf',W=[-1.30,1.34],R=.39,g={g:.8,p:F?25:0},k={g:.15},ZR=y=>-curveAt(SCAB,y,0,.375),ZF=y=>-curveAt(SCAB,y,1,.75),N=Array(4).fill([0,.1,.99]),NF=Array(4).fill([0,.1,-.99]);
  // the body, seen across: f forward, half width, bottom, top
  const ST=[[-2.10,.81,.42,1.08],[-2.04,.86,.38,1.12],[-1.8,.88,.36,1.14],[-1.3,.885,.35,1.14],[-.5,.875,.34,1.125],[.5,.875,.34,1.115],[1.0,.88,.34,1.115],[1.5,.88,.35,1.10],[1.85,.87,.37,1.075],[2.03,.835,.40,1.03],[2.10,.79,.44,.965]];
  const sec=(t,u)=>{let[f,w,b,y]=CAT(ST,t);for(const c of W)w+=.028*Math.exp(-(((f-c)/.42)**2));const h=y-b,p=CAT([[.88*w,b],[.975*w,b+.06],[.985*w,b+h*.32],[w,b+h*.64],[w*.985,y-.10],[w*.95,y-.028],[w*.74,y+.006],[w*.4,y+.022],[0,y+.028]],u);if(u>.7&&f>.9)p[1]+=.022*Math.exp(-(((p[0]-.50)/.075)**2))*clamp((f-.9)/.25)*clamp((2.08-f)/.2);return[p[0],p[1],-f]};
  for(const s of[1,-1])M.grid(24*(F?2:1),56*(F?2:1),(u,v)=>{const p=sec(v,u);return[p[0]*s,p[1],p[2]]},(u,v)=>{const p=sec(v,u),f=-p[2];if(u<.66&&W.some(c=>Math.hypot(f-c,p[1]-R)<.468))return null;if(F&&u>.68&&f>-1.84&&f<.90&&p[0]<.68)return null;/* open under the cabin */return p[1]<.505&&u<.5?[K,k]:[C,g]},g,-s);
  // how far out the side is at f, y
  const sol=(h,a,b)=>{const up=h(b)>h(a);for(let i=0;i<20;i++){const m=(a+b)/2;h(m)<0===up?a=m:b=m}return(a+b)/2},at=(f,y)=>{const t=sol(t=>CAT(ST,t)[0]-f,0,1);return sec(t,sol(u=>sec(t,u)[1]-y,.05,.66))[0]},on=(f,x)=>{const t=sol(t=>CAT(ST,t)[0]-f,0,1);return sec(t,sol(u=>x-sec(t,u)[0],.72,1))[1]};
  // the two ends are flat and close the body
  for(const[t,z,n]of[[0,2.10,1],[1,-2.10,-1]]){const E=Array.from({length:17},(_,i)=>sec(t,i/16));for(const s of[1,-1])for(let i=0;i<16;i++)M.quad([0,E[i][1],z],[E[i][0]*s,E[i][1],z],[E[i+1][0]*s,E[i+1][1],z],[0,E[i+1][1],z],E[i][1]<.505?K:C,E[i][1]<.505?k:g,Array(4).fill([0,.08,n]))}
  M.box(-.72,.25,-1.98,.72,.50,1.98,'#0a0a0a');for(const f of W){M.box(-.64,.36,-f-.46,.64,.96,-f+.46,'#0a0a0a');M.tube([-.7,R,-f],[.7,R,-f],.05,.05,'#1c1d1e',{},8)}
  // the cabin: three windows on each side, the last one rising towards the back
  const cab=(u,v)=>{const[f,H]=CAT(SCAB,v),r=Math.min(.085,Math.max(.002,(H-1.04)*.4)),q=u*3;let x,y;if(q<1){y=lerp(1.04,H-r,q);x=SX(y)}else if(q<2){const a=(q-1)*Math.PI/2;y=H-r+Math.sin(a)*r;x=SX(H-r)-(1-Math.cos(a))*r}else{x=(SX(H-r)-r)*(3-q);y=H+.018*(q-2)*(4-q)}return[x,y,-f]};
  const WIN=[[-.02,.86,.47,-.02,1.185,1.57],[-1.00,-.10,-.10,-.98,1.20,1.57],[-1.52,-1.09,-1.07,-1.68,1.34,1.57]],seen=(f,y,e)=>WIN.some(([a,b,c,d,y0,y1])=>{const t=(y-y0)/(y1-y0);return t>e*2&&t<1-e*2&&f>lerp(a,d,t)+e&&f<lerp(b,c,t)-e}),DARKER='#0c1216';
  for(const s of[1,-1]){M.grid(18*Q,48*Q,(u,v)=>{const p=cab(u,v);return[p[0]*s,p[1],p[2]]},F?(u,v)=>{const p=cab(u,v),f=-p[2],y=p[1],t=(y-1.19)/.38;return u<.34&&seen(f,y,.014)||t>.05&&t<.95&&(f>.40&&p[0]<lerp(.72,.61,t)-.02||f<-1.80&&p[0]<lerp(.61,.53,t)-.02)?null:C}:C,g,-s);
    const p=(f,y)=>[s*(SX(y)+.006),y,-f];for(const[a,b,c,d,y0,y1]of WIN){const q=[p(a,y0),p(b,y0),p(c,y1),p(d,y1)];pane(G||M,q,F?GLZ:{g:1});if(F)for(let i=0;i<4;i++)M.tube(q[i],q[(i+1)%4],.012,.012,K,{g:.3},6)}
    pane(M,[p(-.10,1.175),p(-.02,1.175),p(-.02,1.58),p(-.10,1.58)].map(q=>[q[0]+s*.003,q[1],q[2]]),{g:.4},K);
    // mirrors, the bars on the roof
    M.box(s*.905-.085,1.165,-.86,s*.905+.085,1.295,-.76,K,{g:.3});M.box(s*.905-.07,1.18,-.76,s*.905+.07,1.28,-.754,'#4a5a64',{g:1});M.box(s*.82-.04,1.13,-.83,s*.82+.04,1.19,-.78,K,k);
    const y=1.775,b=[[1.52,1.71],[1.40,y],[-.05,y],[-.20,1.71]];for(let i=0;i<3;i++)M.tube([s*.535,b[i][1],b[i][0]],[s*.535,b[i+1][1],b[i+1][0]],.021,.021,SV,{g:.8},F?12:8);M.box(s*.535-.018,1.69,.62,s*.535+.018,1.76,.70,K,k)}
  const win=(Z,o,y0,y1,w0,w1,c,m,T=M)=>T.grid(6,6,(u,v)=>{const y=lerp(y0,y1,v);return[(u*2-1)*lerp(w0,w1,v),y,Z(y)+o+Math.sign(o)*.030*(1-(u*2-1)**2)]},c,m,o>0?1:-1);
  if(!F)win(ZR,.008,1.17,1.59,.635,.545,K,{g:.2});win(ZR,.016,1.19,1.57,.61,.525,DARKER,F?GLZ:{g:1},G||M);win(ZF,-.012,1.17,1.585,.735,.605,DARKER,F?GLZ:{g:1},G||M);
  if(F)for(const[Z,y0,y1,w0,w1,o]of[[ZR,1.18,1.58,.62,.535,1],[ZF,1.18,1.575,.725,.60,-1]]){const q=[[0,y0,w0],[1,y0,w0],[1,y1,w1],[0,y1,w1]],P=(a,b,t)=>{const x=lerp(a[2]*(a[0]*2-1),b[2]*(b[0]*2-1),t),y=lerp(a[1],b[1],t);return[x,y,Z(y)+o*(.014+.030*(1-(x/lerp(w0,w1,(y-y0)/(y1-y0)))**2))]};for(let i=0;i<4;i++)for(let k=0;k<6;k++)M.tube(P(q[i],q[(i+1)%4],k/6),P(q[i],q[(i+1)%4],(k+1)/6),.014,.014,K,{g:.3},6)}// the rubber round the two windscreens
  // the lip over the rear window, with the third brake lamp
  M.box(-.56,1.645,1.70,.56,1.685,1.985,C,g);M.box(-.12,1.652,1.985,.12,1.678,1.992,'#c3170c',{g:.9,p:1,e:.05});
  // the back: tailgate, lamps, plate in its recess, black bumper with a steel plate under it
  const pan=(x0,y0,x1,y1,c,o,z)=>M.quad([x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],c,o,N);
  for(const x of[-.565,.557])pan(x,.64,x+.008,1.065,'#0b0c0d',{},2.106);pan(-.565,1.055,.565,1.063,'#0b0c0d',{},2.106);pan(-.36,.73,.36,.93,darker(C,.72),g,2.106);pan(-.34,.93,.34,.965,K,{g:.5},2.112);plate(M,.77,2.112,L.num);
  lampsAt(M,.60,.785,.76,1.04,2.106);for(const s of[-1,1])for(const y of[.925,.985])pan(s*.6925-.0925,y-.004,s*.6925+.0925,y+.004,'#3a0805',{g:.5},2.115);
  M.box(-.87,.37,2.02,.87,.65,2.165,K,k);M.box(-.46,.33,2.06,.46,.44,2.18,SV,{g:.6});for(const s of[-1,1]){pan(s*.68-.09,.50,s*.68+.09,.535,'#a81a10',{g:.8,e:.05},2.169);M.tube([s*.58,.31,1.9],[s*.58,.31,2.15],.032,.032,'#9aa0a3',{g:.8},10)}
  // the front: a wide grille with small bright bars, square lamps at its ends, black bumper with the steel plate
  const pf=(x0,y0,x1,y1,c,o,z)=>M.quad([x1,y0,-z],[x0,y0,-z],[x0,y1,-z],[x1,y1,-z],c,o,NF);
  pf(-.76,.70,.76,.935,K,{g:.4},2.106);for(let i=0;i<8;i++)for(const y of[.755,.815,.875]){const x=-.392+i*.112;pf(x-.036,y-.009,x+.036,y+.009,SV,{g:.9},2.112)}
  for(const s of[-1,1]){pf(s*.63-.11,.73,s*.63+.11,.91,'#e8eef0',{g:1,e:.12},2.114);pf(s*.63-.11,.815,s*.63+.11,.827,K,{},2.117);pf(s*.72-.02,.73,s*.72+.02,.80,'#f0a032',{g:.8},2.119)}
  M.box(-.86,.38,-2.18,.86,.66,-2.0,K,k);M.box(-.46,.34,-2.195,.46,.47,-2.03,SV,{g:.6});for(let i=0;i<3;i++)M.box(-.40,.51+i*.04,-2.185,.40,.525+i*.04,-2.175,'#050606');for(const s of[-1,1])M.tube([s*.64,.53,-2.17],[s*.64,.53,-2.188],.05,.048,'#d8dfe2',{g:1},12);
  flares(M,W,R,.80,.935,.492);for(const s of[-1,1])for(const c of W)M.grid(18,1,(u,v)=>{const a=lerp(-.06,1.06,u)*Math.PI,q=v?.484:.412;return[s*.924,R+Math.sin(a)*q,-(c+Math.cos(a)*q)]},'#131415',k,-s);
  // the doors: lines and number follow the side; a moulding along the bottom
  const wt=pale(C)&&!F?'#1b1d20':'#f4f2ec';for(const s of[-1,1]){const P=(f,y,o=.004)=>[s*(at(f,y)+o),y,-f],ln=(f,a,b)=>{for(let i=0;i<5;i++){const y0=lerp(a,b,i/5),y1=lerp(a,b,(i+1)/5);M.quad(P(f,y0),P(f+.011,y0),P(f+.011,y1),P(f,y1),'#0b0c0d')}};
    ln(.86,.51,1.07);ln(-.07,.51,1.08);ln(-.98,.72,1.08);for(const f of[.04])M.box(s*(at(f,1.0)+.012)-.013,.985,-f-.14,s*(at(f,1.0)+.012)+.013,1.01,-f,K,{g:.4});M.box(s*(SX(1.40)+.010)-.012,1.33,1.02,s*(SX(1.40)+.010)+.012,1.47,1.055,K,{g:.4});// the back door opens from a handle beside its window
    M.box(s*.875-.024,.40,-.84,s*.875+.024,.51,.80,K,k);const nw=numW(L.num)*.38;letters(''+L.num,(u,v)=>{const f=.42+(u-.5)*nw*s,y=.60+v*.32;return P(f,y,.006)},(a,b,c1,d)=>M.quad(a,b,c1,d,wt,{g:.3,p:F?26:0}),.8)}
  if(F){const ST='#aab1b5',top=(f,x)=>[x,on(f,Math.abs(x))+.004,-f];for(const s of[-1,1]){// the small parts
      for(let i=0;i<12;i++){const a=top(lerp(.98,2.0,i/12),s*.70),b=top(lerp(.98,2.0,(i+1)/12),s*.70);M.quad([a[0]-.005,a[1],a[2]],[a[0]+.005,a[1],a[2]],[b[0]+.005,b[1],b[2]],[b[0]-.005,b[1],b[2]],'#0b0c0d')}
      for(const c of W)for(let i=0;i<7;i++){const a=(.06+i*.147)*Math.PI;M.tube([s*.928,R+Math.sin(a)*.477,-(c+Math.cos(a)*.477)],[s*.938,R+Math.sin(a)*.477,-(c+Math.cos(a)*.477)],.009,.009,ST,{g:.9},6)}
      for(const y of[.772,.869])M.tube([s*.59,y,-2.116],[s*.59,y,-2.126],.033,.029,'#fffbe8',{g:1,e:.35},14);lampRound(M,s*.64,.53,-2.188,.044);const x=at(1.02,.95);M.box(s*(x+.004)-.006,.935,-1.06,s*(x+.004)+.006,.962,-.98,'#f0962a',{g:1,e:.04});
      M.tube([s*.30,.40,-2.19],[s*.30,.40,-2.26],.014,.014,'#c8261c',{g:.6},8);M.tube([s*.22,.40,-2.26],[s*.30,.40,-2.26],.014,.014,'#c8261c',{g:.6},8);M.tube([s*.22,.40,-2.26],[s*.22,.40,-2.19],.014,.014,'#c8261c',{g:.6},8);
      M.box(s*.36-.22,.60,.72,s*.36+.22,.74,1.16,'#191b1d');M.quad([s*.36-.24,.72,1.10],[s*.36+.24,.72,1.10],[s*.36+.22,1.22,1.24],[s*.36-.22,1.22,1.24],'#191b1d',{g:.1})}// the back seat
    {const x=at(-1.68,.86);M.tube([x-.004,.86,1.72],[x+.007,.86,1.72],.066,.064,C,g,20)}M.tube([0,1.72,1.45],[0,1.86,1.62],.007,.004,'#141517',{},5);
    wiper(M,(x,y)=>[x,y,ZF(y)-.045],-.12,-.56,1.20,1.31);wiper(M,(x,y)=>[x,y,ZF(y)-.045],.46,.02,1.20,1.31);const a=[.02,1.21,ZR(1.21)+.055],b=[-.36,1.28,ZR(1.28)+.05];M.tube(a,b,.008,.006,'#0f1011',{g:.3},6);
    cabin(M,{fl:.50,f:-.12,x:.36,dash:.56,dy:1.13,w:.70,top:1.60,hoop:null,tw:.5})}
  return F?{m:M.done(),g:G.done()}:M.done('keep')}
return{name:'SUV',col:'#d9620c',body:suvMesh,wheel:L=>roughWheel(L,.39,.25,'#b4babd',5),whl:[-1.30,1.34],wx:.785,wr:.39,w:.94,l:2.17,out:[[.94,1.34],[.87,2.0],[.86,2.17],[.94,-1.30],[.88,-1.95],[.87,-2.16]],cam:[.35,.25],hood:[1.65,1.04],back:2.10,
  dents:[[1,.15,.88,.84,1.82,.34,-.10,0,-.02],[1,.5,.74,.86,2.12,.37,-.05,0,-.14],[1,.95,.68,.46,2.17,.38,0,-.07,-.12],[0,.15,.885,.74,.46,.36,-.085,0,0],[0,.4,.78,.66,-2.12,.42,-.08,-.02,.16],[0,.9,.36,1.03,-1.75,.40,0,-.07,.05]],
  tag:{w:.94,h:.24,at:(x,y)=>[x,1.38+y,.024+.030*(1-(x/.57)**2)-curveAt(SCAB,1.38+y,0,.375)]},
  drive:{heft:.05,top:.96,acc:.95,steer:.97,offLim:1.35,offDec:.86,water:.44,mud:.56,mudGrip:.63,slide:.82},eng:{pitch:.91,cut:.78,vol:.95,sub:.14,lope:.05,turbo:.6}}};
