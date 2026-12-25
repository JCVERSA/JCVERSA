import { svg } from "/workspace/ascii/src/svg.ts";
import type { Piece, Env } from "/workspace/ascii/src/types.ts";

const W = 112, H = 34;
const palette = ["#12313a", "#17616a", "#20a6a0", "#5eead4", "#b7fff2", "#e5fffb"];
const projects = [
  { label: "NV", x: 12, y: 5 },
  { label: "NCRAFT", x: 34, y: 3 },
  { label: "DOTN-MAILS", x: 78, y: 3 },
  { label: "SWIFTSLATE", x: 99, y: 9 },
  { label: "ATERNOS", x: 12, y: 28 },
  { label: "NEBULA", x: 78, y: 29 },
  { label: "OPEN SOURCE", x: 99, y: 24 },
];
const put = (g: string[][], x: number, y: number, s: string) => {
  for (let i = 0; i < s.length; i++) if (y >= 0 && y < H && x + i >= 0 && x + i < W) g[y][x + i] = s[i]!;
};
const line = (g: string[][], x0: number, y0: number, x1: number, y1: number, ch: string) => {
  const n = Math.max(Math.abs(x1-x0), Math.abs(y1-y0));
  for (let i=0;i<=n;i++) { const x=Math.round(x0+(x1-x0)*i/n), y=Math.round(y0+(y1-y0)*i/n); if(x>=0&&x<W&&y>=0&&y<H) g[y][x]=ch; }
};
const piece: Piece = {
  meta: { name: "jcversa network", category: "generative", note: "JCVERSA at the centre of a living project network", cols: W, rows: H, fps: 12, loop: 8, palette, ground: "#061820", cell: 2, still: 0 },
  default: () => (t: number, env?: Env) => {
    const g = Array.from({length:H},()=>Array.from({length:W},()=>" "));
    const colors = env?.color;
    if (colors) colors.fill(0);
    const ink = (x:number,y:number,c:number) => { if(colors && x>=0&&x<W&&y>=0&&y<H) colors[y*W+x]=c; };
    // Quiet terminal grid.
    for(let y=1;y<H;y+=4) for(let x=1;x<W;x+=8) { g[y]![x]="."; ink(x,y,0); }
    const cx=56, cy=17;
    for (let i=0;i<projects.length;i++) {
      const p=projects[i]!; const mx=Math.round((cx+p.x)/2), my=Math.round((cy+p.y)/2);
      line(g,cx,cy,mx,my,"·"); line(g,mx,my,p.x,p.y,"─");
      // small junctions on each route
      g[my]![mx] = (Math.floor(t*2+i)%3===0) ? "◆" : "┄"; ink(mx,my,2+((Math.floor(t*2+i)%3+3)%3));
      const pulse=(t*1.6+i*0.83)%1;
      const px=Math.round(cx+(p.x-cx)*pulse), py=Math.round(cy+(p.y-cy)*pulse);
      g[py]![px]="●"; ink(px,py,4);
      put(g,p.x-(p.label.length>>1),p.y,p.label);
      for(let k=0;k<p.label.length;k++) ink(p.x-(p.label.length>>1)+k,p.y,2);
    }
    // Central identity panel and ASCII wordmark.
    put(g,43,13,"╭────────────────────────╮");
    put(g,43,14,"│                        │");
    put(g,48,15,"╔══════════════════╗");
    put(g,48,16,"║                  ║");
    put(g,48,17,"║     JCVERSA      ║");
    put(g,48,18,"║                  ║");
    put(g,48,19,"╚══════════════════╝");
    put(g,43,20,"╰────────────────────────╯");
    put(g,47,22,"CREATOR  /  BUILDER  /  OPEN SOURCE");
    for(let y=13;y<=22;y++) for(let x=43;x<=70;x++) if(g[y]![x]!==" ") ink(x,y, y===17?5:2);
    // A slow scan line and drifting sparks.
    const scan=1+Math.floor(((t%8)/8)*(H-2));
    for(let x=3;x<W-3;x+=7) { if(g[scan]![x]===" ") { g[scan]![x]="·"; ink(x,scan,1); } }
    for(let i=0;i<10;i++) { const x=(i*17+Math.floor(t*3*(i%3+1)))%W, y=(i*11+Math.floor(t*1.5+i))%H; if(g[y]![x]===" "){g[y]![x]="·";ink(x,y,2+(i%3));} }
    return g.map(r=>r.join("")).join("\n");
  }
};
const out=svg(piece,{dark:true,seconds:8,fps:12,label:"JCVERSA — connected projects, animated ASCII network",budget:900000});
await import('node:fs/promises').then(fs=>fs.writeFile('avatar_jcversa_ascii.svg',out));
console.log(`Wrote avatar_jcversa_ascii.svg (${out.length} bytes)`);
