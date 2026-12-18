export const defaultTexts={announcement:'Uma nova história para cada peça. Uma escolha melhor para o planeta.',title:'Vista estilo,',titleAccent:'faça o bem!',heroDescription:'Peças cheias de história para criar a sua. Compre, venda e reuse com propósito.',featuredTitle:'Destaques da semana',purposeTitle:'Moda com propósito. Estilo com afeto.',purposeDescription:'Quando uma peça ganha uma nova casa, uma nova história começa.'};
export function endpoint(){return import.meta.env.VITE_APPS_SCRIPT_URL||''}
export function apiError(action,result){
  const message=result.error||'Não foi possível concluir a solicitação.';
  if(['getFavorites','setFavorite'].includes(action)&&/administrador|ação inválida|ação não disponível/i.test(message))return new Error('Os favoritos da conta estão temporariamente indisponíveis. O responsável pela loja precisa atualizar o serviço.');
  return new Error(message);
}
export async function request(action,data={}){
  const url=endpoint();if(!url)throw new Error('Configure a URL do Apps Script.');
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
  try{const response=await fetch(url,action?{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action,...data}),signal:controller.signal}:{signal:controller.signal,cache:'no-store'});const result=await response.json();if(!result.ok)throw apiError(action,result);return result;}catch(e){if(e.name==='AbortError')throw new Error('O Apps Script demorou para responder. Confira o catálogo antes de tentar novamente.');if(e instanceof TypeError||e instanceof SyntaxError)throw new Error('Não foi possível acessar o Apps Script. Confira a URL /exec e a permissão de acesso da implantação.');throw e;}finally{clearTimeout(timer)}
}

