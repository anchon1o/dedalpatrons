import fs from 'fs';
const R=f=>fs.readFileSync(f,'utf8');
export const E=new Function(R('engine.js').replace('/*@@GARMENT@@*/',()=>R('garment.js')).replace('/*@@ACC@@*/',()=>R('acc.js')).replace('/*@@ACC2@@*/',()=>R('acc2.js')).replace('/*@@ACC3@@*/',()=>R('acc3.js'))+';return E')();
export const S0=(t,p={})=>{const d=E.defaults(t);return{v:1,tpl:t,name:'',...d,p:{...d.p,...p},half:!!E.TPL[t].hf,rd:E.TPL[t].g!='casa',sa:1,hem:2.5,mods:{},cuts:{},ex:[],fab:{},skip:{},fabs:[{id:'A',c:'#5b8ff0',m:'liso',w:140}],paper:'A4',uid:1}};
