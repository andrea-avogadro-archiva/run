'use strict';
// The mountain: four hairpins up to the pass, a road along the ridge, a fast way down with humps and a chicane before the village
// Everything that only this track has. How the file is made is explained in index.html, at "tracks"; K holds what the game lends to it.
RALLY.tracks.montagna=K=>{
const{WIND,clamp,fbm,gn,lerp,sst,toLine}=K;
// ---------- the road and the land ----------
const CREST=[[-620,-150,70],[-420,-150,112],[-120,-150,124],[200,-205,132],[420,-215,128],[600,-300,118],[770,-250,104],[800,-60,84],[790,180,62],[800,420,40],[830,620,26]];
const track={name:'Montagna',msg:'Quattro tornanti fino al passo, poi una discesa veloce con i dossi e una chicane.',
  pts:[[-690,440,12],[-694,330,14],[-672,220,18],[-596,160,24],[-490,146,31],[-390,142,38],[-300,136,44],[-262,108,47],[-298,82,50],[-390,84,56],[-490,84,63],[-580,76,69],[-616,46,72],[-580,20,75],[-490,26,81],[-390,26,88],[-300,18,94],[-262,-10,97],[-298,-36,100],[-390,-34,106],[-480,-38,111],[-556,-50,115],[-588,-84,117],[-546,-114,119],
    [-440,-126,121],[-320,-138,122],[-190,-150,123,,'pass0'],[-60,-140,124],[70,-150,125,,'esse0'],...WIND([70,-150,125],[320,-206,123],-26,1.5),[320,-206,123,,'esse1'],[420,-216,120],[520,-262,115,,'pass1'],[620,-300,108],[724,-286,100],[780,-200,92],[772,-90,83,,'hump1'],[760,20,75],[750,130,66],[712,226,58,,'esse2'],...WIND([712,226,58],[738,410,43],17,1.5),[738,410,43,,'esse3'],[728,510,35],[640,574,28],[520,586,21,,'hump2'],[390,574,16],
    [260,580,12],[130,604,10],[0,592,10],[-64,583,10],[-110,582,10],[-156,595,10],[-202,573,10,,'chic'],[-248,562,10],[-298,577,10],[-346,585,10],[-400,602,10],[-520,620,10],[-630,564,11]],
  gravel:[['pass0','hump1',-40]],humps:['hump1','hump2'],at:{fall0:408,fall1:430},narrow:[['fall0','fall1',1.4,3.1,'boulder']],tight:.45,warm:[30,900,1700,3000],
  natural(x,z){const o=toLine(CREST,x,z),i=Math.min(CREST.length-2,o.at|0),h=lerp(CREST[i][2],CREST[i+1][2],o.at-i),n=fbm(x/170,z/170,4),e=Math.max(Math.abs(x+20)/880,Math.abs(z-10)/760),D=Math.hypot(o.d,34)-34,q=clamp(D/(z>-150-.1*x?330:260)+n*.22*clamp(o.d/60));
    let H=9+(h-9)*(1-q)**1.35+n*22*clamp(o.d/90)*clamp((h-9)*(1-q)/30)+3*gn(x/60,z/60);H+=95*sst(.80,1.05,e+.12*gn(x/140,z/140))*sst(-200,-420,z);H+=30*sst(.88,1.04,e+.08*gn(x/140,z/140));
    const lk=Math.hypot((x-150)/(250+40*gn(x/100,z/100)),(z-395)/(88+16*gn(z/70,x/70)));return Math.min(H,lk<1?-6+4.4*lk*lk*lk:-1.6+(lk-1)*34)},
  up:e=>.62*e+.004*e*e,down:e=>.42*e+(e/16)**2.5,
  rough:(H,x,z,k)=>H<.6?H:H+clamp((H-.6)/10)*k*(fbm(x/40+3,z/40+8,4)*13-6*Math.pow(1-Math.abs(gn(x/90+11,z/90+4)),4)),
  look:{t1:'vec3(.055,.120,.020)',t2:'vec3(.165,.220,.050)',t3:'vec3(.235,.205,.085)',high:'g=mix(g,vec3(.200,.185,.150)*(.6+.75*n2.a),smoothstep(70.,135.,vP.y+(n1.b-.5)*70.)*.75);',r1:'vec3(.095,.088,.080)',r2:'vec3(.330,.310,.285)',shore:'0.',steep:'.20,.33',
    g1:'vec3(.215,.180,.140)',g2:'vec3(.350,.305,.245)',w1:'vec3(.010,.060,.080)',w2:'vec3(.018,.100,.115)',w3:'vec3(.070,.22,.20)',foam:'.14',wave:'.55'},
  road:2,jumpy:1,tufts:1050,obstacles:['boulder','stones']};
// ---------- what stands along the road ----------
track.scene=()=>{
const{HOUSES,TK,TR,along,cell,crown,everywhere,farLand,forest,ground,heap,house,prng,road,settle,slope,squeeze,warn}=K;
// A mountain hut of logs: the broad front with the gable looks at the road, under a low roof of shingles that hangs far out; stone only at the foot and in the chimney.
// The tall ones have a balcony along the front, and all have shutters and geraniums. Same place and size as a house()
function hut(x,z,yaw,w,l,h,wall,roof,o={}){let lo=1e9,hi=-1e9;for(const a of[-1,1])for(const b of[-1,1]){const g=ground(x+(Math.cos(yaw)*a*w+Math.sin(yaw)*b*l)/2,z+(Math.cos(yaw)*b*l-Math.sin(yaw)*a*w)/2);lo=Math.min(lo,g);hi=Math.max(hi,g)}
  const M=cell(x,z).at(x,hi+.35,z,yaw-Math.PI/2),W=l/2,L=w/2,k=.45,rh=W*k,lg={p:30},st={p:7},dk='#4a2f1c',sh=o.door||'#2f5a34',tall=h>4;HOUSES.push([x,z,Math.hypot(w,l)/2]);
  M.box(-W-.07,lo-hi-1.2,-L-.07,W+.07,.4,L+.07,'#827d74',st,'b');M.box(-W,.4,-L,W,h,L,wall,lg,'tb');for(const s of[-1,1])M.tri([-W,h,s*L],[W,h,s*L],[0,h+rh,s*L],wall,lg,[0,0,s]);
  // where two walls cross, the logs of both go on a little
  for(const a of[-1,1])for(const b of[-1,1]){const X=[a*W,a*(W+.3)].sort((p,q)=>p-q),Z=[b*L,b*(L-.26)].sort((p,q)=>p-q);M.box(X[0],.4,Z[0],X[1],h-.12,Z[1],wall,lg,'t');const U=[a*W,a*(W-.26)].sort((p,q)=>p-q),V=[b*L,b*(L+.3)].sort((p,q)=>p-q);M.box(U[0],.4,V[0],U[1],h-.05,V[1],wall,lg,'t')}
  // the roof: e, how far it hangs over the sides; f, r: over the front and the back
  const e=.95,f=1.5,r=.75,y0=h-e*k+.04,th=.2,up=p=>[p[0],p[1]+th,p[2]];for(const s of[-1,1]){const a=[s*(W+e),y0,-L-r],b=[s*(W+e),y0,L+f],c=[0,h+rh+.04,L+f],d=[0,h+rh+.04,-L-r];M.quad(up(a),up(b),up(c),up(d),roof,{p:31});M.quad(a,b,c,d,'#5a3d26');for(const[p,q]of[[a,b],[a,d],[b,c]])M.quad(p,q,up(q),up(p),dk)}
  for(const q of[-.94,0,.94])M.box(q*W-.1,h+rh*(1-Math.abs(q))-.24,L,q*W+.1,h+rh*(1-Math.abs(q))-.02,L+f-.12,dk,{},'t');
  M.box(W*.38,h+rh*.5,-L*.35,W*.38+.75,h+rh+.75,-L*.35+.75,'#8b857a',st,'b');M.box(W*.38-.1,h+rh+.75,-L*.35-.1,W*.38+.85,h+rh+.87,-L*.35+.85,'#5d5850',st);
  // on the wall t (0 front, 1 back, 2 and 3 the sides): a panel from (u0,v0) to (u1,v1), d in front of it
  const on=(t,u0,v0,u1,v1,d,c,o)=>{const P=(u,v)=>t<2?[u,v,(t?-1:1)*(L+d)]:[(t>2?-1:1)*(W+d),v,u];M.quad(P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1),c,o)};
  const flowers=(x0,x1,y,z)=>{M.box(x0,y,z,x1,y+.2,z+.24,dk,{},'b');M.box(x0+.03,y+.2,z+.02,x1-.03,y+.32,z+.27,'#3d6b2a',{},'b');const n=Math.max(2,Math.round((x1-x0)/.55));for(let i=0;i<n;i++){const u=lerp(x0+.2,x1-.2,i/(n-1));M.box(u-.13,y+.27,z+.03,u+.13,y+.44,z+.31,i%3===1?'#e8567a':'#d4202a',{},'b')}};
  const win=(t,u,y,b=0)=>{on(t,u-.55,y-.62,u+.55,y+.62,.03,'#e9dcc0');on(t,u-.45,y-.52,u+.45,y+.52,.05,'#26333c',{g:.9});on(t,u-.035,y-.52,u+.035,y+.52,.07,'#e9dcc0');on(t,u-.45,y+.08,u+.45,y+.14,.07,'#e9dcc0');for(const s of[-1,1])on(t,u+s*.58-(s<0?.46:0),y-.62,u+s*.58+(s>0?.46:0),y+.62,.09,sh);if(b)flowers(u-.6,u+.6,y-.86,L+.04)};
  const n=l>8.6?3:2,at=i=>(i-(n-1)/2)*l/(n+.3);
  for(let f=0;f<(tall?2:1);f++){const y=1.6+f*2.6;for(let i=0;i<n;i++){if(!f&&(n===3?i===1:i===1))continue;win(0,at(i),y,!f)}for(const t of[2,3])win(t,0,y);for(const q of[-1,1])win(1,q*l*.24,y)}
  const D=n===3?0:at(1);on(0,D-.62,0,D+.62,2.2,.1,dk);on(0,D-.5,0,D+.5,2.1,.12,'#8a5a30',{p:30});M.box(D-.9,-1,L,D+.9,0,L+.9,'#8b867d',st,'b');
  if(tall){const y=2.62,a=W+.1,z=L+1.15;M.box(-a,y-.14,L,a,y,z,'#6b452a');for(const q of[-.9,0,.9])M.box(q*W-.08,y-.34,L,q*W+.08,y-.14,z-.1,dk,{},'t');M.box(-a,y+.86,z-.1,a,y+.96,z,dk);M.box(-a,y+.14,z-.07,a,y+.72,z-.03,'#7d5231',{});for(const g of[-1,1]){M.box(g*a-.05,y,z-.12,g*a+.05,y+.95,z,dk);M.box(g*a-.03,y+.14,L,g*a+.03,y+.72,z-.1,'#7d5231');M.box(g*a-.05,y+.86,L,g*a+.05,y+.96,z-.1,dk)}flowers(-a+.15,a-.15,y+.62,z)}
  else if(rh>1.5){on(0,-.5,h+rh*.12-.1,.5,h+rh*.5+.1,.03,'#e9dcc0');on(0,-.4,h+rh*.12,.4,h+rh*.5,.05,'#26333c',{g:.9})}
  M.T=null}
return{build(R){const P=TR.pl;for(const k of TK.humps)warn(P[k]-70,1);squeeze();for(const[u,d,q]of[[2,-5.4,2.7],[8,-5.2,3],[14,-5.3,2.9],[20,-5.6,2.7],[5,-9.5,3.6],[12,-9.8,4.2],[18,-9.4,3.6],[9,-14.5,3.6],[14,-15,3.4],[11,-19.5,3]])heap(P.fall0+u,d,q,u%4?'#87765c':'#94836a');for(const g of[-1,1])warn(P.fall0-75,g);warn(P.esse0-55,1);warn(P.esse2-55,1);for(let s=1;s<TR.N;s++)if(Math.abs(TR.K[s])>1/28&&Math.abs(TR.K[s-1])<=1/28)warn(s-55,1);// in time to brake for a hairpin

    // the village along the straight before the finish, and a chapel at the pass
    const S=TR.N,W=['#99623c','#825231','#a46f45','#8e5b38','#734a32'],T=['#6e5c4b','#5f5348','#7a6552','#6b6259'],B=[hut,['#2f5a34','#9c2a20']];/* the colours of the wood, of the shingles and of the shutters */{let best=null;for(let s=S-330;s<S-190;s+=6)for(const d of[-18,-22,-26,18,22]){const p=road(s,d),q=slope(p.x,p.z,6);if(ground(p.x,p.z)>2&&(!best||q<best[0]))best=[q,p.x,p.z,Math.atan2(p.tx,p.tz)]}house(best[1],best[2],best[3],6.4,13,4.4,'#f3efe6','#5a4638',{church:1,steep:.8})}
    settle(R,S-560,S-60,19,13,52,W,T,...B);settle(R,30,200,4,14,48,W,T,...B);settle(R,P.pass0+60,P.pass0+190,1,14,24,W,T,...B)},
  plant(RL){const R=prng(505),k=y=>1-.42*sst(40,115,y),wood=(x,z,y)=>gn(x/95+5,z/95)>-.12+.55*sst(60,118,y);
    along(R,300,6.8,12,1,2.2,(R,d,y)=>['boulder',.35+R()*.75],1.1);
    along(R,2100,7.2,24,1,1.7,(R,d,y,s,P)=>wood(P.x,P.z,y)&&['spruce',(.62+R()*.55)*k(y)],1);along(R,2600,20,75,1.1,1.8,(R,d,y,s,P)=>wood(P.x,P.z,y)&&['spruce',(.66+R()*.6)*k(y)],1);
    along(R,500,14,46,1,1,(R,d,y)=>y<70&&['bush',.6+R()*.8]);everywhere(R,6400,2.8,(R,y,x,z)=>y<128&&wood(x,z,y)?['spruce',(.8+R()*.6)*k(y)]:R()<.05?['boulder',.8+R()*2]:null,1.1);forest()},
  // the great peaks, with snow on them
  far:()=>farLand((x,z,d)=>{const r=1-Math.abs(gn(x/760+1,z/760+6)),q=1-Math.abs(gn(x/290,z/290+3));return 24+sst(150,1700,d)*(Math.pow(r,2.2)*560*(z>0?.72:1)+Math.pow(q,2)*170)+fbm(x/120,z/120,3)*50},(y,s,n)=>y>235+n*110&&s<2.4?crown('#dfe7ee','#ffffff',.5+n):y>165+n*90?crown('#77736c','#96908a',.5+n):crown('#3d5a2c','#6f8a45',.4+n),300,52)}};
return track};
