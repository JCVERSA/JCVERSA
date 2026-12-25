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
.laptop{position:absolute;left:145px;top:17px;width:610px;height:275px;filter:drop-shadow(0 18px 19px #0009)}
.screen-shell{position:absolute;left:76px;top:0;width:458px;height:238px;border-radius:13px 13px 7px 7px;padding:7px;background:linear-gradient(145deg,#60777b,#182c33 16%,#0b171d 70%,#41565a);border:1px solid #789296;box-shadow:inset 0 1px 1px #ffffff75,inset 0 -2px 4px #000b}
.screen-inner{height:100%;width:100%;border-radius:7px;background:radial-gradient(ellipse at 50% 42%,#103a3d 0%,#082329 54%,#04151b 100%);position:relative;overflow:hidden;border:1px solid #34555a;box-shadow:inset 0 0 38px #000b}
.screen-inner:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,#b1fff708 4px);opacity:.28;pointer-events:none}
.camera{position:absolute;top:3px;left:50%;width:4px;height:4px;border-radius:50%;background:#071116;box-shadow:0 0 0 1px #60777b;z-index:2}
.screen-content{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:25px 22px 17px}
.overline{font:9px/1.2 ui-monospace,monospace;letter-spacing:.24em;color:#69c9b9;margin-bottom:14px;opacity:.9}
.name{font-size:43px;line-height:1;font-weight:800;letter-spacing:.13em;color:#e6fffb;text-shadow:0 0 22px #62d9c355;min-height:48px}
.rule{width:48px;height:1px;background:linear-gradient(90deg,transparent,#6fe0cb,transparent);margin:13px auto 12px}
.tagline{font:600 12px/1.65 ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.075em;color:#a3ded5;min-height:42px;max-width:360px;text-wrap:balance}
.cursor{display:inline-block;width:6px;height:15px;background:#8bf1dd;vertical-align:-2px;margin-left:4px;box-shadow:0 0 10px #8bf1dd;animation:blink .85s steps(1,end) infinite}
.status{position:absolute;left:17px;bottom:12px;font:7px ui-monospace,monospace;letter-spacing:.14em;color:#4d8985}.status:before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:#6ee7c8;margin-right:6px;box-shadow:0 0 8px #6ee7c8}
.deck{position:absolute;left:0;top:235px;width:610px;height:34px;background:linear-gradient(180deg,#8ca1a3 0%,#465e63 17%,#1b3036 46%,#0b171c 85%,#52676a 100%);clip-path:polygon(12.5% 0,87.5% 0,100% 100%,0 100%);border-radius:2px 2px 18px 18px}
.deck:before{content:"";position:absolute;left:8%;right:8%;top:3px;height:1px;background:#c2d7d766}
.trackpad{position:absolute;left:252px;top:240px;width:106px;height:20px;border:1px solid #8da2a455;border-top-color:#c1d3d355;border-radius:0 0 7px 7px;background:linear-gradient(180deg,#263d43aa,#102229aa)}
.front-lip{position:absolute;left:18px;top:265px;width:574px;height:5px;border-radius:0 0 50% 50%;background:linear-gradient(90deg,#14272d,#9aadae 48%,#14272d);opacity:.85}
@keyframes blink{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.cursor{animation:none}}
</style></head><body><main class="scene"><div class="glow"></div><div class="laptop" aria-label="Modern laptop facing forward"><div class="screen-shell"><div class="camera"></div><div class="screen-inner"><div class="screen-content"><div class="overline">INDEPENDENT DEVELOPER</div><div class="name"><span id="name"></span><span class="cursor" id="cursor"></span></div><div class="rule"></div><div class="tagline" id="tagline"></div><div class="status">PROFILE / ONLINE</div></div></div></div><div class="deck"><div class="trackpad"></div></div><div class="front-lip"></div></div></main>
<script>
const nameText='JCVERSA';
const taglineText='BUILDING USEFUL SOFTWARE. SHIPPING IN PUBLIC.';
const nameEl=document.getElementById('name'), taglineEl=document.getElementById('tagline');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function type(el,text,speed){for(let i=0;i<=text.length;i++){el.textContent=text.slice(0,i);await sleep(speed)}}
async function loop(){while(true){nameEl.textContent='';taglineEl.textContent='';await sleep(550);await type(nameEl,nameText,165);await sleep(400);await type(taglineEl,taglineText,48);await sleep(2300);for(let i=taglineText.length;i>=0;i--){taglineEl.textContent=taglineText.slice(0,i);await sleep(12)}for(let i=nameText.length;i>=0;i--){nameEl.textContent=nameText.slice(0,i);await sleep(35)}await sleep(500)}}
loop();
</script></body></html>`;
writeFileSync(join(HERE, 'laptop-banner.html'), html);
console.log('Built front-facing modern laptop banner:', join(HERE, 'laptop-banner.html'));
