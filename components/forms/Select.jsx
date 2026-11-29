import React from 'react';
import { fieldSizes } from './fieldSizes.js';
// Un <select> real: el resto de las props (id, name, disabled, required,
// aria-label, defaultValue…) van al control, como en Checkbox. `style` va al
// contenedor, que es el que se ubica en la grilla del consumidor. Con `label`
// y sin `id`, el id sale de useId para que el <label> apunte al control.
// Las clases `nw-select` y `nw-select-sm` visten la lista abierta, sólo si el
// consumidor importa `Select.css` (y sólo en un navegador con base-select);
// sin la hoja no hacen nada y la lista es la del sistema.
export function Select({label,options=[],value,onChange,style,size='md',disabled=false,id,onFocus,onBlur,className,...rest}){
const [focus,setFocus]=React.useState(false);
const autoId=React.useId();
const controlId=id??(label?autoId:undefined);
const s=fieldSizes[size];
return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:6,fontFamily:'var(--font-body)',...style}},
label&&React.createElement('label',{htmlFor:controlId,style:{fontWeight:600,color:'var(--color-navy)',...s.label}},label),
React.createElement('select',{...rest,className:['nw-select',size==='sm'&&'nw-select-sm',className].filter(Boolean).join(' '),id:controlId,value,onChange,disabled,
onFocus:e=>{setFocus(true);onFocus&&onFocus(e)},
onBlur:e=>{setFocus(false);onBlur&&onBlur(e)},
style:{fontFamily:'var(--font-body)',border:'1px solid '+(focus?'var(--color-champagne)':'var(--border-on-light)'),background:'var(--color-hueso)',color:'var(--color-navy)',outline:'none',boxShadow:focus?'var(--shadow-focus)':'none',opacity:disabled?.45:1,cursor:disabled?'not-allowed':'pointer',width:'100%',minWidth:0,...s.control}},
options.map((o,i)=>typeof o==='object'&&o!==null
?React.createElement('option',{key:i,value:o.value??'',disabled:o.disabled,title:o.title},o.label??o.value)
:React.createElement('option',{key:i,value:o},o))
)
);
}
