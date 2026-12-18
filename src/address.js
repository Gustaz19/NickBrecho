export const cepDigits=value=>String(value||'').replace(/\D/g,'').slice(0,8);
export const formatCep=value=>cepDigits(value).replace(/^(\d{5})(\d)/,'$1-$2');
export function formatAddress(address){
  if(cepDigits(address.cep).length!==8||!['street','number','neighborhood','city'].every(key=>address[key]?.trim())||! /^[A-Z]{2}$/.test(address.state||''))return '';
  return [`${address.street.trim()}, ${address.number.trim()}`,address.complement?.trim(),address.neighborhood.trim(),`${address.city.trim()}/${address.state}`,`CEP ${formatCep(address.cep)}`].filter(Boolean).join(' · ');
}
export async function lookupCep(cep,{signal,fetcher=fetch}={}){
  const digits=cepDigits(cep);if(digits.length!==8)throw new Error('Informe um CEP com 8 dígitos.');
  const response=await fetcher(`https://viacep.com.br/ws/${digits}/json/`,{signal});
  if(!response.ok)throw new Error('Não foi possível consultar o CEP. Preencha o endereço manualmente.');
  const data=await response.json();if(data.erro)throw new Error('CEP não encontrado. Confira os números ou preencha o endereço manualmente.');
  if(!data.localidade||!data.uf)throw new Error('Resposta incompleta. Preencha o endereço manualmente.');
  return {street:data.logradouro||'',neighborhood:data.bairro||'',city:data.localidade,state:data.uf};
}
