/* Программа для компьютера: окно с консольной версией игры. Сама игра лежит рядом в папке game/ (её собирает tools/desktop.py)
   и отдаётся по адресу app://game/ — так работают сохранения, модули и видео, без интернета и без локального сервера.
   F11 / Alt+Enter — полный экран или окно, Alt+F4 — выход, F12 — консоль разработчика.
   Ключи запуска: --windowed (в окне), --integrated (не просить мощную видеокарту). Журнал ошибок: %APPDATA%/Bezdna/log.txt */
const {app,BrowserWindow,protocol,shell,ipcMain,powerSaveBlocker,Menu}=require('electron');
const fs=require('fs'),path=require('path'),{Readable}=require('stream');
const ROOT=path.join(__dirname,'game'),START='app://game/index.html?console=1&nocol';
const has=k=>process.argv.includes(k);
const MIME={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',mjs:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json; charset=utf-8',
  png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',svg:'image/svg+xml',ico:'image/x-icon',
  mp4:'video/mp4',webm:'video/webm',mp3:'audio/mpeg',m4a:'audio/mp4',ogg:'audio/ogg',wav:'audio/wav',woff2:'font/woff2',woff:'font/woff',glb:'model/gltf-binary',wasm:'application/wasm'};
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,stream:true,codeCache:true}}]);
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');           // заставка и музыка сразу со звуком
if(!has('--integrated'))app.commandLine.appendSwitch('force_high_performance_gpu');   // ноутбуки: дискретная видеокарта
let win=null,logf='';
function log(t){try{if(fs.existsSync(logf)&&fs.statSync(logf).size>1e6)fs.unlinkSync(logf);fs.appendFileSync(logf,new Date().toISOString()+' '+t+'\n')}catch(e){}}

async function serve(req){
  const no=s=>new Response('',{status:s});
  let f;
  try{const u=new URL(req.url);if(u.host!=='game')return no(404);f=path.normalize(path.join(ROOT,decodeURIComponent(u.pathname)))}catch(e){return no(400)}
  if(!f.startsWith(ROOT+path.sep))return no(403);
  let st;try{st=await fs.promises.stat(f)}catch(e){log('404 '+req.url);return no(404)}
  if(!st.isFile())return no(404);
  const H={'Content-Type':MIME[path.extname(f).slice(1).toLowerCase()]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
  let a=0,b=st.size-1,code=200;
  const r=/^bytes=(\d*)-(\d*)$/.exec(req.headers.get('range')||'');   // видео и звук перематываются кусками
  if(r&&(r[1]||r[2])){
    if(r[1]){a=+r[1];if(r[2])b=Math.min(b,+r[2])}else a=Math.max(0,st.size-+r[2]);
    if(a>b)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+st.size}});
    code=206;H['Content-Range']='bytes '+a+'-'+b+'/'+st.size;
  }
  H['Content-Length']=String(Math.max(0,b-a+1));
  if(req.method==='HEAD'||!st.size)return new Response(null,{status:code,headers:H});
  return new Response(Readable.toWeb(fs.createReadStream(f,{start:a,end:b})),{status:code,headers:H});
}

function open(){
  win=new BrowserWindow({width:1600,height:900,minWidth:1024,minHeight:600,fullscreen:!has('--windowed'),backgroundColor:'#0b100d',show:false,autoHideMenuBar:true,
    icon:path.join(__dirname,'icon.png'),title:'Бездна',
    webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,nodeIntegration:false,backgroundThrottling:false}});
  const wc=win.webContents;
  win.once('ready-to-show',()=>win.show());
  win.on('page-title-updated',e=>e.preventDefault());
  wc.on('before-input-event',(e,i)=>{
    if(i.type!=='keyDown')return;
    if(i.key==='F11'||(i.alt&&i.key==='Enter')){win.setFullScreen(!win.isFullScreen());e.preventDefault()}
    else if(i.key==='F12'){wc.toggleDevTools();e.preventDefault()}
  });
  wc.on('dom-ready',()=>wc.insertCSS('::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent}::-webkit-scrollbar-thumb{background:rgba(160,190,220,.28);border-radius:8px}').catch(()=>{}));
  wc.setWindowOpenHandler(({url})=>{if(/^https:/.test(url))shell.openExternal(url);return {action:'deny'}});
  wc.on('will-navigate',(e,url)=>{if(!url.startsWith('app://game/')){e.preventDefault();if(/^https:/.test(url))shell.openExternal(url)}});
  wc.on('console-message',e=>{if(e.level==='error')log('js '+e.message+' @'+e.sourceId+':'+e.lineNumber)});
  wc.on('render-process-gone',(e,d)=>{log('render '+d.reason);if(d.reason!=='clean-exit')wc.loadURL(START)});
  wc.loadURL(process.env.BEZDNA_URL||START);
}

if(!app.requestSingleInstanceLock())app.quit();
else{
  app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
  app.whenReady().then(()=>{
    logf=path.join(app.getPath('userData'),'log.txt');log('start '+app.getVersion()+' '+process.platform);
    Menu.setApplicationMenu(null);
    protocol.handle('app',serve);
    powerSaveBlocker.start('prevent-display-sleep');   // с геймпадом экран иначе гаснет
    ipcMain.on('quit',()=>app.quit());
    open();
  });
  app.on('child-process-gone',(e,d)=>log('child '+d.type+' '+d.reason));
  app.on('window-all-closed',()=>app.quit());
}
