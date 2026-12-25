import {writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import * as k from './kit/iso-kit.mjs';
const here=dirname(fileURLToPath(import.meta.url)), W=620,H=420;
const rack={x:-34,y:-30,w:68,d:60}, base={x:-55,y:-47,w:110,d:94};
const P=k.fitProjection([...k.boxCorners(base,-8,0),...k.boxCorners(rack,0,128)],W,H,{pad:26,azimuth:54,elevation:28});
const at=p=>k.iso(p,P), S=(p,o)=>k.solidSvg(p,o), L=(d,o)=>k.lineSvg(d,o);
const front=k.sideMatrix([0,rack.y+rack.d],0,P,'left'), side=k.sideMatrix([rack.x+rack.w,0],0,P,'right');
const body=[];
body.push('<path class="iso-halo" d="'+k.haloOf(base,-8,8,P)+'"/>',S(k.slabOf(base,-8,8,P,8,1.5),{tone:'lo'}));
for(const [x,y] of k.corners(base,8)) body.push(S(k.cylinder(x,y,3,-12,4,P,20),{tone:'lo'}));
body.push(S(k.slabOf(rack,0,128,P,8,1.4),{tone:'mid'}));
body.push('<g transform="'+front+'" class="rack-face">');
body.push('<rect class="faceplate" x="-29" y="-123" width="58" height="116" rx="3"/>');
body.push('<text class="brand" x="-23" y="-111">JCV / CORE</text>');
for(let row=0;row<3;row++){const z=83-row*34;body.push('<g><rect class="tray" x="-24" y="'+(-z-24)+'" width="48" height="27" rx="2"/><path class="seam" d="M-20 '+(-z-20)+'H20"/>');for(let j=0;j<8;j++)body.push('<path class="vent" d="M'+(-18+j*3.1)+' '+(-z-13)+'v7"/>');body.push('<rect class="drive" x="9" y="'+(-z-19)+'" width="9" height="3" rx="1"/><circle class="led" data-led="'+row+'" cx="-17" cy="'+(-z-17)+'" r="1.25"/><circle class="led amber" cx="-12.5" cy="'+(-z-17)+'" r="1.05"/></g>');}
body.push('<text class="small" x="-22" y="-96">COMPUTE / 03 NODES</text></g>');
body.push('<g transform="'+side+'" class="rack-side">');for(let i=0;i<12;i++)body.push('<path class="sidevent" d="M'+(-25+i*4.2)+' -25v72"/>');body.push('</g>');
body.push('<g transform="'+front+'" class="traces"><path class="trace" d="M-24 -4V-1H-30V-130H-25"/><path class="trace delayed" d="M24 -4V-1H30V-130H25"/><circle class="node" cx="-25" cy="-130" r="1.7"/><circle class="node" cx="25" cy="-130" r="1.7"/></g>');
const sw={x:52,y:4,w:34,d:20};body.push(S(k.slabOf(sw,0,8,P,5,1),{tone:'mid'}),S(k.slabOf({x:55,y:7,w:28,d:14},8,2,P,4,.5),{tone:'lo'}));
body.push(k.dotsSvg(Array.from({length:6},(_,i)=>at([59+i*4,6,10])),{size:1.1,tone:'hi'}));
const svg=k.figureSvg({width:W,height:H,label:'Isometric three-node server rack with animated status lights and network switch.',body});
const plate=k.plateHtml({fig:'FIG 03',title:'JCVERSA server stack',hint:'Live infrastructure',readout:'3 nodes · online',caption:'Three compute nodes, cooling channels and a network switch — a compact infrastructure stack.',body:'<div class="iso-stage">'+svg+'</div>'});
const copy='<section class="banner-copy"><div class="eyebrow">INDEPENDENT BUILDER / JCVERSA</div><h1>BUILT TO<br><span>RUN RELIABLY.</span></h1><div class="domains">Servers · Systems · Infrastructure</div><div class="tagline">Deploy. Monitor. Scale.</div><div class="terminal">$&nbsp; systemctl status nebula<i></i></div></section>';
const css=`<style>
:root{--anatomy-page:#061a20;--anatomy-card:#061a20;--anatomy-text:#d9e9e6;--anatomy-strong:#edf7f5;--anatomy-muted:#8ba5aa;--anatomy-paper:#0a2229;--anatomy-face:#142f36;--anatomy-top:#29464e;--anatomy-shade-0:#0a1b20;--anatomy-shade-1:#10262d;--anatomy-shade-2:#19343b;--anatomy-shade-3:#234149;--anatomy-lit-top:#a2eee2;--anatomy-lit-shade:#1d6664;--anatomy-hi:#d8e8e5;--anatomy-mid:#8aa3a6;--anatomy-lo:#536f75;--anatomy-faint:#345159;--anatomy-lit:#82d9cc;--anatomy-halo:#020c10;--anatomy-halo-opacity:.75;--anatomy-dot:#a2eee2;--anatomy-ease:cubic-bezier(.32,.72,0,1)}
html,body{width:100%;height:100%;overflow:hidden;background:#061a20}body{margin:0;background:#061a20}.iso-page{width:1200px;height:410px;max-width:none;margin:0}.iso-figure{width:1200px;height:410px;margin:0}.iso-plate{position:relative;width:1200px;height:410px;padding:0;border:1px solid #29434a;border-radius:4px;overflow:hidden;background:#061a20;box-shadow:none}
.iso-plate:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0,transparent 77px,#15313a22 78px,#15313a22 79px),repeating-linear-gradient(0deg,transparent 0,transparent 68px,#15313a18 69px,#15313a18 70px);pointer-events:none}.iso-plate-corners,.iso-legend{display:none!important}
.iso-stage{position:absolute;left:505px;top:-38px;width:760px;height:500px;z-index:1}.iso-stage>.iso-svg{width:760px;height:auto;display:block;overflow:visible}
.banner-copy{position:absolute;z-index:3;left:70px;top:58px;width:470px;font-family:ui-sans-serif,system-ui,sans-serif}.eyebrow{font:14px ui-monospace,monospace;letter-spacing:.035em;color:#82d9cc;margin-bottom:24px}.banner-copy h1{margin:0;color:#edf7f5;font-size:48px;line-height:.94;letter-spacing:.01em;font-weight:850}.banner-copy h1 span{font-size:34px;white-space:nowrap}.domains{margin-top:15px;color:#8ba5aa;font:13px ui-monospace,monospace}.tagline{margin-top:7px;color:#d9bd8e;font-size:19px}.terminal{display:inline-flex;align-items:center;margin:18px 0 0 82px;padding:10px 13px;border:1px solid #34545b;border-radius:7px;background:#0b252c;color:#a2f3e7;font:12px ui-monospace,monospace}.terminal i{width:2px;height:14px;background:#a2f3e7;margin-left:4px;animation:cursor 1s steps(1,end) infinite}
.faceplate{fill:#0b252c;stroke:#58747a;stroke-width:.8}.tray{fill:#102e35;stroke:#527078;stroke-width:.7}.seam,.vent,.sidevent{fill:none;stroke:#45636b;stroke-width:.8}.drive{fill:#34545b}.led{fill:#82d9cc;filter:drop-shadow(0 0 2px #82d9cc);animation:led 2.5s ease-in-out infinite}.led.amber{fill:#d9bd8e;animation-delay:-1.25s}.brand{fill:#a2eee2;font:700 4px ui-monospace,monospace;letter-spacing:.12em}.small{fill:#77969a;font:3px ui-monospace,monospace;letter-spacing:.08em}.trace{fill:none;stroke:#82d9cc;stroke-width:1;stroke-dasharray:3 4;opacity:.8;animation:flow 2.5s linear infinite}.trace.delayed{animation-delay:-1.25s}.node{fill:#a2eee2;filter:drop-shadow(0 0 3px #82d9cc)}
@keyframes led{0%,100%{opacity:.35}50%{opacity:1}}@keyframes flow{to{stroke-dashoffset:-28}}@keyframes cursor{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.led,.trace,.terminal i{animation:none}}
</style>`;
const html=k.pageHtml({title:'JCVERSA server stack',theme:'dark',body:plate+copy+css,width:1200});
writeFileSync(join(here,'datacenter.html'),html);
console.log('Built Anatomy datacenter scene.');
