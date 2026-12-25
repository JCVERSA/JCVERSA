import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const HERE = dirname(fileURLToPath(import.meta.url));
const build = spawnSync(process.execPath, [join(HERE, 'build.mjs')], { cwd: HERE, encoding: 'utf8' });
if (build.status !== 0) { process.stderr.write(build.stderr || build.stdout); process.exit(build.status ?? 1); }
let html = readFileSync(join(HERE, 'desk-computer.html'), 'utf8');
html = html.replace('<div class="iso-plate">', `<div class="iso-plate"><section class="banner-copy" aria-label="JCVERSA profile introduction">
<div class="banner-eyebrow">INDEPENDENT BUILDER&nbsp; / &nbsp;JCVERSA</div>
<h1>BUILDING<br><span>USEFUL SOFTWARE.</span></h1>
<div class="banner-domains">Android&nbsp; · &nbsp;Web&nbsp; · &nbsp;Infrastructure</div>
<div class="banner-tagline">Build. Test. Refine. Ship.</div>
<div class="banner-terminal"><span>$</span>&nbsp; ship --with-purpose<i></i></div>
</section>`);
const closeBody = html.lastIndexOf('</body>');
html = html.slice(0, closeBody) + `<style>
:root{--anatomy-page:#061a20;--anatomy-card:#061a20;--anatomy-text:#d9e9e6;--anatomy-strong:#edf7f5;--anatomy-muted:#8ba5aa;--anatomy-paper:#0a2229;--anatomy-face:#142f36;--anatomy-top:#29464e;--anatomy-shade-0:#0a1b20;--anatomy-shade-1:#10262d;--anatomy-shade-2:#19343b;--anatomy-shade-3:#234149;--anatomy-lit-top:#a2eee2;--anatomy-lit-shade:#1d6664;--anatomy-hi:#d8e8e5;--anatomy-mid:#8aa3a6;--anatomy-lo:#536f75;--anatomy-faint:#345159;--anatomy-lit:#82d9cc;--anatomy-halo:#020c10;--anatomy-halo-opacity:.75;--anatomy-dot:#a2eee2;--anatomy-ease:cubic-bezier(.32,.72,0,1)}
html,body{width:100%;height:100%;overflow:hidden;background:#061a20}body{margin:0;background:#061a20}
.iso-page{width:1200px;height:410px;max-width:none;margin:0}.iso-figure{margin:0;width:1200px;height:410px}
.iso-plate{position:relative;width:1200px;height:410px;padding:0;border:1px solid #29434a;border-radius:4px;overflow:hidden;background:#061a20;box-shadow:none;--anatomy-paper:#0a2229}
.iso-plate:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0,transparent 77px,#15313a22 78px,#15313a22 79px),repeating-linear-gradient(0deg,transparent 0,transparent 68px,#15313a18 69px,#15313a18 70px);pointer-events:none}
.iso-plate-corners,.iso-legend{display:none!important}
.iso-stage{position:absolute;left:555px;top:-10px;width:650px;height:440px;overflow:visible;z-index:1}.iso-stage>.iso-svg{width:600px;height:440px;max-width:none;display:block;overflow:visible}
.banner-copy{position:absolute;z-index:3;left:70px;top:58px;width:480px;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.banner-eyebrow{font:14px/1.2 ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.035em;color:#82d9cc;margin-bottom:24px}
.banner-copy h1{margin:0;color:#edf7f5;font-size:49px;line-height:.92;letter-spacing:.015em;font-weight:850}.banner-copy h1 span{font-size:34px;letter-spacing:.005em;white-space:nowrap}
.banner-domains{margin-top:15px;color:#8ba5aa;font:13px ui-monospace,"SFMono-Regular",Consolas,monospace;letter-spacing:.045em}.banner-tagline{margin-top:7px;color:#d9bd8e;font-size:19px;letter-spacing:.015em}
.banner-terminal{display:flex;align-items:center;margin:16px 0 0 92px;padding:10px 13px;width:max-content;min-width:164px;border:1px solid #34545b;border-radius:7px;background:#0b252c;color:#a2f3e7;font:12px ui-monospace,"SFMono-Regular",Consolas,monospace;box-shadow:inset 0 1px #ffffff08}.banner-terminal span{color:#82d9cc}
.banner-terminal i{display:inline-block;width:2px;height:14px;background:#a2f3e7;margin-left:3px;animation:banner-cursor 1s steps(1,end) infinite}
.pc-logo{fill:#82d9cc;font-family:ui-monospace,monospace;font-weight:700;letter-spacing:.08em}.pc-text,.pc-cursor{fill:#a2f3e7}.pc-glow{fill:#82d9cc;opacity:.11}.pc-scan{stroke:#82d9cc;opacity:.23}.pc-cord{stroke:#8aa3a6}
@keyframes banner-cursor{50%{opacity:0}}@media(prefers-reduced-motion:reduce){.banner-terminal i{animation:none}}
</style></body>` + html.slice(closeBody + '</body>'.length);
writeFileSync(join(HERE, 'banner.html'), html);
rmSync(join(HERE, 'desk-computer.html'), { force: true });
console.log('Built Anatomy banner:', join(HERE, 'banner.html'));
