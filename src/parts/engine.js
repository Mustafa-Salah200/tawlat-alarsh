/* ---------- chess engine: full rules. Squares 0..63, row 0 far side, row 7 near you. white=+ (you), black=- ---------- */
function CE(){
 const P=1,N=2,B=3,R=4,Q=5,K=6,VAL=[0,100,320,330,500,900,20000];
 const KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],DG=[[1,1],[1,-1],[-1,1],[-1,-1]],OR=[[1,0],[-1,0],[0,1],[0,-1]],AL=[...OR,...DG];
 const start=()=>({b:[-R,-N,-B,-Q,-K,-B,-N,-R,...Array(8).fill(-P),...Array(32).fill(0),...Array(8).fill(P),R,N,B,Q,K,B,N,R],t:1,c:15,e:-1,h:0});
 const copy=s=>({b:s.b.slice(),t:s.t,c:s.c,e:s.e,h:s.h});
 function hit(b,q,by){const r=q>>3,f=q&7;
  let x=r+by;if(x>=0&&x<8){if(f>0&&b[x*8+f-1]===by*P)return true;if(f<7&&b[x*8+f+1]===by*P)return true}
  for(const [a,c] of KN){const y=r+a,z=f+c;if(y>=0&&y<8&&z>=0&&z<8&&b[y*8+z]===by*N)return true}
  for(let i=0;i<8;i++){const [a,c]=AL[i];let y=r+a,z=f+c,n=1;while(y>=0&&y<8&&z>=0&&z<8){const p=b[y*8+z];if(p){if(p*by>0){const k=p*by;if(k===Q||(k===K&&n===1)||(i<4?k===R:k===B))return true}break}y+=a;z+=c;n++}}
  return false}
 /* a move is {f,t,p:promotion,k:'c' castle | 'e' en passant | 'd' double step} */
 function gen(s,caps){const {b,t}=s,o=[];
  for(let q=0;q<64;q++){const p=b[q]*t;if(p<=0)continue;const r=q>>3,f=q&7,add=(d,k)=>o.push({f:q,t:d,p:0,k});
   if(p===P){const up=(d,k)=>{if((d>>3)===(t>0?0:7))for(const z of caps?[Q]:[Q,R,B,N])o.push({f:q,t:d,p:z,k});else o.push({f:q,t:d,p:0,k})};
    const d=q-8*t;if(!b[d]){if(!caps||(d>>3)===(t>0?0:7))up(d);if(!caps&&r===(t>0?6:1)&&!b[d-8*t])add(d-8*t,'d')}
    for(const c of[-1,1]){if(f+c<0||f+c>7)continue;const x=d+c;if(b[x]*t<0)up(x);else if(x===s.e)add(x,'e')}}
   else if(p===N||p===K){for(const [a,c] of p===N?KN:AL){const y=r+a,z=f+c;if(y<0||y>7||z<0||z>7)continue;const x=y*8+z;if(b[x]*t<0||(!b[x]&&!caps))add(x)}
    if(p===K&&!caps){const h=t>0?56:0,w=t>0?s.c&3:(s.c>>2)&3;if(q===h+4&&w&&!hit(b,q,-t)){if(w&1&&!b[h+5]&&!b[h+6]&&b[h+7]===t*R&&!hit(b,h+5,-t)&&!hit(b,h+6,-t))add(h+6,'c');if(w&2&&!b[h+3]&&!b[h+2]&&!b[h+1]&&b[h]===t*R&&!hit(b,h+3,-t)&&!hit(b,h+2,-t))add(h+2,'c')}}}
   else for(const [a,c] of p===B?DG:p===R?OR:AL){let y=r+a,z=f+c;while(y>=0&&y<8&&z>=0&&z<8){const x=y*8+z;if(b[x]){if(b[x]*t<0)add(x);break}if(!caps)add(x);y+=a;z+=c}}}
  return o}
 function mk(s,m){const {b,t}=s,u={m,cap:b[m.t],p:b[m.f],c:s.c,e:s.e,h:s.h};b[m.t]=m.p?m.p*t:b[m.f];b[m.f]=0;s.e=-1;
  if(m.k==='e'){u.cap=b[m.t+8*t];b[m.t+8*t]=0}else if(m.k==='d')s.e=m.f-8*t;else if(m.k==='c'){const h=m.t>m.f;b[h?m.t+1:m.t-2]=0;b[h?m.t-1:m.t+1]=t*R}
  for(const q of[m.f,m.t]){if(q===60)s.c&=~3;if(q===63)s.c&=~1;if(q===56)s.c&=~2;if(q===4)s.c&=~12;if(q===7)s.c&=~4;if(q===0)s.c&=~8}
  s.h=u.cap||abs1(u.p)===P?0:s.h+1;s.t=-t;return u}
 const abs1=x=>x<0?-x:x;
 function un(s,u){const m=u.m,{b}=s;s.t=-s.t;const t=s.t;b[m.f]=u.p;b[m.t]=u.cap;if(m.k==='e'){b[m.t]=0;b[m.t+8*t]=u.cap}else if(m.k==='c'){const h=m.t>m.f;b[h?m.t-1:m.t+1]=0;b[h?m.t+1:m.t-2]=t*R}s.c=u.c;s.e=u.e;s.h=u.h}
 const check=(s,t=s.t)=>hit(s.b,s.b.indexOf(t*K),-t);
 const legal=s=>gen(s).filter(m=>{const u=mk(s,m),ok=!check(s,-s.t);un(s,u);return ok});
 const perft=(s,d)=>{if(!d)return 1;let n=0;for(const m of gen(s)){const u=mk(s,m);if(!check(s,-s.t))n+=perft(s,d-1);un(s,u)}return n};
 const keyOf=s=>s.b.join()+s.t+'/'+s.c+'/'+s.e;
 function bare(b){const l=b.map((p,q)=>[abs1(p),((q>>3)+q)&1]).filter(x=>x[0]&&x[0]!==K);return!l.length||(l.length===1&&(l[0][0]===N||l[0][0]===B))||(l.every(x=>x[0]===B)&&new Set(l.map(x=>x[1])).size===1)}
 /* '' while the game goes on */
 function state(s,hist=[]){if(!legal(s).length)return check(s)?'mate':'stale';if(s.h>=100)return 'fifty';if(bare(s.b))return 'bare';const k=keyOf(s);if(hist.filter(x=>x===k).length>=3)return 'three';return ''}
 const cen=[0,1,2,3,3,2,1,0];
 function evalS(s){const {b}=s;let v=0,mat=0;for(let q=0;q<64;q++){const p=abs1(b[q]);if(p&&p<K&&p>1)mat+=VAL[p]}const endg=mat<2600;
  for(let q=0;q<64;q++){const x=b[q];if(!x)continue;const t=x>0?1:-1,p=x*t,r=t>0?7-(q>>3):q>>3,f=q&7,c=cen[f]+cen[q>>3];let w=VAL[p];
   if(p===P){w+=r*r*(endg?3:1.2)+(f>1&&f<6?r*5:0);for(const d of[-1,1])if(f+d>=0&&f+d<8&&b[q+8*t+d]===x)w+=8;for(let y=(q>>3)+t;y>=0&&y<8;y+=t)if(b[y*8+f]===x)w-=12}
   else if(p===N)w+=c*9-(r===0?14:0);else if(p===B)w+=c*5-(r===0?12:0);else if(p===R)w+=(r===6?22:0)+(f>2&&f<5?8:0);else if(p===Q)w+=c*2;
   else if(p===K)w+=endg?c*11:(r===0?(f===6||f===2?38:f===4?6:f===3||f===5?-12:18):-r*26);
   v+=w*t}
  return v*s.t+8}
 let end=0,nodes=0;const stop={};
 const ord=(s,l,h)=>{for(const m of l){const c=m.k==='e'?P:abs1(s.b[m.t]);m.o=(h&&h.f===m.f&&h.t===m.t&&h.p===m.p?1e6:0)+(c?1e4+VAL[c]*10-VAL[abs1(s.b[m.f])]:0)+(m.p?9000+m.p:0)+cen[m.t&7]+cen[m.t>>3]}return l.sort((a,b)=>b.o-a.o)};
 function qs(s,a,z,d){if((++nodes&1023)===0&&Date.now()>end)throw stop;const v=evalS(s);if(v>=z||d<=0)return v;if(v>a)a=v;let best=v;for(const m of ord(s,gen(s,1))){const u=mk(s,m);if(check(s,-s.t)){un(s,u);continue}let w;try{w=-qs(s,-z,-a,d-1)}finally{un(s,u)}if(w>best)best=w;if(w>a)a=w;if(a>=z)break}return best}
 function ab(s,d,a,z,ply){if((++nodes&1023)===0&&Date.now()>end)throw stop;const ch=check(s);if(ch)d++;if(d<=0)return qs(s,a,z,6);if(s.h>=100)return 0;let best=-1e6,any=0;
  for(const m of ord(s,gen(s))){const u=mk(s,m);if(check(s,-s.t)){un(s,u);continue}any=1;let v;try{v=-ab(s,d-1,-z,-a,ply+1)}finally{un(s,u)}if(v>best)best=v;if(v>a)a=v;if(a>=z)break}
  return any?best:ch?-30000+ply:0}
 /* level 0 easy, 1 medium, 2 hard */
 function best(s0,lv,hist=[]){const s=copy(s0),noise=[90,18,0][lv],maxD=[1,3,20][lv];end=Date.now()+[600,1500,1700][lv];let l=ord(s,legal(s)),pick=l[0];const val=m=>{const k=()=>keyOf(s);return hist.filter(x=>x===k()).length>=2};
  for(let d=1;d<=maxD;d++){let a=-1e6,cur=null,sc=[];try{for(const m of l){const u=mk(s,m);let v;try{v=val(m)?0:-ab(s,d-1,-1e6,noise?1e6:-a,1)}finally{un(s,u)}v+=noise?(Math.random()-.5)*2*noise:0;sc.push([v,m]);if(v>a){a=v;cur=m}}}catch(e){if(e!==stop)throw e;if(cur&&d>1&&sc.length>1)pick=cur;break}
   pick=cur;l=sc.sort((x,y)=>y[0]-x[0]).map(x=>x[1]);if(a>29000)break}
  return pick}
 return{start,copy,gen,mk,un,legal,check,perft,state,best,keyOf}}
