import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=900, initial-scale=1"><title>JCVERSA — transparent wordmark animation</title>
<style>
*{box-sizing:border-box}html,body{margin:0;width:900px;height:308px;overflow:hidden;background:transparent}body{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;color:#5eead4}
.stage{position:relative;width:900px;height:308px;display:flex;align-items:center;justify-content:center;background:transparent;overflow:hidden}
.word{position:relative;display:flex;align-items:center;justify-content:center;min-height:120px;font-size:clamp(70px,10vw,112px);font-weight:800;letter-spacing:.105em;line-height:1;color:#5eead4;text-shadow:0 0 5px #5eead4a8,0 0 18px #14b8a688,0 0 42px #0d948866;white-space:nowrap}
.char{display:inline-block;opacity:0;transform:translateY(13px);filter:blur(3px);animation:reveal .22s ease-out forwards}
.char:nth-child(2){animation-delay:.12s}.char:nth-child(3){animation-delay:.24s}.char:nth-child(4){animation-delay:.36s}.char:nth-child(5){animation-delay:.48s}.char:nth-child(6){animation-delay:.60s}.char:nth-child(7){animation-delay:.72s}
.cursor{display:inline-block;width:7px;height:.78em;margin-left:7px;background:#99f6e4;box-shadow:0 0 12px #5eead4;animation:blink .8s steps(1,end) infinite;vertical-align:-.02em}
.scan{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 4px,#5eead408 5px);opacity:.45;mix-blend-mode:screen}
@keyframes reveal{to{opacity:1;transform:translateY(0);filter:blur(0)}}@keyframes blink{50%{opacity:0}}
</style></head><body><main class="stage"><div class="word" aria-label="JCVERSA"><span class="char">J</span><span class="char">C</span><span class="char">V</span><span class="char">E</span><span class="char">R</span><span class="char">S</span><span class="char">A</span><span class="cursor"></span></div><div class="scan"></div></main></body></html>`;
writeFileSync(join(HERE, 'laptop-banner.html'), html);
console.log('Built transparent JCVERSA wordmark animation:', join(HERE, 'laptop-banner.html'));
