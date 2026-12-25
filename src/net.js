/* The wire between two friends. No server of your own is needed: messages pass through free public MQTT
   relays, encrypted with a key made from the room code. All relays are used at once, so one being down is fine.
   To use your own relay, set VITE_RELAYS in .env (comma separated wss:// addresses). */
import mqtt from 'mqtt';
const RELAYS=(import.meta.env.VITE_RELAYS||'wss://broker.emqx.io:8084/mqtt,wss://broker.hivemq.com:8884/mqtt,wss://test.mosquitto.org:8081/mqtt').split(',').map(s=>s.trim()).filter(Boolean);
const enc=new TextEncoder(),dec=new TextDecoder(),rid=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
async function keys(code){const base=await crypto.subtle.importKey('raw',enc.encode('throne:'+code),'PBKDF2',false,['deriveBits','deriveKey']),o=s=>({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(s),iterations:120000});
 const key=await crypto.subtle.deriveKey(o('throne-key'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']),bits=new Uint8Array(await crypto.subtle.deriveBits(o('throne-topic'),base,128));
 return{key,topic:'tawlat-alarsh/'+[...bits].map(x=>x.toString(16).padStart(2,'0')).join('')}}

export async function connect(code,host,on){
 const {key,topic}=await keys(code),mine=topic+(host?'/h':'/g'),theirs=topic+(host?'/g':'/h'),sid=rid();
 let out=[],seq=0,epoch=0,peer=null,peerE=-1,got=0,held=new Map(),seen=0,closed=false,state='',lastTx=0;
 const say=s=>{if(s!==state){state=s;on.state?.(s)}};
 const clients=RELAYS.map(url=>mqtt.connect(url,{clientId:'throne_'+rid(),clean:true,reconnectPeriod:2000,connectTimeout:9000,keepalive:30}));
 const post=async o=>{lastTx=Date.now();const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o)))),b=new Uint8Array(12+c.length);b.set(iv);b.set(c,12);for(const cl of clients)if(cl.connected)cl.publish(mine,b,{qos:0})};
 /* every packet says what we have already received, so the friend knows what to repeat */
 const pack=x=>({s:sid,e:epoch,a:got,p:peer,q:peerE,...x});
 const flush=()=>{const t=Date.now();let any=0;for(const m of out)if(t-m.t>1100){m.t=t;any=1;post(pack({n:m.n,m:m.m}))}if(!any&&t-lastTx>2400)post(pack({}))};
 const take=o=>{if(closed||!o||typeof o.s!=='string'||o.s===sid)return;const t=Date.now();
  if(o.s!==peer){if(peer&&t-seen<9000)return;/* someone new sat down: start numbering again */peer=o.s;peerE=o.e;got=0;held.clear();out=[];seq=0;epoch++}
  else if(o.e!==peerE){if(o.e<peerE)return;peerE=o.e;got=0;held.clear()}
  seen=t;say('up');if(o.p===sid&&o.q===epoch&&Number.isInteger(o.a))out=out.filter(m=>m.n>o.a);
  if(o.f)return on.message(o.f);if(!Number.isInteger(o.n))return;if(o.n>got&&o.n<got+500)held.set(o.n,o.m);while(held.has(got+1)){got++;const m=held.get(got);held.delete(got);on.message(m);if(m?.k==='bye'){peer=null;seen=0;got=0;peerE=-1;held.clear();break}}
  if(peer)setTimeout(()=>!closed&&post(pack({})),40)};
 await new Promise((ok,no)=>{let live=0;const late=setTimeout(()=>{if(!live){closed=true;clients.forEach(c=>c.end(true));no(Error('no relay answered'))}},14000);
  for(const c of clients){c.on('connect',()=>c.subscribe(theirs,{qos:0},e=>{if(e)return;if(!live){live=1;clearTimeout(late);ok()}}));c.on('error',()=>{});
   c.on('message',async(_,b)=>{try{take(JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12)))))}catch{/* not ours */}})}});
 const beat=setInterval(()=>{if(!clients.some(c=>c.connected))say('down');else if(peer&&Date.now()-seen>8000)say('away');else say('up');flush()},400);
 return{sid,get state(){return state},send(m){const x={n:++seq,m,t:Date.now()};out.push(x);post(pack({n:x.n,m}))},fast(m){post(pack({f:m}))},close(){closed=true;clearInterval(beat);clients.forEach(c=>c.end())}}}
