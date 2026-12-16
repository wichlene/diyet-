// Uygulamanın fotoğraf tanıma akışını gerçek Chromium'da dener (telefon ortamı taklit edilir).
import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join } from 'path';
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript'};
const srv=createServer(async(q,r)=>{try{const p=join('www',decodeURIComponent(q.url.split('?')[0])==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));r.writeHead(200,{'content-type':types[extname(p)]||'application/octet-stream'});r.end(await readFile(p))}catch(e){r.writeHead(404);r.end()}}).listen(8080);
const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:393,height:852}});
pg.on('console',m=>console.log('[sayfa]',m.text()));
await pg.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,nativePromise:()=>Promise.reject(new Error('yok'))}});
await pg.goto('http://localhost:8080/');
for(const arg of process.argv.slice(2)){
  const menu=arg.includes('menu');const img=arg;
  const t0=Date.now();
  await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.click(menu?'#qMenu':'#qPlate');
  await pg.setInputFiles('#fGal',img);
  try{await pg.waitForSelector('#pAdd, [data-cand], #pRetry, #pAd',{timeout:300000})}catch(e){console.log('ZAMAN AŞIMI')}
  const names=await pg.$$eval('.fi',els=>els.map(e=>{const n=e.querySelector('[data-nm]');const t=n?n.value:(e.querySelector('b')||{}).textContent;const k=(e.querySelector('.kc')||{}).textContent||'';return t+' '+k}));
  console.log(`== ${img} (${((Date.now()-t0)/1000).toFixed(1)} sn):`, (await pg.textContent('.src').catch(()=>''))+' | '+names.join(', '), (await pg.textContent('#pane')).replace(/\s+/g,' ').slice(0,300));
  await pg.screenshot({path:`test/sonuc-${img.split('/').pop()}.png`});
  await pg.click('#closeAdd');
}
await b.close(); srv.close();
