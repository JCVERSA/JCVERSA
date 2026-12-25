import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import * as anatomy from './kit/iso-kit.mjs';
const here=dirname(fileURLToPath(import.meta.url));
const avatar=readFileSync(join(here,'jcversa-avatar.png')).toString('base64');
const W=1200,H=410;
const projects=[
 {x:116,c:204,name:'NEBULA-P',type:'AI  /  AUTOMATION',code:'01'},
 {x:361,c:449,name:'NCRAFT O',type:'WEB  /  INFRASTRUCTURE',code:'02'},
 {x:606,c:694,name:'NV',type:'MEDIA  /  TELEGRAM',code:'03'},
 {x:851,c:939,name:'SWIFTSLATE',type:'ANDROID  /  KOTLIN',code:'04'}
];
const secondary=[
 {x:234,c:322,name:'ATERNOS BOT',type:'GAME BOT',code:'05',parent:204},
 {x:512,c:600,name:'SSH.JC',type:'SELF-HOSTED TOOLS',code:'06',parent:449},
 {x:790,c:878,name:'NOTEFLOW',type:'PRODUCTIVITY',code:'07',parent:694}
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
const card=(p,y,w=176,h=54)=>`
<g class="project" style="--i:${p.code}">
 <rect class="node-card" x="${p.x}" y="${y}" width="${w}" height="${h}" rx="7"/>
 <circle class="node-dot" cx="${p.x+15}" cy="${y+17}" r="3"/>
 <text class="node-code" x="${p.x+27}" y="${y+20}">${p.code} / PROJECT</text>
 <text class="node-name" x="${p.x+14}" y="${y+38}">${esc(p.name)}</text>
 <text class="node-type" x="${p.x+w-10}" y="${y+38}" text-anchor="end">${esc(p.type)}</text>
</g>`;
const branches=projects.map(p=>`<path class="branch primary" d="M600 142 V166 H${p.c} V194"/><circle class="junction" cx="${p.c}" cy="166" r="3"/>`).join('');
const lower=secondary.map(p=>`<path class="branch secondary" d="M${p.parent} 252 V292 H${p.c} V316"/><circle class="junction secondary-dot" cx="${p.parent}" cy="292" r="2.5"/>`).join('');
const svg=`<svg class="tree" viewBox="0 0 ${W} ${H}" role="img" aria-label="JCVERSA profile logo connected to seven software projects in a branching project tree">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#061820"/><stop offset=".58" stop-color="#09242b"/><stop offset="1" stop-color="#071923"/></linearGradient>
 <linearGradient id="wire" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#326c70"/><stop offset=".5" stop-color="#9af2e4"/><stop offset="1" stop-color="#326c70"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#39b9a7" stop-opacity=".23"/><stop offset="1" stop-color="#39b9a7" stop-opacity="0"/></radialGradient>
 <clipPath id="avatarClip"><circle cx="600" cy="55" r="34"/></clipPath>
 <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="1200" height="410" fill="url(#bg)"/>
<rect width="1200" height="410" fill="url(#glow)"/>
<g class="grid">${Array.from({length:16},(_,i)=>`<path d="M${i*80} 0V410"/>`).join('')}${Array.from({length:6},(_,i)=>`<path d="M0 ${i*82}H1200"/>`).join('')}</g>
<g class="orbit"><ellipse cx="600" cy="55" rx="74" ry="43"/><ellipse cx="600" cy="55" rx="49" ry="62" transform="rotate(58 600 55)"/></g>
<circle class="avatar-halo" cx="600" cy="55" r="43"/>
<circle cx="600" cy="55" r="37" fill="#d9d5e9" stroke="#8ce8dc" stroke-width="1.5"/>
<image href="data:image/png;base64,${avatar}" x="566" y="21" width="68" height="68" preserveAspectRatio="xMidYMid slice" clip-path="url(#avatarClip)"/>
<circle class="avatar-ring" cx="600" cy="55" r="39"/>
<text class="root-name" x="600" y="111" text-anchor="middle">JCVERSA</text>
<text class="root-sub" x="600" y="125" text-anchor="middle">INDEPENDENT BUILDER  /  PROJECT ECOSYSTEM</text>
<path class="trunk" d="M600 128V142"/>
${branches}
<path class="branch-main" d="M204 166H939"/>
${projects.map(p=>card(p,194)).join('')}
${lower}
<path class="branch-lower" d="M322 292H878"/>
${secondary.map(p=>card(p,316,176,52)).join('')}
<g class="flow-particles">${projects.map((p,i)=>`<circle r="2.2"><animateMotion dur="2.6s" begin="${i*.45}s" repeatCount="indefinite" path="M600 142 V166 H${p.c} V194"/></circle>`).join('')}${secondary.map((p,i)=>`<circle r="1.8"><animateMotion dur="2.2s" begin="${i*.6}s" repeatCount="indefinite" path="M${p.parent} 252 V292 H${p.c} V316"/></circle>`).join('')}</g>
<text class="footer" x="600" y="394" text-anchor="middle">A CONNECTED ECOSYSTEM  ·  BUILT INDEPENDENTLY  ·  2026</text>
</svg>`;
const css=`<style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:410px;overflow:hidden;background:#061820}.iso-page{width:1200px;height:410px;margin:0}.iso-figure{width:1200px;height:410px;margin:0}.iso-plate{width:1200px;height:410px;position:relative;padding:0;border:1px solid #29434a;border-radius:4px;overflow:hidden;background:#061820;box-shadow:none}.iso-plate-corners,.iso-legend{display:none!important}.iso-plate:before{display:none}.tree{position:absolute;inset:0;width:1200px;height:410px}.grid{stroke:#21414a;stroke-width:.65;opacity:.25}.orbit{fill:none;stroke:#4a8585;stroke-width:.8;opacity:.35;transform-origin:600px 55px;animation:orbit 18s linear infinite}.avatar-halo{fill:#6ee7d5;opacity:.14;filter:blur(10px);animation:halo 3s ease-in-out infinite}.avatar-ring{fill:none;stroke:#8ce8dc;stroke-width:1.3;stroke-dasharray:8 5;transform-origin:600px 55px;animation:spin 12s linear infinite}.root-name{fill:#e6f4f1;font:700 13px ui-monospace,monospace;letter-spacing:3px}.root-sub{fill:#83b7b3;font:8px ui-monospace,monospace;letter-spacing:1.1px}.trunk,.branch-main,.branch-lower,.branch{fill:none;stroke:#39777a;stroke-width:1.2;opacity:.9}.branch-main,.branch-lower{stroke:#477f80;stroke-width:1.1}.branch.secondary{stroke:#32676b;stroke-dasharray:3 4}.junction{fill:#a0f1e4;filter:url(#softGlow)}.secondary-dot{fill:#d8c08e}.node-card{fill:#0b2931;stroke:#31565d;stroke-width:1}.project{animation:appear .7s both;animation-delay:calc(var(--i)*90ms)}.node-dot{fill:#8ce8dc;filter:url(#softGlow);animation:blink 2.4s ease-in-out infinite}.node-code{fill:#73989b;font:7px ui-monospace,monospace;letter-spacing:.7px}.node-name{fill:#e6f4f1;font:700 11px ui-monospace,monospace;letter-spacing:.2px}.node-type{fill:#88aaa9;font:6px ui-monospace,monospace;letter-spacing:.2px}.flow-particles{fill:#b1fff0;filter:url(#softGlow)}.footer{fill:#5f8589;font:8px ui-monospace,monospace;letter-spacing:1.5px}
@keyframes spin{to{transform:rotate(360deg)}}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes halo{50%{opacity:.26;transform:scale(1.12)}}@keyframes blink{0%,100%{opacity:.55}50%{opacity:1}}@keyframes appear{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important}}
</style>`;
const page=anatomy.pageHtml({title:'JCVERSA project ecosystem',theme:'dark',body:anatomy.plateHtml({fig:'FIG 04',title:'Connected project ecosystem',hint:'JCVERSA · GitHub',readout:'7 projects · connected',caption:'One identity. Seven connected projects. An independent software ecosystem.',body:svg})+css,width:1200});
writeFileSync(join(here,'project-tree.html'),page);
console.log('Built project tree with real GitHub avatar and 7 repositories.');
