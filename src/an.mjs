import fs from 'fs';import {E,S0} from './e.mjs';
globalThis.E=E;
const {MODELS,ST,stepsOf}=new Function(['i18n','models','steps'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\n')+';return {MODELS,ST,stepsOf}')();
const no=[],ent=[],pg=[];for(const t in E.TPL){const M=E.model(S0(t));if(!M.joins.length)no.push(t+'('+M.pieces.length+')')}
console.log('sen numerar',no.length,no.join(' '));
let lvl={};for(const m of MODELS){const s=S0(m.t);Object.assign(s.p,m.p);const M=E.model(s);const g=E.paging(M,s);pg.push([g.total,m.t]);const st=stepsOf(s,M);const tx=st.map(k=>ST[k][1]).join(' ');if(/entretela|fliselina/i.test(tx))ent.push(m.t)}
const by={};pg.forEach(([n,t])=>(by[t]??=[]).push(n));console.log(Object.entries(by).map(([t,a])=>t+':'+Math.min(...a)+'-'+Math.max(...a)).join(' '));
console.log('entretela en pasos',[...new Set(ent)].join(' '),'| pasos camisa',stepsOf(S0('camisa'),E.model(S0('camisa'))).length);
console.log('notions camisa',JSON.stringify(E.model(S0('camisa')).notions));
for(const t of['camisa','vestido','chaqueta','camiseta']){const M=E.model(S0(t)),q=M.seams.find(s=>s.n=='capseam');console.log(t,'folgura copa',((q.la-q.lb)*2).toFixed(1),'cm holgura',S0(t).p.ho)}
for(const t in E.TPL)if(E.TPL[t].g=='roupa')console.log(t,E.TPL[t].pre.length,'tallas');
