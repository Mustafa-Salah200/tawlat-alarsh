/* ---------- playing with a friend: both phones run the same game, only choices travel ---------- */
const NAME_RX=/[^\p{L}\p{N} ]/gu,cleanN=s=>String(s??'').replace(NAME_RX,'').trim().slice(0,14);
/* a shared dice: same seed on both sides, same rolls */
const dice=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let gr=Math.random;const gpick=a=>a[gr()*a.length|0],gmix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=gr()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ON={on:false,seat:0,st:'off',code:'',link:null,peer:null,q:[],w:null,r:0,first:0,again:[0,0],lost:0,night:0,job:0,pend:null,err:''};
const opponentSays=(...ks)=>new Promise(r=>{const i=ON.q.findIndex(m=>m.r===ON.r&&ks.includes(m.k));if(i>=0)return r(ON.q.splice(i,1)[0]);ON.w={ks,r}});
/* a choice of mine that the friend has to see */
const tell=(k,v)=>{if(ON.on&&ON.st==='play')ON.link.send({k,v,r:ON.r})};
const profile=()=>({n:cleanN(S.name)||CH[S.me].n,c:S.me,f:S.fit?.[CH[S.me].id]||0,w:S.wp});
const okProfile=p=>({n:cleanN(p?.n)||'صاحبك',c:CH[p?.c]?p.c:0,f:[0,1,2].includes(p?.f)?p.f:0,w:WP[p?.w]?p.w:0});
const inside=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
function onMsg(m){if(!m||typeof m!=='object')return;const v=m.v;
 if(m.k==='hello'){if(ON.st==='play'||ON.st==='lobby'){if(ON.peer?.sid!==v?.sid){/* the friend came back with a fresh page */ON.q=[];ON.w=null}}const fresh_=ON.peer?.sid!==v?.sid;ON.peer={...okProfile(v),sid:String(v?.sid||'')};ON.err='';if(fresh_){ON.link.send({k:'hello',v:{...profile(),sid:ON.link.sid}});ON.st='lobby';ON.again=[0,0];TN=null;meet()}else if(ON.st!=='play')meet();paintHome();return}
 if(!ON.peer)return;
 if(m.k==='bye'){ON.st=ON.host?'wait':'off';const n=ON.peer.n;ON.peer=null;ON.err=n+' طلع من الغرفة';if(!ON.host)leave(1);else{TN=null;goHome()}return}
 if(m.k==='emo'){if(EM.some(e=>e.id===v)&&op&&!op.act&&!cine){if(over)calmDown(op);emote(op,v)}return}
 if(m.k==='again'){ON.again[1]=1;againNote();if(ON.host&&ON.again[0])nextStart();return}
 if(m.k==='start'){if(!ON.host)startRound(v);return}
 if(m.k==='ap'){if(m.r===ON.r&&AW&&Number.isFinite(v?.p)&&v.n===AW.n){AW.his=cl(v.p,0,999);if(!ON.host&&Number.isFinite(v.a))AW.ref=-cl(v.a,-1,1)}return}
 if(!Number.isInteger(m.r)||m.r<ON.r)return;if(ON.w&&m.r===ON.r&&ON.w.ks.includes(m.k)){const w=ON.w;ON.w=null;w.r(m)}else if(ON.q.length<200)ON.q.push(m)}
/* seat the friend across the table */
async function meet(){const j=++ON.job;gid++;await cast();if(j!==ON.job)return;fresh(1);if(!HOME)goHome();emote(op,'clap');paintHome()}
async function hostStart(g,night){const l=night?gmixR(TNP).slice(0,5):null;ON.first^=1;ON.night=night?1:0;const v={g:l?l[0]:g,l,i:0,w:[0,0],lives:S.lives===3?3:1,ar:S.arena,seed:Math.random()*2**31|0,first:ON.first,r:ON.r+1};ON.link.send({k:'start',v});startRound(v)}
const gmixR=a=>{const o=gr;gr=Math.random;const r=gmix(a);gr=o;return r};
function nextStart(){ON.first^=1;if(ON.night&&!TN)return hostStart(0,1);const v={g:TN?TN.l[TN.i]:S.game,l:TN?.l||null,i:TN?.i||0,w:TN?.w||[0,0],rr:TN?.r||null,lives:S.lives===3?3:1,ar:S.arena,seed:Math.random()*2**31|0,first:ON.first,r:ON.r+1};ON.link.send({k:'start',v});startRound(v)}
async function startRound(v){if(!v||!GM.some(g=>g.id===v.g)||!inside(v.ar,AR.length)||!Number.isInteger(v.r))return;const j=++ON.job,first=ON.st!=='play';ON.st='play';ON.r=v.r;ON.w=null;ON.q=ON.q.filter(m=>m.r>=v.r);ON.again=[0,0];ON.first=v.first?1:0;S.game=v.g;S.lives=v.lives===3?3:1;gr=dice(v.seed|0);const mine=ON.host;
 if(Array.isArray(v.l)&&v.l.every(g=>GM.some(q=>q.id===g))){if(!TN||!v.i)TN={l:v.l.slice(0,30),i:v.i|0,w:mine?[...v.w]:[v.w[1]|0,v.w[0]|0]};ON.night=1}else{TN=null;ON.night=0}
 gid++;busy=true;act('');tip('');leaveHome();close_();if(v.ar!==S.arena){stat('بنجهّز الساحة…');try{await setRoom(v.ar)}catch{}if(j!==ON.job)return;await cast();if(j!==ON.job)return}save();
 if(first||needIntro){const id=++gid;await intro();if(id!==gid||j!==ON.job)return}fresh();boom(gn(S.game))}
function askAgain(){if(ON.again[0])return;ON.again[0]=1;ON.link.send({k:'again'});againNote();if(ON.host&&ON.again[1])nextStart()}
function againNote(){if(!over||HOME)return;tip(ON.again[0]?opName+' لسه ما ضغط…':opName+' جاهز ومستنّيك')}
const newCode=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',u=crypto.getRandomValues(new Uint8Array(6));return[...u].map(x=>a[x%a.length]).join('')};
const roomLink=()=>location.origin+location.pathname+'#r='+ON.code;
async function joinRoom(code,host){if(!NETMOD)return;code=String(code).toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);if(code.length!==6){ON.err='الكود 6 حروف وأرقام';return paintHome()}leave(1);ON.code=code;ON.host=host;ON.seat=host?0:1;ON.on=true;ON.st='wait';ON.err='';ON.r=0;ON.q=[];ON.peer=null;ON.first=1;ON.night=0;TN=null;gid++;fresh(1);paintHome();
 const hi=l=>l.send({k:'hello',v:{...profile(),sid:l.sid}});
 try{const l=await NETMOD.connect(code,host,{message:onMsg,state(s){ON.net=s;netNote()}});if(ON.code!==code||!ON.on)return l.close();ON.link=l;hi(l)}catch(e){console.warn(e);if(ON.code!==code)return;leave(1);ON.err='ما قدرنا نتصل. شيّك النت وجرّب تاني'}paintHome()}
function leave(quiet){if(ON.link){if(!quiet)ON.link.send({k:'bye'},1);const l=ON.link;setTimeout(()=>l.close(),quiet?0:600)}ON.link=null;const was=ON.on;ON.on=false;ON.st='off';ON.code='';ON.peer=null;ON.w=null;ON.q=[];ON.job++;gr=Math.random;TN=null;netNote();if(location.hash.startsWith('#r='))history.replaceState(null,'',location.pathname+location.search);if(was&&me){gid++;cast().then(()=>{if(!ON.on){fresh(1);goHome()}})}}
function netNote(){const e=$('net'),s=!ON.on||ON.st!=='play'?'':ON.net==='down'?'النت عندك فصل، بنحاول نرجّعه…':ON.net==='away'?opName+' النت عنده فصل، بنستنّاه…':'';e.textContent=s;e.hidden=!s}

/* ---------- the opening screen: everything on one page, the warriors alive behind it ---------- */
let HOME=false,hv=0,pickd=S.game,showT=3,playing=false;
function goHome(){HOME=true;document.body.classList.add('home');close_();paintHome()}
function leaveHome(){HOME=false;document.body.classList.remove('home');shot='';snap=0}
$('s-game').onclick=()=>{if(ON.on&&ON.st==='play'&&!ON.host&&over){}goHome()};
const tiles=()=>`<button class="hn ${pickd==='night'?'on':''}" id="g-night"><b>ليلة التحدي</b><small>5 ألعاب ورا بعض، والفايز ياخد التاج</small></button><div class="hg">${GM.map(g=>`<button class="${g.id===pickd?'on':''}" id="g-${g.id}"><svg viewBox="0 0 32 32" aria-hidden="true">${GI[g.id]}</svg>${g.s||g.n}</button>`).join('')}</div>`;
const segs=(id,l,cur,lab)=>`<div class="seg" role="group" aria-label="${lab}">${l.map(([v,t])=>`<button id="${id}${v}" class="${v===cur?'on':''}">${t}</button>`).join('')}</div>`;
const chips=()=>`<div class="hc"><button id="h-arena"><small>الساحة</small>${AR[S.arena].n}</button><button id="h-char"><small>محاربك</small>${CH[S.me].n}</button><button id="h-rules"><small>كيف تتلعب</small>القوانين</button></div>`;
function paintHome(){if(!HOME)return;const lv=segs('lv',LV.map((l,i)=>[i,l]),S.lv,'مستوى الخصم'),li=segs('li',[[1,'غلطة واحدة'],[3,'3 أرواح']],S.lives===3?3:1,'عدد الأرواح'),mind=['qa','sym'].includes(pickd),go=t=>`<button class="go" id="play">${t}</button>`,back=playing&&!over&&(!ON.on||ON.st==='play')?'<button class="lnk" id="h-back">ارجع للجولة الشغّالة</button>':'';let b;
 if(!S.net){b=tiles()+`<div class="ho">${pickd==='cups'?'':lv}${mind?li:''}</div>`+chips()+go('ابدأ')+back}
 else if(!NETMOD)b='<p class="hp">اللعب مع أصحابك بيشتغل في النسخة البترفعها على رابطك إنت.</p>'+back;
 else if(ON.st==='off')b=`${ON.err?`<p class="hp warn">${ON.err}</p>`:''}<label class="hl" for="h-name">اسمك في اللعبة<input id="h-name" maxlength="14" autocomplete="nickname" value="${cleanN(S.name)}" placeholder="${CH[S.me].n}"></label><button class="go" id="h-host">إنشاء غرفة</button><div class="hor">أو ادخل غرفة صاحبك بالكود</div><div class="hj"><input id="h-code" maxlength="6" dir="ltr" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-label="كود الغرفة" placeholder="الكود"><button id="h-join">دخول غرفة</button></div>${chips()}`;
 else if(ON.st==='wait')b=`${ON.err?`<p class="hp warn">${ON.err}</p>`:''}<p class="hp">${ON.host?'أرسل الكود ولا الرابط لصاحبك':'بندخّلك الغرفة…'}</p><div class="code" dir="ltr">${ON.code}</div>${ON.host?'<button class="go" id="h-share">شارك الرابط</button>':''}<p class="hp soft" role="status">${ON.host?'مستنّين صاحبك يدخل…':'لو طوّلت، اتأكد إن صاحبك فاتح الغرفة.'}</p><button class="lnk" id="h-leave">إلغاء</button>`;
 else if(ON.host)b=`<p class="hp ok">${ON.peer?.n||''} معاك في الغرفة</p>`+tiles()+(mind?`<div class="ho">${li}</div>`:'')+chips()+go('ابدأ مع '+(ON.peer?.n||'صاحبك'))+back+'<button class="lnk" id="h-leave">اطلع من الغرفة</button>';
 else b=`<p class="hp ok">إنت و${ON.peer?.n||''} في نفس الغرفة</p><p class="hp">${ON.peer?.n||''} بيختار اللعبة، وبتبدأ عندك براها.</p>${chips()}${back}<button class="lnk" id="h-leave">اطلع من الغرفة</button>`;
 $('hb').innerHTML=segs('m',[[0,'ضد الكمبيوتر'],[1,'مع صاحبك أونلاين']],S.net?1:0,'طريقة اللعب')+b;$('h-cups').textContent=S.cups+' كأس';
 const on_=(id,f)=>{const e=$(id);if(e)e.onclick=()=>{au();f(e)}};for(const v of[0,1])on_('m'+v,()=>{if(!v&&ON.on)leave();S.net=v;ON.err='';save();paintHome()});
 on_('g-night',()=>{pickd='night';paintHome()});GM.forEach(g=>on_('g-'+g.id,()=>{pickd=g.id;paintHome()}));for(const v of[0,1,2])on_('lv'+v,()=>{S.lv=v;save();paintHome()});for(const v of[1,3])on_('li'+v,()=>{S.lives=v;save();paintHome()});
 on_('h-arena',arenaSheet);on_('h-char',()=>{charSheet();fitPics()});on_('h-rules',()=>rulesSheet(pickd));on_('h-back',leaveHome);on_('h-leave',()=>leave());
 on_('h-host',()=>{S.name=cleanN($('h-name').value);save();joinRoom(newCode(),true)});const jn=()=>{S.name=cleanN($('h-name').value);save();joinRoom($('h-code').value,false)};on_('h-join',jn);const hc=$('h-code');if(hc)hc.onkeydown=e=>{if(e.key==='Enter')jn()};
 on_('h-share',async e=>{const d={title:'طاولة العرش',text:`تعال العب معاي في طاولة العرش. كود الغرفة ${ON.code}`,url:roomLink()};try{if(navigator.share)return await navigator.share(d);await navigator.clipboard.writeText(d.url);e.textContent='اتنسخ الرابط'}catch(x){if(x.name!=='AbortError')prompt('انسخ الرابط',d.url)}});
 on_('play',async()=>{const night=pickd==='night';if(ON.on)return hostStart(pickd,night);TN=null;leaveHome();if(night)return tnStart();S.game=pickd;save();if(needIntro){const id=++gid;await intro();if(id!==gid)return}fresh();later(.5,()=>{if(!op.act&&!busy)emote(op,'mock')})})}
function rulesSheet(g){sheet(g==='night'?'ليلة التحدي':gn(g),g==='night'?'<p>5 ألعاب عشوائية ورا بعض. البيكسب أكترها بيلبس التاج، ولو اتعادلتوا بتحسموها بحجر ورقة مقص.</p>':RULES[g])}
/* while nobody is playing, the two at the table keep teasing each other */
const calmDown=w=>{w.fc=null;w.add={};w.act=null};
function idleShow(k){if(!(HOME||over)||cine||!me)return;if(HOME&&!over&&playing)return;if((showT-=k)>0)return;showT=rnd(2.6,5.5);const w=rnd()<.5?me:op;if(w.em||w.act)return;calmDown(w);emote(w,pick(['laugh','smirk','come','dust','yawn','nono','thumb','clap','dance','cool','mock','angry','cry','heart']),0)}
