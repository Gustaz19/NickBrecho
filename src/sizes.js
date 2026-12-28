export const suggestedSizes=['PP','P','M','G','GG','XG','XGG','Único'];
export function productSizes(product){
  return [...new Set(String(product.size||'').split(/[,;|/]/).map(size=>size.trim()).filter(Boolean))];
}
export function validateSizes(product){
  const sizes=productSizes(product);
  if(!sizes.length)return 'Escolha pelo menos um tamanho para a peça.';
  if(sizes.some(size=>size.length>20)||sizes.join(', ').length>180)return 'Use tamanhos com até 20 caracteres e uma lista com até 180 caracteres.';
  return '';
}
export function chosenSize(product,value){
  const sizes=productSizes(product),size=String(value||'').trim()||(sizes.length===1?sizes[0]:'');
  if(!size)throw new Error('Escolha o tamanho que deseja comprar.');
  if(!sizes.includes(size))throw new Error('Esse tamanho não está mais disponível. Escolha outro tamanho.');
  return size;
}
export const cartItemKey=item=>JSON.stringify([String(item.id),item.selectedSize]);
export function addCartItem(cart,product,size){
  const item={...product,selectedSize:chosenSize(product,size),qty:1},key=cartItemKey(item);
  return cart.some(row=>cartItemKey(row)===key)?cart.map(row=>cartItemKey(row)===key?{...row,qty:row.qty+1}:row):[...cart,item];
}
