import React from 'react';
// El foco se dibuja sólo con teclado (:focus-visible), con --shadow-focus como
// Checkbox y Switch: sin esto, después de un click el navegador deja su anillo
// negro en la pestaña activa.
// `sm` es la densidad de aplicación, armada con tokens de marca (un componente
// no puede leer `--app-*`, CLAUDE.md "La capa de aplicación"): 14px, como
// `--app-text-m`, y 32px de alto, como `--app-control-h`, para que en la fila
// del título de una página no la baje (18px de línea + 12px de padding + el
// borde de 2px). `md` es el tamaño de marca: 16px, 48px.
const sizes={
sm:{bar:{gap:'var(--space-5)'},tab:{fontSize:'var(--text-body-s)',lineHeight:'1.125rem',padding:'6px 2px'}},
md:{bar:{gap:'var(--space-6)'},tab:{fontSize:'var(--text-body-m)',padding:'12px 2px'}}
};
export function Tabs({tabs=[],active,onChange,onDark=false,size='md'}){
const [focus,setFocus]=React.useState(-1);
const s=sizes[size]||sizes.md;
return React.createElement('div',{style:{display:'flex',...s.bar,borderBottom:'1px solid '+(onDark?'var(--border-on-dark)':'var(--border-on-light)')}},
tabs.map((t,i)=>React.createElement('button',{key:i,onClick:()=>onChange&&onChange(t),
onFocus:e=>setFocus(e.currentTarget.matches(':focus-visible')?i:-1),
onBlur:()=>setFocus(-1),
style:{background:'none',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontWeight:600,...s.tab,color:active===t?(onDark?'var(--color-hueso)':'var(--color-navy)'):'var(--color-slate)',borderBottom:'2px solid '+(active===t?'var(--color-champagne)':'transparent'),marginBottom:-1,outline:'none',borderRadius:'var(--radius-s) var(--radius-s) 0 0',boxShadow:focus===i?'var(--shadow-focus)':'none'}},t))
);
}
