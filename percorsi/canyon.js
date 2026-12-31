'use strict';
// The canyon: red rock in layers, four ramps, a bridge over the road already driven, a narrow gorge and a long banked curve
// Everything that only this track has. How the file is made is explained in index.html, at "tracks"; K holds what the game lends to it.
RALLY.tracks.canyon=K=>{
const{clamp,fbm,gn,sst}=K;
// ---------- the road and the land ----------
const track={name:'Canyon',msg:'Roccia rossa, quattro rampe da cui saltare, una gola stretta e la curva sopraelevata.',
  pts:[[330,60,22],[230,60,22],[110,46,23],[4,-10,25],[-74,-76,26,,'ramp1'],[-150,-138,24],[-252,-178,18],[-370,-166,12],[-480,-140,10],[-600,-130,11],[-706,-150,14],[-766,-222,16],[-742,-312,17],[-690,-372,17,,'mud1'],[-688,-460,19],[-704,-552,23],[-664,-640,26],[-574,-664,27],
    [-474,-640,27],[-390,-606,27,,'ramp2'],[-306,-572,26],[-226,-516,26],[-206,-430,27],[-254,-352,29,,'slot0'],[-314,-274,32],[-358,-216,34,,'slot1'],[-385,-181,34.5,'b'],[-421,-129,34.5,'.'],[-476,-46,30],[-528,50,23],
    [-530,146,17],[-466,196,15],[-396,206,14],[-344,262,13],[-326,346,12],[-262,414,12,,'mud2'],[-160,432,13],[-60,430,14,,'ramp3'],[40,428,14],[128,440,14],[172,498,14],[214,558,14],[290,575,14],[338,572,14.3],[384,585,14.6],[430,563,15,,'chic'],[476,552,15.4],[526,567,16],[572,567,16.5],
    [620,556,17,,'bank0'],[712,494,18],[754,394,19],[734,286,20],[650,220,21,,'bank1'],[568,207,21.6,,'ramp4'],[478,190,22],[438,134,22],[404,78,22]],
  gravel:[[0,'bank0',-30],['bank1',1e5,30]],mud:{mud1:26,mud2:28},ramps:['ramp1','ramp2','ramp3','ramp4'],bank:['bank0','bank1',.24],at:{hole0:['slot1',140],hole1:['slot1',400]},bumps:['hole0','hole1'],warm:[30,560,1500,2600],
  natural(x,z){const wx=x+26*gn(x/90,z/90),wz=z+26*gn(x/90+7,z/90),a=gn(wx/300+1.7,wz/300+4.2)+.35*gn(wx/120,wz/120+3),e=Math.max(Math.abs(x+20)/880,Math.abs(z-10)/760);
    return 13+5*fbm(x/150,z/150,2)+17*sst(-.12,-.04,a)+19*sst(.16,.23,a)+20*sst(.38,.44,a)+34*sst(.93,.99,e+.05*a)},
  up:(e,s,g)=>{const w=K.TR.slotAt(s)?1.2:3.2+7*clamp(.5+.9*gn(s/70+g*9,3.3*g));return .05*e+1.9*Math.max(0,e-w)},down:e=>.16*e+(e/15)**2.6,
  rough:(H,x,z,k)=>{const P=9,t=(H+3*gn(x/80,z/80))/P,f=t-Math.floor(t);return H+k*(fbm(x/30,z/30,2)*2.4+(sst(.3,.7,f)-f)*P*.45)},
  look:{t1:'vec3(.270,.112,.050)',t2:'vec3(.400,.200,.098)',t3:'vec3(.420,.270,.150)',high:'',r1:'vec3(.180,.062,.030)',r2:'vec3(.460,.190,.090)',shore:'0.',steep:'.13,.24',fine:1,
    rock:'{float q=texture(uN,vec2((vP.x+vP.z)*.0011,vP.y*.037)).b,q2=texture(uN,vec2((vP.x-vP.z)*.002+.3,vP.y*.11)).b;vec3 k=mix(vec3(.300,.098,.044),vec3(.520,.235,.112),smoothstep(.34,.60,q));k=mix(k,vec3(.620,.410,.255),smoothstep(.56,.70,q2)*.75);r=k*(.48+.42*rr.b+.55*rr.a);}',
    g1:'vec3(.270,.112,.052)',g2:'vec3(.430,.215,.112)',peb:'vec3(.48,.30,.19)',s1:'vec3(.66,.72,.78)',s2:'vec3(.045,.200,.58)',haze:'vec3(1.04,.94,.84)',amb:'vec3(.23,.125,.07)',dust:[.52,.30,.18]},
  tufts:170,obstacles:['boulder','hay','tyres','drumR','drumB']};
// ---------- what stands along the road ----------
track.scene=()=>{
const{CELL,NH,NW,SIGNS,STRATA,SUN,TK,TR,X0,Z0,along,cell,crown,everywhere,farLand,forest,ground,heap,lerp,prng,road,solid,surfY,take,warn}=K;
// a traffic cone, d metres from the middle of the road
const cone=(s,d)=>{s=TR.W(s);const p=road(s,d);SIGNS.push({k:5,s,d,w:.2,dir:1,q:[p.x,surfY(s,d,p)-.02,p.z,0,1,0,0,0]})};
// the shadow of something h metres tall and w wide on each side, drawn into SHADE along the direction of the sun
function shade(x,z,w,h,dark=.62){const SHADE=K.SHADE=K.SHADE||new Float32Array(NW*NH).fill(1);const l=Math.hypot(SUN[0],SUN[2]),ux=-SUN[0]/l,uz=-SUN[2]/l,len=h*l/SUN[1],mid=len*.55,a=len*.45+w*.5,b=Math.max(w,1.3),cx=x+ux*mid,cz=z+uz*mid,m=Math.max(a,b)+CELL;
  for(let j=Math.max(0,Math.ceil((cz-m-Z0)/CELL));j<=Math.min(NH-1,(cz+m-Z0)/CELL|0);j++)for(let i=Math.max(0,Math.ceil((cx-m-X0)/CELL));i<=Math.min(NW-1,(cx+m-X0)/CELL|0);i++){const dx=X0+i*CELL-cx,dz=Z0+j*CELL-cz,q=Math.hypot((dx*ux+dz*uz)/a,(dz*ux-dx*uz)/b);if(q<1.25){const c=j*NW+i;SHADE[c]=Math.max(.16,SHADE[c]*(1-dark*sst(1.25,.45,q)))}}}
// walls of rock right beside the road, in the gorge: g = side, from s0 to s1; they grow out of the ground at both ends
function gorge(s0,s1,g){const H=[0,.9,2.1,3.6,5.2,7,8.6,9.6,9.9,9.4],nv=H.length-1,k=s=>Math.min(sst(s0,s0+22,s),sst(s1,s1-14,s)),P=(s,j)=>{const p=road(s),q=k(s),y=H[j]*(.82+.3*gn(s*.045+g*3,1.7))*q,d=5.15+(1-q)*3+(j>7?(j-7)*1.7:0)+H[j]*.045+(j?.32:.05)*(1+gn(s*.21,j*.8+g*5))+.35*(1+gn(s*.06,j*.33+g*9))*(j?1:.3);return[p.x-p.tz*d*g,p.y+y-(j?0:.8),p.z+p.tx*d*g]};
  for(let s=s0;s<s1;s+=2){const c=road(s),M=cell(c.x,c.z);for(let j=0;j<nv;j++)M.quad(P(s,j),P(s+2,j),P(s+2,j+1),P(s,j+1),STRATA[(j+(g>0?3:0))%8],{p:7})}}
// the wooden bridge of the canyon: planks, beams, railings, and trestles that keep clear of the road underneath
function woodBridge(){const[a,b]=TR.bridges[0],W=['#9a7148','#8a633d','#a67c50','#7f5a37'],pt=(s,d,y)=>{const p=road(s,d);return[p.x,p.y+y,p.z]},w={p:7},R=prng(8);
  for(let s=a-1;s<b+1;s+=1){const c=road(s),M=cell(c.x,c.z),e=s+.93;M.quad(pt(s,-5.1,.05),pt(e,-5.1,.05),pt(e,5.1,.05),pt(s,5.1,.05),W[R()*4|0],w);M.quad(pt(e,-5.1,.0),pt(s+1,-5.1,.0),pt(s+1,5.1,.0),pt(e,5.1,.0),'#2c2018')}
  for(let s=a-1;s<b+1;s+=3){const e=Math.min(b+1,s+3),c=road(s),M=cell(c.x,c.z);M.quad(pt(s,-5,-.12),pt(e,-5,-.12),pt(e,5,-.12),pt(s,5,-.12),'#4a3424');for(const g of[-1,1]){for(const d of[5.1,2.6])M.quad(pt(s,d*g,-.7),pt(e,d*g,-.7),pt(e,d*g,.05),pt(s,d*g,.05),'#6f4e30',w);for(const y of[.55,1.05])M.tube(pt(s,5.02*g,y),pt(e,5.02*g,y),.075,.075,'#a57b4e',w,6);M.tube(pt(s,5.02*g,-.3),pt(s,5.02*g,1.2),.09,.09,'#8a633d',w,6)}}
  for(let s=a+5;s<b-2;s+=9){const c=road(s),legs=[-1,1].map(g=>{const p=pt(s,4.3*g,-.6),q=road(s,6.4*g);return[p,[q.x,ground(q.x,q.z)-.6,q.z]]});let clear=true;for(let i=0;i<TR.N;i+=2)if(Math.abs(i-s)>60&&legs.some(([,q])=>Math.hypot(TR.X[i]-q[0],TR.Z[i]-q[2])<7.4))clear=false;if(!clear||c.y-legs[0][1][1]<2)continue;
    const M=cell(c.x,c.z);for(const[p,q]of legs){M.tube(p,q,.2,.24,'#7a5535',w,7);solid(q[0],q[2],.3)}M.tube(legs[0][0],legs[1][0],.17,.17,'#7a5535',w,6);for(let t=.12;t<.95;t+=.28){const u=[0,1].map(k=>legs[k][0].map((v,i)=>lerp(v,legs[k][1][i],t))),v=[0,1].map(k=>legs[k][0].map((v,i)=>lerp(v,legs[k][1][i],Math.min(.97,t+.28))));M.tube(u[0],u[1],.1,.1,'#8a633d',w,5);M.tube(u[0],v[1],.08,.08,'#8a633d',w,5)}}
  for(let s=a;s<b;s+=4){const p=road(s),h=p.y-ground(p.x,p.z);if(h>4)shade(p.x-SUN[0]/SUN[1]*h*.45,p.z-SUN[2]/SUN[1]*h*.45,4.5,h*.18,.5)}}
// the building site: an excavator, a dump truck, heaps of gravel. Sizes are those of the real machines
function digger(s,d,turn){const p=road(s,d),y=ground(p.x,p.z),a=Math.atan2(p.tx,p.tz)+turn,M=cell(p.x,p.z).at(p.x,y,p.z,a),Y='#e0a11c',K='#26282a',o={g:.25};for(const g of[-1,1]){M.box(g*1.15-.3,.05,-1.9,g*1.15+.3,.85,1.9,K,{p:7});M.box(g*1.15-.32,.25,-1.6,g*1.15+.32,.65,1.6,'#4a4c4e')}M.box(-.8,.6,-.8,.8,1.1,.8,K);M.box(-1.3,1.05,-2.1,1.3,2,1.3,Y,o);M.box(-1.2,2,-2,.2,2.5,-.6,'#c48a14',o);M.box(-1.28,1.95,-.3,-.2,3.1,1.35,Y,o);M.box(-1.3,2.15,-.15,-.18,2.95,1.38,'#1b2a33',{g:.9});
  M.tube([.3,1.7,1.1],[.3,4.7,3.4],.24,.2,Y,o,4);M.tube([.3,4.7,3.4],[.3,2.2,5.6],.19,.15,Y,o,4);M.tube([.3,2.1,1.5],[.3,3.6,2.3],.09,.09,'#b8bcbf',{g:.6},6);M.box(-.3,1.2,5,.9,2.2,5.9,K,{p:7});M.T=null;for(const q of[-1.2,.6,2.4,4.2,5.5])solid(p.x+Math.sin(a)*q,p.z+Math.cos(a)*q,q>2?.75:1.6,'metal');take(p.x,p.z,4);}
function dumper(s,d,turn){const p=road(s,d),y=ground(p.x,p.z),a=Math.atan2(p.tx,p.tz)+turn,M=cell(p.x,p.z).at(p.x,y,p.z,a),o={g:.3};M.box(-1,.7,-3.6,1,1,3.4,'#2b2d2f');for(const z of[-2.6,-1.3,2.4])for(const g of[-1,1]){M.tube([g*.8,.52,z],[g*1.22,.52,z],.52,.52,'#1a1b1c',{},14);M.tube([g*1.22,.52,z],[g*1.24,.52,z],.24,.24,'#c9c9c4',{},10)}
  M.box(-1.2,.95,1.5,1.2,2.75,3.5,'#d8dcdc',o);M.box(-1.1,1.75,3.45,1.1,2.55,3.53,'#1b2a33',{g:.9});M.box(-1.22,1.8,2.2,1.22,2.5,3.1,'#1b2a33',{g:.9});M.box(-1.2,1.1,-3.7,1.2,1.3,1.3,'#c9551c',o);for(const g of[-1,1])M.box(g*1.2-.06,1.1,-3.7,g*1.2+.06,2.3,1.3,'#d9642a',o);M.box(-1.2,1.1,1.2,1.2,2.6,1.32,'#d9642a',o);M.box(-1.2,1.1,-3.76,1.2,2.2,-3.66,'#d9642a',o);M.ball(0,2,-1.2,1.05,.75,2.2,'#a8683f',{p:7},10,6);M.T=null;
  for(const q of[-3,-1.5,0,1.5,2.8])solid(p.x+Math.sin(a)*q,p.z+Math.cos(a)*q,1.3,'metal');take(p.x,p.z,4);}
return{build(R){const P=TR.pl;warn(P.hole0-12,1);for(const k of TK.ramps)warn(P[k]-62,1);for(const k in TK.mud)warn(P[k]-50,1);warn(P.slot0-24,1);warn(P.slot0-24,-1);
    for(const k of TK.ramps)for(const g of[-1,1])for(let j=-14;j<=0;j+=3.5)cone(P[k]+j,g*5.15);
    TR.wood=true;woodBridge();for(const g of[-1,1])gorge(P.slot0,P.slot1,g);
    const m=P.mud1;digger(m+2,-13.5,2.2);dumper(m-15,-11.5,.35);heap(m+14,-11,3,'#9d9384');heap(m+22,-15,3.6,'#a8683f');heap(m-26,-14,2.8,'#a8683f');for(let i=-16;i<=20;i+=4)for(const g of[-1,1])cone(m+i,g*4.75);
    for(let i=-14;i<=16;i+=5)for(const g of[-1,1])cone(P.mud2+i,g*4.75);heap(P.mud2+4,10.5,2.4,'#a8683f')},
  plant(){const R=prng(77);along(R,340,7.5,16,1,2.2,R=>R()<.62?['cactus',.7+R()*.45]:R()<.5?['redrock',.4+R()*.7]:['dead',.7+R()*.4],.5);along(R,240,11,60,1,3,(R,d)=>d>16&&R()<.3?['butte',.6+R()*.55]:['hoodoo',.6+R()*.75],.6);
    along(R,1500,14,70,1.2,1.4,R=>R()<.5?['dry',.5+R()*.7]:R()<.6?['cactus',.6+R()*.6]:['redrock',.4+R()*1.3],.6);everywhere(R,1500,3,R=>R()<.12?['butte',.8+R()*.9]:R()<.25?['hoodoo',.8+R()*.9]:R()<.5?['cactus',.8+R()*.5]:['redrock',.6+R()*1.8],.5);forest()},
  // table mountains on the horizon
  far:()=>farLand((x,z,d)=>{const a=gn(x/620+3,z/620)+.35*gn(x/210,z/210+5);return 14+48*sst(-.05,.02,a)+70*sst(.2,.25,a)*Math.min(1,d/700)+90*sst(.40,.44,a)*Math.min(1,d/1100)+8*gn(x/90,z/90)},(y,s,n)=>s>.35?STRATA[(Math.floor(y/9+n)%8+8)%8]:crown('#a5623a','#bd8052',.5+n),300,46)}};
return track};
