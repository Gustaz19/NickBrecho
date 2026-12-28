import {chosenSize} from './sizes.js';
export const WHATSAPP_NUMBER='5511914981491';
const money=cents=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/[\u00a0\u202f]/g,' ');
const clean=value=>String(value||'').replace(/[\r\n*_~`]/g,' ').trim();
export function buildOrder(cart,products,user,details,reference,date=new Date()){
  if(!user)throw new Error('Entre na sua conta para continuar.');
  if(!cart.length)throw new Error('Sua sacola está vazia.');
  if(!details.name.trim()||!/^\d{10,13}$/.test(details.phone.replace(/\D/g,'')))throw new Error('Informe seu nome e telefone com DDD.');
  if(details.delivery==='Entrega'&&!details.address.trim())throw new Error('Informe o endereço completo para entrega.');
  const lines=cart.map(item=>{const product=products.find(p=>String(p.id)===String(item.id));if(!product)throw new Error('Uma peça não está mais disponível. Atualize sua sacola.');if(!Number.isInteger(item.qty)||item.qty<1)throw new Error('Quantidade inválida.');const cents=Math.round(product.price*100);if(!Number.isFinite(cents)||cents<=0)throw new Error('Preço indisponível. Atualize o catálogo.');return {...product,size:chosenSize(product,item.selectedSize),qty:item.qty,cents,total:cents*item.qty}});
  const subtotal=lines.reduce((sum,p)=>sum+p.total,0),count=lines.reduce((sum,p)=>sum+p.qty,0);
  const text=['NICK BRECHÓ · NOVO PEDIDO',`Referência: ${clean(reference)}`,`Data: ${date.toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})}`,'','DADOS DO CLIENTE',`Nome: ${clean(details.name)}`,`E-mail: ${clean(user.email)}`,`Telefone: ${details.phone.replace(/\D/g,'')}`,'','PEÇAS SELECIONADAS',...lines.flatMap((p,i)=>[`${i+1}. ${clean(p.name)}`,`Categoria: ${clean(p.category)} · Tipo: ${clean(p.type)}`,`Tamanho: ${clean(p.size)} · Quantidade: ${p.qty}`,`Valor unitário: ${money(p.cents)}`,`Subtotal: ${money(p.total)}`,'']),'RESUMO DO PEDIDO',`Quantidade de peças: ${count}`,`Subtotal dos produtos: ${money(subtotal)}`,'Frete: a combinar, não incluído no subtotal','', 'RECEBIMENTO',`Opção: ${clean(details.delivery)}`,...(details.delivery==='Entrega'?[`Endereço: ${clean(details.address)}`]:['Local e horário de retirada: a combinar com a loja'])].join('\n');
  return {text,url:`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,subtotal,count};
}
