// Resolve links compartilhados do Drive sem alterar o endereço salvo na planilha.
export function resolveImageUrl(value){
  const source=String(value||'').trim();if(!source)return '';
  let url;try{url=new URL(source)}catch{return source}
  if(url.hostname!=='drive.google.com'&&url.hostname!=='www.drive.google.com')return source;
  const id=url.pathname.match(/^\/file\/d\/([\w-]+)/)?.[1]||url.searchParams.get('id');
  if(!id||! /^[\w-]+$/.test(id))return source;
  const image=new URL('https://drive.google.com/thumbnail');image.searchParams.set('id',id);image.searchParams.set('sz','w1600');
  const resourceKey=url.searchParams.get('resourcekey');if(resourceKey)image.searchParams.set('resourcekey',resourceKey);
  return image.href;
}
export const MAX_PRODUCT_PHOTOS=5;
export function productPhotoUrls(p){
  let urls=p.imageUrls;
  if(typeof urls==='string'){try{urls=JSON.parse(urls)}catch{urls=[]}}
  const photos=Array.isArray(urls)?urls.filter(url=>typeof url==='string'&&url.trim()).map(url=>url.trim()):[];
  return photos.length?photos:(p.imageUrl?[String(p.imageUrl).trim()]:[]);
}
export function productImages(p){const photos=productPhotoUrls(p).slice(0,MAX_PRODUCT_PHOTOS);return photos.length?photos.map(resolveImageUrl):['/assets/'+(p.image||'clothes')+'.png']}
export const productImage=p=>productImages(p)[0];
