import React,{useRef,useState} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import SmartImage from './SmartImage';
import {productImages} from './images';
import './gallery.css';

export default function ProductGallery({product}){
  const photos=productImages(product),[index,setIndex]=useState(0),touch=useRef(null);
  const active=Math.min(index,photos.length-1);
  function move(step){setIndex((active+step+photos.length)%photos.length)}
  return <div className="detail-photo product-gallery" role="region" aria-roledescription="carrossel" aria-label={'Fotos de '+product.name} tabIndex={photos.length>1?0:undefined}
    onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}
    onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
    onTouchCancel={()=>{touch.current=null}}
    onTouchEnd={e=>{if(!touch.current)return;const dx=e.changedTouches[0].clientX-touch.current.x,dy=e.changedTouches[0].clientY-touch.current.y;touch.current=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1)}}>
    <SmartImage src={photos[active]} alt={product.name+' — foto '+(active+1)+' de '+photos.length} eager/>
    {product.tag&&<span className="product-tag">{product.tag}</span>}
    {photos.length>1&&<><button type="button" className="gallery-arrow gallery-prev" aria-label="Foto anterior" onClick={()=>move(-1)}><ChevronLeft size={22}/></button><button type="button" className="gallery-arrow gallery-next" aria-label="Próxima foto" onClick={()=>move(1)}><ChevronRight size={22}/></button><span className="gallery-count" aria-live="polite" aria-atomic="true">{active+1} / {photos.length}</span><div className="gallery-dots" aria-label="Escolher foto">{photos.map((_,i)=><button type="button" key={i} aria-label={'Ver foto '+(i+1)} aria-pressed={i===active} onClick={()=>setIndex(i)}><span/></button>)}</div></>}
  </div>;
}
