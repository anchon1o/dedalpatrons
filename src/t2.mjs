import fs from 'fs';const src=fs.readFileSync('engine.js','utf8').replace('/*@@GARMENT@@*/',()=>fs.readFileSync('garment.js','utf8')).replace('/*@@ACC@@*/',()=>fs.readFileSync('acc.js','utf8')).replace('/*@@ACC2@@*/',()=>fs.readFileSync('acc2.js','utf8')).replace('/*@@ACC3@@*/',()=>fs.readFileSync('acc3.js','utf8'));const E=new Function(src+';return E')();
const mk=(tpl,o={})=>({tpl,...E.defaults(tpl),half:true,sa:1,hem:2.5,mods:{},cuts:{},ex:[],fab:{},fabs:[{id:'A',w:140},{id:'B',w:140}],paper:'A4',...o});
const r=v=>Math.round(v*10)/10;const bad={};let n=0;
// interseccións propias
const X=(p)=>{for(let i=0;i<p.length;i++)for(let j=i+2;j<p.length;j++){if(i==0&&j==p.length-1)continue;const a=p[i],b=p[i+1],c=p[j],d=p[(j+1)%p.length];const o=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if(o(a,b,c)*o(a,b,d)<-1e-6&&o(c,d,a)*o(c,d,b)<-1e-6)return true}return false};
const R=a=>a[Math.random()*a.length|0];
for(const t in E.TPL){const T=E.TPL[t];const ops=T.ps.filter(d=>d.o);for(let k=0;k<(ops.length>3?700:ops.length?60:8);k++){const S=mk(t,{half:Math.random()<.5});if(T.pre.length)Object.assign(S.p,R(T.pre).p);for(const o of ops){const v=R(o.o);S.p[o.id]=v;T.on?.(o.id,v,S.p)}T.fix?.(S.p);n++;let M;const tag=ops.map(o=>S.p[o.id]).join('/');const no=(k,x)=>{(bad[t+' '+k]??=[]).push(x+' '+tag+' pe'+S.p.pe)};
try{M=E.model(S)}catch(e){no('ERR',e.message);continue}
for(const p of M.parts){if(p.cut.flat().some(v=>!isFinite(v)))no('NaN '+p.pid,'');else{if(X(p.lp.pts))no('self '+p.pid,'');if(Math.abs(E.area(p.cut))<Math.abs(E.area(p.lp.pts)))no('area '+p.pid,'')}}
for(const s of M.seams)if(Math.abs(s.la-s.lb)>.7)no('seam '+s.n,r(s.la)+' '+r(s.lb));
if(JSON.stringify(M.fig||'').match(/NaN|undefined/))no('fig','')}}
console.log(n);for(const k in bad)console.log(k,bad[k].length,bad[k][0],'||',bad[k].at(-1));
const S=mk('camiseta',{half:false,cuts:{front:[{id:'c1',a:0,t:.4,b:8,j:'cos'}]}});const M=E.model(S);console.log(M.parts.filter(p=>p.pid=='front').map(p=>r(Math.abs(E.area(p.lp.pts)))),r(Math.abs(E.area(M.by.front.lp.pts))));
// ¿sempre arranxable? aplicar os fix ata que todo vaia ben, en todas as tallas e opcións
{const cnt={},fail={};let N=0,ini=0;for(const t of ['camiseta','camisa','vestido','chaleco','chaqueta','sudadeira','saia','pantalon'])for(const pre of E.TPL[t].pre)for(let k=0;k<25;k++){const T=E.TPL[t],S=mk(t);S.size=pre.n+pre.sf;for(const o of T.ps.filter(d=>d.o))if(k){const v=R(o.o);S.p[o.id]=v}
Object.assign(S.p,pre.p);T.fix?.(S.p);for(const o of T.ps.filter(d=>d.o))if(S.p[o.id]!==o.d||['lf','mg'].includes(o.id))T.on?.(o.id,S.p[o.id],S.p);T.fix?.(S.p);N++;
let w=E.model(S).wear.filter(x=>!x.ok);if(!k&&w.length)for(const x of w)(cnt[t+' '+x.k]??=[]).push(S.size+':'+r(x.v)+'<'+r(x.need));if(w.length)ini++;
for(let i=0;i<8&&w.length;i++){for(const x of w)for(const q in x.fix){S.p[q]=x.fix[q];if(T.ps.find(d=>d.id==q)?.o)T.on?.(q,x.fix[q],S.p)}T.fix?.(S.p);w=E.model(S).wear.filter(x=>!x.ok)}
if(w.length)(fail[t+' '+w.map(x=>x.k+r(x.v)+'<'+r(x.need))[0].replace(/[\d.<-]+/g,'')]??=[]).push(S.size+' '+T.ps.filter(d=>d.o).map(d=>S.p[d.id]).join('/')+' '+w.map(x=>r(x.v)+'<'+r(x.need)))}
console.log('total',N,'con avisos',ini);console.log('básicos',cnt);for(const k in fail)console.log('SEN ARRANXO',k,fail[k].length,fail[k][0])}
