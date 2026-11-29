import React from 'react';
// El foco se dibuja sólo con teclado (:focus-visible), con --shadow-focus como
// Checkbox y Switch: sin esto, después de un click el navegador deja su anillo
// negro en la pestaña activa.
export function Tabs({tabs=[],active,onChange,onDark=false}){
const [focus,setFocus]=React.useState(-1);
return React.createElement('div',{style:{display:'flex',gap:'var(--space-6)',borderBottom:'1px solid '+(onDark?'var(--border-on-dark)':'var(--border-on-light)')}},
tabs.map((t,i)=>React.createElement('button',{key:i,onClick:()=>onChange&&onChange(t),
onFocus:e=>setFocus(e.currentTarget.matches(':focus-visible')?i:-1),
onBlur:()=>setFocus(-1),
style:{background:'none',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:'var(--text-body-m)',fontWeight:600,padding:'12px 2px',color:active===t?(onDark?'var(--color-hueso)':'var(--color-navy)'):'var(--color-slate)',borderBottom:'2px solid '+(active===t?'var(--color-champagne)':'transparent'),marginBottom:-1,outline:'none',borderRadius:'var(--radius-s) var(--radius-s) 0 0',boxShadow:focus===i?'var(--shadow-focus)':'none'}},t))
);
}
