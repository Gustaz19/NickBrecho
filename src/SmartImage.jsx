import React,{useState} from 'react';
import {ImageOff} from 'lucide-react';
export default function SmartImage({src,alt,className='',eager=false,...props}){
const[failed,setFailed]=useState(''),[loaded,setLoaded]=useState('');
if(failed===src)return <span role="img" aria-label={alt+' — foto indisponível'} className={'image-unavailable '+className}><ImageOff size={28} strokeWidth={1.3}/><span>Foto indisponível</span></span>;
return <img {...props} className={`${className} smart-image ${loaded===src?'is-loaded':''}`} src={src} alt={alt} loading={eager?'eager':'lazy'} decoding="async" referrerPolicy="no-referrer" onLoad={()=>setLoaded(src)} onError={()=>setFailed(src)}/>;
}
