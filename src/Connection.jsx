import React,{useState} from 'react';
export default function Connection({onRefresh,texts,onSaveTexts,user}){
const[values,setValues]=useState(texts),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false);
async function run(action){setBusy(true);setNotice('');try{await action();setNotice('Operação concluída.')}catch(e){setNotice(e.message)}finally{setBusy(false)}}
if(user?.role!=='admin')return null;
return <section className="connection"><button className="account-secondary" disabled={busy} onClick={()=>run(onRefresh)}>Atualizar catálogo</button>{notice&&<p role="status">{notice}</p>}<details onToggle={e=>{if(e.currentTarget.open)setValues(texts)}}><summary>Editar textos do site</summary><form onSubmit={e=>{e.preventDefault();run(()=>onSaveTexts(values))}}>{Object.entries({announcement:'Aviso superior',title:'Título principal',titleAccent:'Complemento do título',heroDescription:'Descrição principal',featuredTitle:'Título dos destaques',purposeTitle:'Título sobre a loja',purposeDescription:'Descrição sobre a loja'}).map(([key,label])=><label key={key}>{label}<textarea required maxLength={2000} value={values[key]} onChange={e=>setValues({...values,[key]:e.target.value})}/></label>)}<button className="primary" disabled={busy}>Salvar textos</button></form></details></section>
}
