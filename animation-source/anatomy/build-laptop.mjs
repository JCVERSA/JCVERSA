import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=900, initial-scale=1"><title>JCVERSA — Laptop typing animation</title>
<style>
*{box-sizing:border-box}html,body{margin:0;width:900px;height:308px;overflow:hidden;background:#06151b}body{font-family:Inter,ui-sans-serif,system-ui,sans-serif;color:#e6fffb}
.scene{position:relative;width:900px;height:308px;overflow:hidden;background:radial-gradient(ellipse at 50% 47%,#12343a 0%,#0a222a 42%,#06151b 78%)}
.scene:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent 49.9%,#8be8d811 50%,transparent 50.1%),linear-gradient(0deg,transparent 49.9%,#8be8d809 50%,transparent 50.1%);background-size:72px 72px;mask-image:radial-gradient(ellipse at center,#000 0%,transparent 76%)}
.glow{position:absolute;width:620px;height:210px;left:140px;top:40px;border-radius:50%;background:#29cbb51a;filter:blur(52px)}
.laptop{position:absolute;left:145px;top:9px;width:610px;height:290px;filter:drop-shadow(0 18px 19px #0009)}
.screen-shell{position:absolute;left:101px;top:0;width:408px;height:181px;border-radius:13px 13px 7px 7px;padding:7px;background:linear-gradient(145deg,#60777b,#182c33 16%,#0b171d 70%,#41565a);border:1px solid #789296;box-shadow:inset 0 1px 1px #ffffff75,inset 0 -2px 4px #000b}
.screen-inner{height:100%;width:100%;border-radius:7px;background:radial-gradient(ellipse at 50% 42%,#103a3d 0%,#082329 54%,#04151b 100%);position:relative;overflow:hidden;border:1px solid #34555a;box-shadow:inset 0 0 38px #000b}
.screen-inner:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,#b1fff708 4px);opacity:.28;pointer-events:none}
.camera{position:absolute;top:3px;left:50%;width:4px;height:4px;border-radius:50%;background:#071116;box-shadow:0 0 0 1px #60777b;z-index:2}
.screen-content{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:17px 20px 12px}
.overline{font:8px/1.2 ui-monospace,monospace;letter-spacing:.24em;color:#69c9b9;margin-bottom:9px;opacity:.9}
.name{font-size:34px;line-height:1;font-weight:800;letter-spacing:.13em;color:#e6fffb;text-shadow:0 0 22px #62d9c355;min-height:38px}
.rule{width:42px;height:1px;background:linear-gradient(90deg,transparent,#6fe0cb,transparent);margin:9px auto 7px}
.tagline{font:600 10px/1.55 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.055em;color:#a3ded5;min-height:31px;max-width:330px;text-wrap:balance}
.cursor{display:inline-block;width:6px;height:15px;background:#8bf1dd;vertical-align:-2px;margin-left:4px;box-shadow:0 0 10px #8bf1dd;animation:blink .85s steps(1,end) infinite}
.status{position:absolute;left:17px;bottom:12px;font:7px ui-monospace,monospace;letter-spacing:.14em;color:#4d8985}.status:before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:#6ee7c8;margin-right:6px;box-shadow:0 0 8px #6ee7c8}
.deck{position:absolute;left:0;top:178px;width:610px;height:111px;background:linear-gradient(180deg,#9aadaf 0%,#536b70 7%,#243b41 20%,#0d1c22 82%,#7c9092 100%);clip-path:polygon(16.5% 0,83.5% 0,100% 100%,0 100%);border-radius:3px 3px 23px 23px;box-shadow:inset 0 2px 2px #e5ffff66}
.deck:before{content:"";position:absolute;left:10%;right:10%;top:4px;height:1px;background:#d9e9e977}
.keyboard{position:absolute;left:100px;top:8px;width:410px;height:62px;display:flex;flex-direction:column;gap:2px;transform:perspective(300px) rotateX(8deg)}
.key-row{display:flex;justify-content:center;gap:3px;height:10px}
.key{height:10px;min-width:20px;flex:1;border-radius:3px;background:linear-gradient(180deg,#344b51,#14262d);border:1px solid #70868a66;box-shadow:0 1px 0 #030b0e,inset 0 1px 0 #ffffff19;color:#a5c8c4;font:6px/8px ui-monospace,monospace;text-align:center;text-shadow:0 0 5px #7cebd366;transition:transform 65ms ease,background 65ms ease,box-shadow 65ms ease}
.key.wide{flex:1.7}.key.space{flex:5}.key.active{transform:translateY(2px);background:linear-gradient(180deg,#65e4ce,#1a827b);color:#f0fffc;box-shadow:0 0 12px #56e8d8,inset 0 1px 2px #fff9;border-color:#a5fff0}
.trackpad{position:absolute;left:251px;top:77px;width:108px;height:22px;border:1px solid #91a9a866;border-top-color:#d0e1e055;border-radius:2px 2px 9px 9px;background:linear-gradient(180deg,#30494f88,#102229aa);box-shadow:inset 0 1px 4px #0008}
.front-lip{position:absolute;left:14px;top:286px;width:582px;height:4px;border-radius:0 0 50% 50%;background:linear-gradient(90deg,#14272d,#9aadae 48%,#14272d);opacity:.85}
@keyframes blink{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.cursor{animation:none}}
</style></head><body><main class="scene"><div class="glow"></div><div class="laptop" aria-label="Modern laptop facing forward"><div class="screen-shell"><div class="camera"></div><div class="screen-inner"><div class="screen-content"><div class="overline">INDEPENDENT DEVELOPER</div><div class="name"><span id="name"></span><span class="cursor" id="cursor"></span></div><div class="rule"></div><div class="tagline" id="tagline"></div><div class="status">PROFILE / ONLINE</div></div></div></div><div class="deck"><div class="keyboard" id="keyboard"></div><div class="trackpad"></div></div><div class="front-lip"></div></div></main>
<script>
const nameText='JCVERSA';
const taglineText='BUILDING USEFUL SOFTWARE. SHIPPING IN PUBLIC.';
const keyboard=document.getElementById('keyboard');
const rows=['1234567890','QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
for(const row of rows){const line=document.createElement('div');line.className='key-row';for(const ch of row){const key=document.createElement('div');key.className='key';key.dataset.key=ch;key.textContent=ch;line.append(key)}keyboard.append(line)}
const bottom=document.createElement('div');bottom.className='key-row';for(const [label,wide] of [['CTRL',false],['ALT',false],['SPACE',true],['ALT',false],['←',false]]){const k=document.createElement('div');k.className='key'+(wide?' space':' wide');k.dataset.key=label;k.textContent=label;bottom.append(k)}keyboard.append(bottom);
const nameEl=document.getElementById('name'), taglineEl=document.getElementById('tagline');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function press(ch){const key=keyboard.querySelector('[data-key="' + (ch===' '?'SPACE':ch.toUpperCase()) + '"]');if(!key)return;key.classList.add('active');setTimeout(()=>key.classList.remove('active'),105)}
async function type(el,text,speed){for(let i=0;i<text.length;i++){const ch=text[i];press(ch);el.textContent+=ch;await sleep(speed)}}
async function erase(el,text,speed){for(let i=text.length;i>=0;i--){const ch=text[i];if(ch)press('←');el.textContent=text.slice(0,i);await sleep(speed)}}
async function loop(){while(true){nameEl.textContent='';taglineEl.textContent='';await sleep(450);await type(nameEl,nameText,150);await sleep(350);await type(taglineEl,taglineText,43);await sleep(2100);await erase(taglineEl,taglineText,13);await erase(nameEl,nameText,32);await sleep(400)}}
loop();
</script></body></html>`;
writeFileSync(join(HERE, 'laptop-banner.html'), html);
console.log('Built front-facing modern laptop banner:', join(HERE, 'laptop-banner.html'));
