'use strict';
// The Faroe Islands
// Everything that only this track has. How the file is made is explained in index.html, at "tracks"; K holds what the game lends to it.
RALLY.tracks.faroe=K=>{
const{clamp,fbm,gn,lerp,sst}=K;
// ---------- the road and the land ----------
// Mountains: centre, half-sizes, turn, height. Low and round-topped, stepped by the layers of basalt
const MOUNDS=[[-425,372,395,305,.06,190],[-250,440,240,150,-.25,70],[-85,425,190,130,.15,28],[-600,460,190,200,0,80],
  [-350,-345,385,310,-.1,212],[-560,-350,180,250,.1,95],[-110,-525,235,135,.45,112],[-560,-190,170,130,0,52],
  [455,-215,280,350,.06,205],[500,45,230,135,-.15,165],[450,-420,215,140,0,60],[365,285,235,195,.2,76],[600,-330,150,190,0,70],[655,-90,115,180,0,66],[-700,262,115,200,0,52],[-520,-545,190,105,0,62],
  [40,-60,95,60,.5,34],[-10,170,42,32,0,16]];
function natural(x,z){const wx=x+46*gn(x/210+3,z/210)+13*gn(x/61,z/61+9),wz=z+46*gn(x/210+40,z/210+7)+13*gn(x/61+5,z/61);let H=-30;
  for(const[cx,cz,rx,rz,a,h]of MOUNDS){const c=Math.cos(a),s=Math.sin(a),dx=wx-cx,dz=wz-cz,q=Math.hypot((dx*c+dz*s)/rx,(dz*c-dx*s)/rz);if(q>1.25)continue;
    const v=h*(q<1?Math.pow(.5+.5*Math.cos(Math.PI*q),.85):0)+24*(1-sst(.86,1.14,q))-17,k=18,m=Math.max(H,v),e=Math.max(k-Math.abs(H-v),0)/k;H=m+e*e*k*.25}
  return H<-17?-17:H+clamp((H+3)/40)*fbm(x/150,z/150,2)*34}
// what is added after the road is cut in: gullies, bumps and the steps of the basalt; k (0..1) fades it out beside the road
function rough(H,x,z,k){const land=clamp((H+3)/40)*k,rg=1-Math.abs(gn(x/95+11,z/95+4));H+=land*(fbm(x/36+3,z/36+8,3)*9-Math.pow(rg,4)*13);
  const w=15*gn(x/170+8,z/170)+5*gn(x/47,z/47+2),P=21,t=(H+w)/P,f=t-Math.floor(t),st=(Math.floor(t)+sst(.22,.85,f))*P-w,m=.1+.6*sst(-.3,.4,gn(x/140,z/140+20));
  return H>5?lerp(H,st,m*k*clamp((H-5)/12)):H}
const track={name:'Isole Faroe',msg:'Tre isole, due tunnel e tre ponti sul mare.',
  pts:[[-60,478,6],[-160,520,7],[-250,578,9],[-340,562,12],[-430,592,16],[-540,604,20],[-640,555,25],[-692,470,31],[-668,385,36],[-722,300,38],[-712,210,33],[-664,140,28],
    [-640,78,25,'b'],[-606,-92,25,'.'],[-640,-190,28],[-640,-290,36],[-588,-370,44],[-604,-460,50],[-530,-548,54],[-430,-560,54],[-340,-520,52],[-250,-572,50],
    [-170,-562,46,'t'],[-60,-502,38],[20,-455,28,'.'],[74,-436,21,'b'],[190,-425,12],[300,-455,11,'.'],[390,-484,14],[480,-446,20],[565,-472,27],[650,-400,36],[655,-300,45],[606,-215,52],[664,-125,60],[650,-30,66],
    [585,25,68,'t'],[480,50,66],[375,90,62,'.'],[300,130,56],[284,200,49],[350,240,42],[420,275,36],[412,338,30],[330,345,23],[262,385,16],
    [222,425,12,'b'],[120,458,10],[30,462,8,'.']],
  // asphalt (0) nearly everywhere; gravel (1) on three rally stretches: the west headland, the high road over the sea, the climb to the second tunnel
  gravel:[[700,1080],[1620,2120],[3240,3600]],at:{hump1:430,hole0:1735,hole1:2040},humps:['hump1'],bumps:['hole0','hole1'],warm:[30,1050,2330,2500,3300],look:{},
  boats:[[-10,545,'#b5281f',.5],[14,560,'#1f4f86',1.1],[-60,600,'#f0ede4',2],[110,-10,'#dca62a',.3],[-20,-130,'#2f6b4a',2.4],[190,380,'#b5281f',1.7],[-120,60,'#1f4f86',.9]],
  natural,rough,obstacles:['hay','sheep']};
// ---------- what stands along the road ----------
track.scene=()=>{
const{ARCH,CAPS,DARK,Mesh,TR,bridge,cell,church,falls,ground,inst,lighthouse,prng,road,settle,warn}=K;
function portal(s,dir){// the concrete mouth of a tunnel: dir 1 = the road goes in here
  const f=s-4.5*dir,b=s+9*dir,H=9.5,W=9.2,P=road(f),M=cell(P.x,P.z),at=(S,x,y)=>{const p=road(S,x);return[p.x,road(f).y+y,p.z]},o={p:7},c='#a6a39b';
  for(let i=0;i<14;i++){const p=ARCH[i],q=ARCH[i+1],out=([x,y],k)=>{const t=k/14;return t<.22?[-W,lerp(-1,H,t/.22)]:t>.78?[W,lerp(H,-1,(t-.78)/.22)]:[lerp(-W,W,(t-.22)/.56),H]},a=out(p,i),d=out(q,i+1);M.quad(at(f,...p),at(f,...q),at(f,...d),at(f,...a),c,o);
    // a rim round the arch
    const r=([x,y])=>[x*1.07,y<0?y:y*1.06];M.quad(at(f-.35*dir,...p),at(f-.35*dir,...q),at(f-.35*dir,...r(q)),at(f-.35*dir,...r(p)),'#c9c6bd',o);M.quad(at(f,...r(p)),at(f,...r(q)),at(f-.35*dir,...r(q)),at(f-.35*dir,...r(p)),'#c9c6bd',o);M.quad(at(f,...p),at(f,...q),at(f-.35*dir,...q),at(f-.35*dir,...p),'#8f8c85',o)}
  for(const x of[-W,W])M.quad(at(f,x,-2),at(b,x,-2),at(b,x,H),at(f,x,H),c,o);M.quad(at(f,-W,H),at(f,W,H),at(b,W,H),at(b,-W,H),'#8d8a83',o);
  M.quad(at(f-.2*dir,-W-.2,H-.5),at(f-.2*dir,W+.2,H-.5),at(f-.2*dir,W+.2,H+.25),at(f-.2*dir,-W-.2,H+.25),'#bdbab1',o)}
function lamps(){for(let s=DARK[0]+6;s<DARK[1];s+=16)for(const g of[-1,1]){const p=road(s,g*4.62),M=cell(p.x,p.z).at(p.x,p.y+.75,p.z,Math.atan2(p.tx,p.tz));M.box(-.05,-.11,-.09,.05,.11,.09,g>0?'#e8b23a':'#e8e8e4',{p:8,t:1});M.T=null}
  for(const[a,b]of TR.tunnels)if(a!==DARK[0])for(let s=Math.ceil(a/22)*22;s<b;s+=22){const p=road(s),M=cell(p.x,p.z).at(p.x,p.y+6.02,p.z,Math.atan2(p.tx,p.tz));M.box(-.16,0,-.75,.16,.12,.75,'#ffe3b0',{e:1,t:1});M.box(-.24,.1,-.85,.24,.2,.85,'#3a3a38',{t:1});M.T=null}}
// far islands on the horizon, outside the grid
function farIslands(){const M=new Mesh(),R=prng(9);for(const[x,z,rx,rz,h]of[[-2300,-900,620,420,330],[-2700,500,500,300,240],[2200,-1300,700,360,380],[2600,300,420,620,300],[300,-2500,900,360,360],[-900,-2700,480,300,260],[-600,2500,800,300,250],[900,2700,420,300,300],[2000,1700,520,380,280],[-1900,1900,480,360,310]]){const n=52,o=R()*99,Hh=(u,v)=>{const a=(u*2-1)*1.15,b=(v*2-1)*1.15,wx=x+a*rx,wz=z+b*rz,q=Math.hypot(a+.22*gn(wx/260,wz/260+o),b+.22*gn(wx/260+o,wz/260));
      let y=h*(q<1?Math.pow(.5+.5*Math.cos(Math.PI*q),.62):0)+40*(1-sst(.86,1.02,q))-24;y+=clamp(y/50)*(fbm(wx/330+o,wz/330,4)*95);const P=62,t=y/P+.6*gn(wx/300,wz/300),f=t-Math.floor(t);if(y>10)y+=(sst(.2,.8,f)-f)*P*.5;return Math.max(-14,y)};
    M.grid(n,n,(u,v)=>[x+(u*2-1)*1.15*rx,Hh(u,v),z+(v*2-1)*1.15*rz],(u,v)=>{const e=.5/n,y=Hh(u,v);const E=1.6/n,s=Math.hypot(Hh(u+E,v)-Hh(u-E,v),Hh(u,v+E)-Hh(u,v-E))/(3.2*2.3*rx/n),k=Math.max((1-sst(6,26,y+gn(u*31,v*31)*9)),sst(.75,1.25,s+gn(u*17,v*17)*.25)),q=.5+.5*gn(u*7,v*7);return'#'+[[84,110,79],[118,136,77],[46,56,71]].map(([a,b,c])=>Math.round(lerp(lerp(a,b,q),c,k)).toString(16).padStart(2,'0')).join('')},{vc:1})}return M.done()}
// Salmon farms, as in the photos of Faroese fjords: two rows of big black floating rings, a rail on thin posts all round, red buoys.
// n: how many sides; far: the plain ring that is enough from a distance, with a thicker rail so that it doesn't flicker
function penMesh(n,far){const M=new Mesh(),o={g:.3,p:9},q={p:9},P=(i,r,y)=>[Math.cos(i/n*6.2832)*r,y,Math.sin(i/n*6.2832)*r],band=(i,r,y0,y1,c)=>{const a=P(i,1,0),b=P(i+1,1,0);M.quad(P(i,r,y0),P(i+1,r,y0),P(i+1,r,y1),P(i,r,y1),c,q,[a,b,b,a])},up=Array(4).fill([0,1,0]);
  for(let i=0;i<n;i++){M.quad(P(i,15,.5),P(i+1,15,.5),P(i+1,16.3,.5),P(i,16.3,.5),'#24282a',o,up);band(i,16.3,-.2,.5,'#17191a');if(far){band(i,15.4,1.2,1.5,'#2c4640');continue}
    band(i,15.4,1.38,1.5,'#2a3532');band(i,15.4,1.04,1.09,'#3f7463');band(i,15.4,.76,.81,'#3f7463');const a=P(i,1,0),t=[-a[2]*.07,0,a[0]*.07],p=P(i,15.5,0);
    M.quad([p[0]-t[0],.4,p[2]-t[2]],[p[0]+t[0],.4,p[2]+t[2]],[p[0]+t[0],1.6,p[2]+t[2]],[p[0]-t[0],1.6,p[2]-t[2]],'#2a3532',q,[a,a,a,a])}
  for(const[x,z]of[[19,4],[-6,19.5]])M.ball(x,.25,z,.62,.62,.62,'#c8321c',{p:9,g:.2},far?5:8,far?3:5);return M.done(1)}
const FARMS=[[-330,742,-.1,5],[-505,28,.05,3],[150,-318,1.5,4],[-130,-778,.05,5],[150,535,1.1,3],[500,-655,0,4]];// x, z, direction, rings in each row: the stretches of sea most in view from the road
const wet=(x,z,r)=>[[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>ground(x+a,z+b)<-1.5);
// the barge that feeds the fish, at the end of the rows
function barges(){for(const[x,z,w,n]of FARMS){const d=n*20+22,X=x+Math.cos(w)*d,Z=z+Math.sin(w)*d;if(!wet(X,Z,9))continue;const M=cell(X,Z).at(X,0,Z,-w);M.box(-8,-1,-3.6,8,1.5,3.6,'#3c4a50',{g:.2});M.box(-8.1,1.3,-3.7,8.1,1.6,3.7,'#c9a227');M.box(-6.8,1.5,-2.6,1.5,4.3,2.6,'#eceeec',{g:.2});M.box(-6.2,4.3,-2,-2.4,6.6,2,'#eceeec',{g:.2});M.box(-6.25,5.2,-2.05,-2.35,6,2.05,'#1b2830',{g:.9});M.box(-6.9,4.3,-2.7,1.6,4.5,2.7,'#b5281f');for(const k of[3,5.6])M.tube([k,1.5,0],[k,4.6,0],1.1,1.1,'#d5dadb',{g:.3},9);M.tube([-4,6.6,0],[-4,10,0],.07,.04,'#30383b',{},4);M.T=null}}
function farms(){const R=prng(16),near=penMesh(36),far=penMesh(18,true);return FARMS.map(([x,z,w,n])=>{const l=[],c=Math.cos(w),s=Math.sin(w),mn=[1e9,-1,1e9],mx=[-1e9,3,-1e9];
    for(let i=0;i<n;i++)for(const j of[-1,1]){const u=(i-(n-1)/2)*41+(R()-.5)*4,v=j*20.5+(R()-.5)*3,X=x+c*u-s*v,Z=z+s*u+c*v;if(!wet(X,Z,19))continue;l.push([X,0,Z,R()*6.28,1,R(),0,0]);for(const[k,q]of[[0,X],[2,Z]]){mn[k]=Math.min(mn[k],q-20);mx[k]=Math.max(mx[k],q+20)}}
    return{min:mn,max:mx,near:inst(near,l),far:inst(far,l)}})}
return{build(R){const N=TR.N;// the village at the start, with its black church, and a few hamlets along the way
    church([17,21,25,-17,-21,-25]);
    settle(R,4,260,24,12,62);settle(R,N-70,N,5,13,40);settle(R,1040,1140,3,13,45);settle(R,1700,1960,6,14,60);settle(R,2790,3000,7,13,55);settle(R,4040,4440,10,13,60);settle(R,700,900,3,14,50);warn(TR.pl.hump1-70,1);warn(TR.pl.hole0-25,1);
    for(const[a,b]of TR.tunnels){portal(a,1);portal(b,-1)}for(let k=0;k<TR.bridges.length;k++)bridge(k);
    lamps()},
  // these come after the guardrails
  after(){lighthouse(38,-62);barges();
    for(const[x,z]of[[-300,-215],[-470,-215],[-250,300],[330,-160],[560,-300],[-560,300],[345,-60]])falls(x,z);},
  far:farIslands,farms,
  // caps of cloud on the highest ground
  clouds(R){for(const[cx,cz]of[[-420,350],[-350,-350],[455,-200]]){let b=[0,0,-1e9];for(let j=-24;j<=24;j++)for(let i=-24;i<=24;i++){const x=cx+i*8,z=cz+j*8,h=ground(x,z);if(h>b[2])b=[x,z,h]}for(let k=0;k<4;k++)CAPS.push([b[0]+(k-1.5)*62+(R()-.5)*30,b[2]+8+R()*16,b[1]+(R()-.5)*80,62+R()*36,.72])}
    for(const[x,y,z]of[[-2300,330,-900],[2200,390,-1300],[300,370,-2500],[2600,310,300],[2000,290,1700],[-1900,310,1900]])for(let k=0;k<3;k++)CAPS.push([x+(k-1)*240,y+20,z,230,.8]);}}};
return track};
