const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const docs=path.join(__dirname,'../docs'),read=f=>fs.readFileSync(path.join(docs,f),'utf8');
function boot(reduced=false){
 const handlers={},wHandlers={},timers=[],frames=[],nodes={};
 for(const id of ['urara-splash','app-shell','urara-splash-dots','urara-splash-error','urara-splash-retry']){
  const attrs=new Map(),listeners={},classes=new Set();
  nodes[id]={attrs,listeners,classes,hidden:id==='urara-splash-error',setAttribute:(k,v)=>attrs.set(k,v),removeAttribute:k=>attrs.delete(k),classList:{add:k=>classes.add(k)},addEventListener:(k,f)=>listeners[k]=f};
 }
 nodes['app-shell'].attrs.set('inert','');let reloads=0;
 const window={addEventListener:(n,f)=>wHandlers[n]=f,removeEventListener:n=>delete wHandlers[n],matchMedia:()=>({matches:reduced}),requestAnimationFrame:f=>frames.push(f)};
 vm.runInNewContext(read('splash.js'),{window,document:{getElementById:id=>nodes[id],addEventListener:(n,f)=>handlers[n]=f},location:{reload:()=>reloads++},setTimeout:(f,ms)=>{timers.push({f,ms});return timers.length},clearTimeout:()=>{}});
 return {window,nodes,handlers,wHandlers,timers,frames,reloads:()=>reloads};
}
test('fast startup gives artwork a rendering opportunity before crossfade, without a fixed hold',async()=>{
 const {window,nodes,handlers,timers,frames}=boot();
 const flush=()=>new Promise(resolve=>setImmediate(resolve));
 assert.equal(timers.length,0);assert.ok(nodes['app-shell'].attrs.has('inert'));
 window.URARA_SPLASH.ready();await flush();
 assert.ok(nodes['urara-splash'].classes.has('is-loaded'));assert.ok(!nodes['urara-splash'].classes.has('is-ready'));assert.equal(frames.length,1);
 handlers.DOMContentLoaded();assert.ok(nodes['urara-splash-error'].hidden);
 frames.shift()();assert.equal(frames.length,1);assert.ok(!nodes['urara-splash'].classes.has('is-ready'));
 frames.shift()();await flush();
 assert.ok(!nodes['app-shell'].attrs.has('inert'));assert.ok(nodes['urara-splash'].classes.has('is-ready'));assert.equal(nodes['urara-splash'].attrs.get('aria-hidden'),'true');assert.equal(timers.at(-1).ms,380);
 nodes['urara-splash'].listeners.transitionend({target:nodes['urara-splash'],propertyName:'opacity'});assert.ok(nodes['urara-splash'].hidden);
 const count=timers.length;window.URARA_SPLASH.ready();assert.equal(timers.length,count);
});
test('stalled artwork or throttled rendering fails open instead of trapping the app',()=>{
 const {window,nodes,timers}=boot();window.URARA_SPLASH.ready();assert.equal(timers[0].ms,700);timers[0].f();assert.ok(!nodes['app-shell'].attrs.has('inert'));assert.ok(nodes['urara-splash'].classes.has('is-ready'));
});
test('splash reduced motion skips fade cleanup; no forced display time',()=>{const {window,nodes,timers}=boot(true);window.URARA_SPLASH.ready();assert.ok(nodes['urara-splash'].hidden);assert.equal(timers.length,0)});
test('splash initialization failure offers retry without storage changes or infinite spinner',()=>{
 const {nodes,handlers,wHandlers,reloads}=boot();wHandlers.error({target:{tagName:'IMG'}});assert.ok(nodes['urara-splash-error'].hidden);
 wHandlers.error({target:{tagName:'SCRIPT'}});assert.equal(nodes['urara-splash-error'].hidden,false);assert.ok(nodes['urara-splash-dots'].hidden);nodes['urara-splash-retry'].listeners.click();assert.equal(reloads(),1);handlers.DOMContentLoaded();assert.equal(nodes['urara-splash-error'].hidden,false);
 const missing=boot();missing.handlers.DOMContentLoaded();assert.equal(missing.nodes['urara-splash-error'].hidden,false);
});
test('splash resources are separate, responsive, and cached; app init retains script ordering',()=>{
 const html=read('index.html'),css=read('splash.css'),app=read('app.js'),sw=read('sw.js'),m=JSON.parse(read('manifest.webmanifest'));
 const cache=vm.runInNewContext(sw+'\nASSETS',{self:{addEventListener:()=>{}}});
 for(const f of ['splash.js','splash.css','urara-splash-top.svg','urara-splash-bottom.svg','urara-splash-lockup.svg']){assert.ok(cache.includes('./'+f),f);assert.ok(html.includes(f),f);assert.ok(fs.statSync(path.join(docs,f)).size>0)}
 const scripts=[...html.matchAll(/<script src="([^"]+)"( defer)?><\/script>/g)];assert.equal(scripts[0][1],'splash.js');assert.ok(html.indexOf('id="app-shell"')<html.indexOf('src="splash.js"'));assert.ok(scripts.slice(1).every(x=>x[2]));assert.equal(scripts.at(-1)[1],'app.js');assert.equal(scripts.at(-2)[1],'examples-ko-next.js');
 assert.match(app,/render\(\);window\.URARA_SPLASH\?\.ready\(\)/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/orientation:landscape/);assert.match(css,/nth-child\(3\)/);assert.match(html,/alt="うらら URARA"/);assert.match(html,/id="app-shell" inert/);assert.equal(m.id,'./');assert.equal(m.start_url,'./');
});
