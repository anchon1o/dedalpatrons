import fs from 'fs';import {E,S0} from './e.mjs';
const {MODELS}=new Function(['i18n','models'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return {MODELS}')();
const poly=(p,x,y)=>E.inside(p,x,y);let tb=0,ta=0,tm=0,mx=0,bad=0;
const only=process.argv[2];const res=[];
for(const paper of ['A4','A3'])for(const m of MODELS){const s=S0(m.t);s.paper=paper;Object.assign(s.p,m.p);s.ex=(m.x||[]).map((x,i)=>({id:'x'+i,q:1,...x}));let M;try{M=E.model(s)}catch{continue}
 E.PACK.on=false;const a=E.paging(M,s);E.PACK.on=true;const t0=performance.now();const b=E.paging(M,s);const dt=performance.now()-t0;tm+=dt;mx=Math.max(mx,dt);ta+=a.total-1;tb+=b.total-1;res.push([a.total-1,b.total-1,m.t,m.n[1],paper]);
 // comprobacións: todo punto de cada peza está nunha folla impresa; as pezas non se pisan; mesmas pezas
 const ka=a.sheets.flatMap(x=>x.items.map(i=>i.part.key)).sort().join(),kb=b.sheets.flatMap(x=>x.items.map(i=>i.part.key)).sort().join();if(ka!=kb){bad++;console.log('pezas',m.t)}
 for(const sh of b.sheets){const P=sh.items.map(i=>i.part.cut.map(i.map));for(const p of P)for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];for(let j=0;j<8;j++){const x=E.lerp(p[i][0],q[0],j/8),y=E.lerp(p[i][1],q[1],j/8);if(!sh.cells.some(c=>x>=c[0]*b.st[0]+.2&&x<=c[0]*b.st[0]+b.C[0]-.2&&y>=c[1]*b.st[1]+.2&&y<=c[1]*b.st[1]+b.C[1]-.2)){bad++;if(bad<6)console.log('fóra',paper,m.t,m.n[1],x,y,JSON.stringify(sh.cells));j=9;i=1e9;break}
   if(P.some(o=>o!==p&&poly(o,x,y))){bad++;if(bad<6)console.log('pisa',m.t,m.n[1]);j=9;i=1e9;break}}if(i>1e8)break}
  // interior: mostra de puntos
  for(const p of P){const bb=E.bbox(p);for(let k=0;k<60;k++){const x=bb.x+Math.random()*bb.w,y=bb.y+Math.random()*bb.h;if(poly(p,x,y)&&!sh.cells.some(c=>x>=c[0]*b.st[0]&&x<=c[0]*b.st[0]+b.C[0]&&y>=c[1]*b.st[1]&&y<=c[1]*b.st[1]+b.C[1])){bad++;if(bad<9)console.log('oco',paper,m.t,m.n[1])}}}}}
console.log('antes',ta,'agora',tb,'fallos',bad,'ms medio',tm/res.length,'max',mx);res.sort((x,y)=>(y[0]-y[1])-(x[0]-x[1]));console.log(res.slice(0,8).join('\n'));console.log('cambian',res.filter(r=>r[1]<r[0]).length,'/',res.length)
