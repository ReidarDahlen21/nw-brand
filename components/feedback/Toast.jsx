import React from 'react';
import { Icon } from '../core/Icon.jsx';
// La × es un <button> real: se alcanza con Tab, cierra con Enter o espacio y el
// lector de pantalla la anuncia como "Cerrar". El foco se dibuja sólo con teclado
// (:focus-visible). Sobre navy, --shadow-focus (champagne al 45%) no llega a 3:1:
// el anillo es --focus-ring sólido. El blanco mide 24×24 (WCAG 2.5.8): padding 4
// alrededor del ícono de 16, y margin -4 para que el Toast no cambie de alto ni
// el texto se corra.
const tones={success:'var(--color-success)',danger:'var(--color-danger)',neutral:'var(--color-navy)'};
export function Toast({tone='neutral',children,onClose}){
const [hover,setHover]=React.useState(false);
const [focus,setFocus]=React.useState(false);
return React.createElement('div',{style:{display:'flex',alignItems:'center',gap:12,background:'var(--color-navy)',color:'var(--color-hueso)',borderRadius:'var(--radius-m)',padding:'14px 18px',boxShadow:'var(--shadow-card-on-dark)',borderLeft:'3px solid '+(tones[tone]||tones.neutral),fontFamily:'var(--font-body)',fontSize:'var(--text-body-s)',maxWidth:360}},
React.createElement('span',{style:{flex:1}},children),
onClose&&React.createElement('button',{type:'button','aria-label':'Cerrar',onClick:onClose,
onFocus:e=>setFocus(e.currentTarget.matches(':focus-visible')),onBlur:()=>setFocus(false),
onMouseEnter:()=>setHover(true),onMouseLeave:()=>setHover(false),
style:{appearance:'none',background:'none',border:'none',padding:4,margin:-4,cursor:'pointer',color:hover||focus?'var(--color-hueso)':'var(--slate-tint-40)',display:'inline-flex',borderRadius:'var(--radius-s)',outline:'none',boxShadow:focus?'0 0 0 2px var(--focus-ring)':'none',transition:'color var(--duration-fast)'}},
React.createElement(Icon,{name:'x',size:16}))
);
}
