import React,{useState} from 'react';
import {buildOrder} from './order';
import AddressFields from './AddressFields.jsx';
export default function Checkout({cart,products,user,onLogin}){
const[details,setDetails]=useState({name:user?.name||'',phone:'',delivery:'Retirada',address:''}),[error,setError]=useState(''),[reference]=useState(()=>`NB-${crypto.randomUUID().slice(0,8).toUpperCase()}`);
const change=(key,value)=>{setDetails(old=>({...old,[key]:value}));setError('')};
if(!user)return <div className="checkout"><p>Entre na sua conta para identificar seu pedido.</p><button className="primary" onClick={onLogin}>Entrar para finalizar</button></div>;
function finish(e){e.preventDefault();try{const order=buildOrder(cart,products,user,details,reference);setError('');window.location.assign(order.url)}catch(e){setError(e.message)}}
return <form className="checkout" onSubmit={finish}><h3>Finalizar pelo WhatsApp</h3><p>O pagamento e o frete serão combinados com a loja.</p><label>Nome para o pedido<input required maxLength={100} autoComplete="name" value={details.name} onChange={e=>change('name',e.target.value)}/></label><label>Telefone com DDD<input required type="tel" maxLength={20} autoComplete="tel" placeholder="(11) 99999-9999" value={details.phone} onChange={e=>change('phone',e.target.value)}/></label><label>Como deseja receber?<select value={details.delivery} onChange={e=>change('delivery',e.target.value)}><option>Retirada</option><option>Entrega</option></select></label>{details.delivery==='Entrega'&&<AddressFields onChange={address=>change('address',address)}/>}{error&&<p role="alert" className="form-error">{error}</p>}<button type="submit" className="primary">Finalizar pedido no WhatsApp</button></form>
}
