import {defineConfig} from 'vite';
import fs from 'node:fs';
import path from 'node:path';
/* src/main.js pulls the files of src/parts in where it says so, for example: / *GAMES* /  -> src/parts/games.js */
const parts={EM:'em',ENGINE:'engine',PERF:'perf',BOARD:'board',ONLINE:'online',GAMES:'games',GAMES2:'games2',GAMES3:'games3',GAMES4:'games4',VICTORY:'victory'};
const dir=path.resolve(import.meta.dirname,'src/parts');
const join_={name:'join-parts',enforce:'pre',
 transform(code,id){if(!id.replaceAll('\\','/').endsWith('/src/main.js'))return;for(const f of Object.values(parts))this.addWatchFile(path.join(dir,f+'.js'));
  return{code:code.replace(/\/\*([A-Z0-9]+)\*\//g,(all,k)=>parts[k]?fs.readFileSync(path.join(dir,parts[k]+'.js'),'utf8'):all),map:null}},
 handleHotUpdate({file,server}){if(file.replaceAll('\\','/').includes('/src/')){server.moduleGraph.invalidateAll();server.ws.send({type:'full-reload'});return[]}}};
/* base './' lets the same build work on any address, GitHub Pages sub-folders included */
export default defineConfig({base:'./',plugins:[join_],build:{target:'es2022',chunkSizeWarningLimit:2500}});
