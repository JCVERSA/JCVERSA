import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
const url=process.argv[2]??'http://127.0.0.1:8091/laptop-banner.html';
const out=process.argv[3]??'anatomy-renders/laptop-frames';
const seconds=Number(process.argv[4]??8),fps=15,port=9334;
mkdirSync(out,{recursive:true});
const chrome=spawn('/usr/bin/google-chrome',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars',`--remote-debugging-port=${port}`,'--remote-allow-origins=*','--user-data-dir=/tmp/jcversa-laptop-capture','about:blank'],{stdio:'ignore'});
let socket;
try{
 let version;for(let i=0;i<80;i++){try{version=await(await fetch(`http://127.0.0.1:${port}/json/version`)).json();break}catch{await sleep(100)}}
 if(!version)throw Error('Chrome remote debugging did not start');
 const target=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
 socket=new WebSocket(target.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true})});
 let id=0;const pending=new Map();socket.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result)}});
 const call=(method,params={})=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});socket.send(JSON.stringify({id:n,method,params}))});
 await call('Page.enable');await call('Emulation.setDeviceMetricsOverride',{width:900,height:308,deviceScaleFactor:1,mobile:false});await call('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});await call('Page.navigate',{url});await sleep(900);
 const total=Math.round(seconds*fps);for(let i=0;i<total;i++){const shot=await call('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false,omitBackground:true});writeFileSync(`${out}/frame-${String(i).padStart(4,'0')}.png`,Buffer.from(shot.data,'base64'));await sleep(1000/fps)}
 console.log(`Captured ${total} frames at ${fps} FPS to ${out}`);
}finally{try{socket?.close()}catch{}chrome.kill('SIGKILL')}
