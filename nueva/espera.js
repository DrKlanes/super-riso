// La espera de Diorame, tal cual: la lechuza del logo con su sombra, flotando, y una frase debajo. Copia
// de la app, v3.88.1 (componente Waiting); las dos imágenes, byte a byte. Si allí cambia, se copia otra vez.
// Norma de marca: siempre el logo, entero y como es. Nunca en negativo, recortada ni con contorno: sobre oscuro, en su mancha de papel.
// Se carga lo primero del body, solo con la interfaz nueva, para que la hoja de tintas de siempre no llegue a verse. Las imágenes (ESPERA) se piden
// antes que este guion, en la propia página.
(function(){
// BLOT: la muestra 4 de la paleta de Diorame (swatchPath). Dónde va cada imagen, en centésimas del lado de la pieza
const BLOT='M1.00348 0.00000C1.00218 0.08661 0.98935 0.17582 0.96582 0.25879C0.94228 0.34176 0.90658 0.42431 0.86226 0.49783C0.81794 0.57134 0.76165 0.64092 0.69988 0.69988C0.63812 0.75884 0.56606 0.81056 0.49166 0.85159C0.41727 0.89262 0.33544 0.92438 0.25349 0.94606C0.17155 0.96773 0.08502 0.97969 0.00000 0.98163C-0.08502 0.98356 -0.17271 0.97596 -0.25661 0.95768C-0.34051 0.93940 -0.42572 0.91109 -0.50341 0.87194C-0.58111 0.83279 -0.65790 0.78221 -0.72280 0.72280C-0.78770 0.66339 -0.84770 0.59157 -0.89282 0.51547C-0.93795 0.43938 -0.97315 0.35213 -0.99355 0.26622C-1.01396 0.18031 -1.02054 0.08733 -1.01528 0.00000C-1.01002 -0.08733 -0.99002 -0.17625 -0.96201 -0.25777C-0.93400 -0.33929 -0.89333 -0.41789 -0.84722 -0.48914C-0.80110 -0.56040 -0.74554 -0.62659 -0.68530 -0.68530C-0.62506 -0.74400 -0.55756 -0.79728 -0.48577 -0.84137C-0.41397 -0.88547 -0.33548 -0.92359 -0.25452 -0.94986C-0.17355 -0.97614 -0.08608 -0.99437 -0.00000 -0.99900C0.08608 -1.00362 0.17706 -0.99708 0.26195 -0.97760C0.34683 -0.95813 0.43297 -0.92508 0.50931 -0.88215C0.58566 -0.83922 0.65860 -0.78257 0.72001 -0.72001C0.78142 -0.65745 0.83551 -0.58331 0.87778 -0.50679C0.92005 -0.43027 0.95268 -0.34535 0.97363 -0.26088C0.99458 -0.17642 1.00479 -0.08661 1.00348 -0.00000Z', ROOM=2.1, OWL={x:28.14,y:15.46,w:43.71,h:57.71}, SHADOW={x:28.14,y:76.75,w:33.14,h:7.86};
const s=document.createElement('style'); s.id='nuevaEspera'; s.textContent=`
@font-face{font-family:Parkinsans;src:url(nueva/parkinsans.ttf);font-weight:300 800;font-display:swap}
:root{--nu-ink:#1b1b1a;--nu-body:#f7f5f0;--nu-soft:rgb(27 27 26/.34);--nu-grey:rgb(27 27 26/.62);--nu-night:0;--nu-mesa:#e9e6df}
:root[data-theme=dark]{--nu-ink:#f3f1ec;--nu-body:#1b1b1a;--nu-soft:rgb(243 241 236/.34);--nu-grey:rgb(243 241 236/.62);--nu-night:1;--nu-mesa:#111110}
/* waiting.css. Solo se mueven transform y opacity: eso lo hace el navegador por su cuenta, con la página ocupada */
#dioLoad,#inkWait{gap:0!important;color:var(--nu-ink)!important;font:600 15px/20px Parkinsans,sans-serif!important;text-align:center}
#dioLoad{background:var(--nu-mesa)!important}
#dioLoad,#inkWait{container-type:size}
#inkWait{inset:var(--espera)!important;padding:0!important}
/* el tamaño es el de Diorame; solo mengua donde la consola no deja sitio (un móvil de pie) */
.nu-wait-owl{--side:max(72px,min(clamp(104px,60vh - 120px,300px),100cqh - 57px));position:relative;flex:none;display:block;width:var(--side);height:var(--side)}
.nu-wait-owl svg{position:absolute;inset:0;display:block;width:100%;height:100%;fill:#f7f5f0;opacity:var(--nu-night,0)}
.nu-wait-owl img{position:absolute;display:block;max-width:none;pointer-events:none;animation:nu-wait-up 3.2s ease-in-out infinite alternate}
.nu-wait-owl .nu-wait-shadow{transform-origin:50% 48%;animation-name:nu-wait-away}
@keyframes nu-wait-up{from{transform:translateY(2.2%)}to{transform:translateY(-2.6%)}}
@keyframes nu-wait-away{from{transform:scale(1);opacity:1}to{transform:scale(.9);opacity:.6}}
.fail>.nu-wait-owl img{animation:none}
@media (prefers-reduced-motion:reduce){.nu-wait-owl img,.nu-wait-owl .nu-wait-shadow{animation:none!important}}
/* el texto tiene su hueco desde el principio (una frase y una segunda línea); si hace falta más, crece hacia abajo y la lechuza no se mueve */
.nu-wait-txt{flex:none;width:100%;height:57px}
.nu-wait-txt p{margin:14px auto 0!important;max-width:420px;min-height:20px!important;font-size:15px!important;text-wrap:balance}
.nu-wait-txt small,.nu-wait-txt #dioSub{display:block!important;min-height:18px!important;margin:5px auto 0!important;color:var(--nu-grey);font-size:13px!important;font-weight:500;line-height:18px;opacity:1;text-wrap:balance}
.nu-wait-txt #dioSub[hidden]{visibility:hidden}
.nu-wait-txt #dioActs{margin-top:12px}
.nu-wait-txt .btn{height:34px!important;padding:0 16px;border:0;border-radius:17px!important;background:none;box-shadow:inset 0 0 0 1px var(--nu-soft);color:var(--nu-ink);font:600 13px Parkinsans,sans-serif!important}
.nu-wait-txt .btn.primary{background:var(--nu-ink);box-shadow:none;color:var(--nu-body)}`;
document.head.appendChild(s);
const sitio=({x,y,w,h})=>`left:${x}%;top:${y}%;width:${w}%;height:${h}%`, huecos=[];
// enteras o nada: salen cuando están las dos. Si no llegan, queda el texto; en la siguiente espera se vuelven a pedir
let aqui=false, pide=null;
const carga=()=>pide||(pide=Promise.all(ESPERA.map(p=>p.decode())).then(()=>{ aqui=true; huecos.forEach(pon); },()=>{ pide=null; ESPERA=ESPERA.map(p=>Object.assign(new Image(),{src:p.src})); }));
function pon(o){ if(o.firstChild) return; o.innerHTML=`<svg viewBox="${-ROOM/2} ${-ROOM/2} ${ROOM} ${ROOM}"><path d="${BLOT}"/></svg>`;
  [SHADOW,OWL].forEach((q,i)=>{ const m=new Image(); m.alt=''; m.draggable=false; if(!i) m.className='nu-wait-shadow'; m.style.cssText=sitio(q); m.src=ESPERA[i].src; o.append(m); }); }
// pone la pieza en una espera del Lab: fuera la hoja, y su texto, con el hueco reservado
window.espera=function(el){ const o=document.createElement('span'), t=document.createElement('div'); o.className='nu-wait-owl'; o.setAttribute('aria-hidden','true'); t.className='nu-wait-txt';
  el.querySelector('.sheet').remove(); t.append(...el.children); if(!t.querySelector('#dioSub')) t.append(document.createElement('small')); el.append(o,t); huecos.push(o); if(aqui) pon(o); };
espera.carga=carga; carga();
// por pantalla: dónde va la consola y de cuántas columnas. Aquí, y no en nueva.js, porque la espera sale antes que la consola y ya deja su hueco:
// cuando la consola llega, la lechuza no se mueve
espera.modo=function(){ const W=innerWidth,H=innerHeight, vert=W<700&&H>W||H>W*1.02, dos=vert?W>=700:W>=1600, amplia=dos&&!vert&&W>=2300&&W/H>2.2; return {W,H,vert,dos,amplia,ancho:vert?W-20:amplia?952:dos?800:328,alto:vert?Math.round(H*(W<700?.56:.5)):H-20}; };
espera.sitio=function(oculta){ const m=espera.modo(), e=(l,n)=>`calc(env(safe-area-inset-${l},0px) + ${n}px)`; document.documentElement.style.setProperty('--espera',oculta?'18px':[e('top',60),e('right',m.vert?12:m.ancho+22),e('bottom',m.vert?m.alto+30+(m.W<700?92:42):62),e('left',12)].join(' ')); };
espera.sitio();
})();
