'use strict';
// The forest: hairpins among tall trees, five stretches of mud, a ford to cross slowly and a lake in the middle
// Everything that only this track has. How the file is made is explained in index.html, at "tracks"; K holds what the game lends to it.
RALLY.tracks.bosco=K=>{
const{WIND,clamp,fbm,gn,sst,toLine}=K;
// ---------- the road and the land ----------
const RIVER=[[40,-800],[0,-640],[-26,-520],[-20,-430],[-34,-330],[-70,-220]];
const track={name:'Bosco',msg:'Tornanti tra gli alberi, fango e un guado da passare piano.',
  pts:[[60,330,9],[-60,334,9,,'esse0'],...WIND([-60,334,9],[-300,300,14],-23,1.5),[-300,300,14,,'esse1'],[-392,226,19],[-424,120,20],[-424,10,12,,'mud1'],[-452,-90,9],[-540,-146,12],[-640,-160,20],[-716,-166,25],[-750,-204,26],[-730,-248,26],[-664,-262,24],[-604,-276,20],[-574,-318,17],[-578,-390,14,,'mud2'],[-584,-478,13],
    [-530,-556,19],[-430,-594,27],[-320,-576,31],[-236,-506,24],[-160,-446,12],[-70,-430,3],[-20,-430,1.4,,'ford'],[40,-432,3],[116,-436,6],[158,-458,9],[172,-508,12],[190,-580,14],[238,-624,14],[310,-636,14,,'mud3'],[396,-600,12],[446,-510,9,,'esse2'],...WIND([446,-510,9],[466,-300,9],-20,1.5),[466,-300,9,,'esse3'],
    [464,-216,10],[438,-170,11],[384,-158,12],[312,-156,12,,'mud4'],[258,-142,11],[234,-96,10],[232,-20,10],[236,60,9],[238,170,9,,'mud5'],[206,276,9],[140,322,9]],
  gravel:[[0,1e5]],mud:{mud1:26,mud2:22,mud3:22,mud4:24,mud5:28},wet:{ford:11},at:{hump1:['mud2',452],hump2:['mud2',524]},humps:['hump1','hump2'],warm:[30,900,1500,2200],
  natural(x,z){const e=Math.max(Math.abs(x)/880,Math.abs(z+10)/760),r=toLine(RIVER,x,z).d,lk=Math.hypot((x+80)/(172+34*gn(x/90,z/90)),(z+40)/(140+26*gn(z/80+4,x/80)));
    let H=15+fbm(x/300+2,z/300+5,3)*44+46*sst(.72,1.05,e+.2*gn(x/170,z/170+9));H=Math.max(H,4.5+2*gn(x/60,z/60));
    H=Math.min(H,-1.7+Math.max(0,r-6.5-2*gn(x/22,z/22))*.42);return Math.min(H,lk<1?-5+3.6*lk*lk*lk:-1.4+(lk-1)*46)},
  up:e=>.24*e+.006*e*e,down:e=>.24*e+(e/20)**2.4,
  rough:(H,x,z,k)=>H<.6?H:H+clamp((H-.6)/5)*k*(fbm(x/34+3,z/34+8,3)*6),
  look:{t1:'vec3(.036,.070,.014)',t2:'vec3(.105,.140,.030)',t3:'vec3(.150,.105,.048)',high:'g=mix(g,vec3(.10,.072,.036)*(.6+.7*n2.a),smoothstep(.48,.66,n1.b)*.55);',r1:'vec3(.070,.064,.054)',r2:'vec3(.25,.235,.20)',shore:'0.',steep:'.34,.46',
    g1:'vec3(.150,.098,.055)',g2:'vec3(.255,.180,.108)',peb:'vec3(.32,.27,.20)',amb:'vec3(.085,.10,.05)',w1:'vec3(.012,.040,.035)',w2:'vec3(.020,.062,.050)',w3:'vec3(.115,.115,.060)',foam:'.16',wave:'.42',dust:[.30,.225,.15]},
  road:2,tufts:900,obstacles:['boulder','hay','tyres','drumR','drumB']};
// ---------- what stands along the road ----------
track.scene=()=>{
const{TK,TR,along,cell,crown,everywhere,farLand,forest,ground,prng,road,settle,solid,take,warn}=K;
// a pile of logs beside the road, parallel to it
function logs(s,d){const p=road(s,d),y=ground(p.x,p.z),a=Math.atan2(p.tx,p.tz),M=cell(p.x,p.z).at(p.x,y,p.z,a);for(const[x,h]of[[-.75,.28],[-.2,.28],[.35,.28],[.9,.28],[-.47,.76],[.08,.76],[.62,.76],[-.2,1.24],[.35,1.24]]){M.tube([x,h,-2.6],[x,h,2.6],.28,.25,'#7a5a40',{p:7},8);for(const z of[-2.61,2.61])M.tube([x,h,z],[x,h,z*1.002],.24,.24,'#d2aa74',{},8)}M.T=null;
  for(let i=-2;i<=2;i++)solid(p.x+p.tx*i*1.1,p.z+p.tz*i*1.1,1.15);take(p.x,p.z,3.4);}
return{build(R){for(const k in TK.mud)warn(TR.pl[k]-52,1);warn(TR.pl.ford-75,1);warn(TR.pl.ford-75,-1);warn(TR.pl.esse0-55,1);warn(TR.pl.hump1-60,1);warn(TR.pl.esse2-55,1);
    // trunks piled on both sides of each bend of the first chicane
    for(let s=TR.pl.esse0+5,K=TR.K;s<TR.pl.esse1;s++)if(Math.abs(K[s])>1/90&&Math.abs(K[s])>=Math.abs(K[s-1])&&Math.abs(K[s])>Math.abs(K[s+1])){const g=K[s]>0?1:-1;logs(s,g*6.5);logs(s-4,-g*6.9);logs(s+4,-g*6.9)}
    // two cabins of dark wood near the lake
    settle(R,TR.N-560,TR.N-420,1,16,34,['#6b4a30','#7a5434'],['#4a3a2c','turf']);settle(R,330,470,1,15,30,['#6b4a30'],['turf']);
    logs(TR.pl.mud1+36,7.6);logs(TR.pl.mud3-34,-7.8);logs(TR.pl.mud5-40,7.7);logs(620,-8)},
  plant(){const R=prng(311),mix=(x,z)=>gn(x/110+3,z/110),tree=(R,x,z)=>{const m=mix(x,z)+(R()-.5)*.5;return m>.22?['oak',.8+R()*.4]:m>.02?['birch',.8+R()*.35]:['spruce',.72+R()*.62]};
    along(R,120,6.6,10,1,2,R=>['boulder',.35+R()*.5]);
    along(R,2300,6.7,17,1,1.55,(R,d,y,s,P)=>tree(R,P.x,P.z));along(R,2700,14,62,1.15,1.6,(R,d,y,s,P)=>tree(R,P.x,P.z));along(R,900,14,40,1.5,.8,R=>['bush',.7+R()*.8]);
    everywhere(R,7600,2.6,(R,y,x,z)=>{const[k,s]=tree(R,x,z);return[k,s*1.12]});forest()},
  far:()=>farLand((x,z,d)=>40+Math.min(1,d/900)*70+fbm(x/520,z/520,4)*150,(y,s,n)=>crown('#33491f','#56702f',.5+n*.9))}};
return track};
