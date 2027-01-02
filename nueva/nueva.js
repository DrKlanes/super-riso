/* Super Riso Lab, la interfaz: una consola con todos los ajustes a la vista. Va encima del Lab tal cual: no toca el motor ni el estado, mueve los mandos de siempre.
   Los controles de antes siguen en la página, ocultos: cada botón de aquí llama a su función o a su botón. */
"use strict";
(()=>{
if(!NUEVA||!window.PICTOS){ if(NUEVA) deSiempre(); return; }   // si no ha llegado todo, la interfaz de siempre
const ES={estilos:'Estilos',guardar:'Guardar el mío',nombre:'Nombre',exportar:'Exportar',abrirTuya:'Abre tu imagen',tintas:'Tintas',color:'Color',relieve:'Relieve',otraTinta:'Otra tinta',cuantas:'Cuántas',cuantos:'Cuántos',
  hoja:'Hoja',prepara:'Preparando la técnica…',negro:'Negro del tóner',papelOscuro:'Papel oscuro',idioma:'Idioma',ocultar:'Ocultar los mandos',mostrar:'Mostrar los mandos',comparar:'Comparar con el original',lupa:'Lupa',animar:'Animar',ejemplo:'Dibujo de ejemplo',ejemploC:'Ejemplo',tirada:'Nueva tirada',lab:'Super Riso Lab',volver:'Volver a Diorame',
  soltar:'Devolver al estilo',iniciada:'Descarga iniciada',descargado:'Descargado',guardado:'Guardado',sinGuardar:'Sin guardar',lista:'Lista para guardar',guardarA:'Guardar',borrar:'Borrar estilo',quitar:'Quitar esta tinta',quitarC:'Quitar este color',devolver:'Devolver',
  corte:'Corte',carga:'Carga',levantada:'Levantada',niebla:'Niebla',copias:'Generaciones',tapa:'Tapa',mueve:'Movimiento',toner:'Tóner',tipo:'Tipo',formato:'Formato',video:'Vídeo',redes:'Redes',t4:'4 tiradas',planchas:'Planchas',
  dImg:'La hoja, tal como la ves.',dSoc:'JPG de hasta 1440 px y menos de 8 MB, con el mismo encuadre.',dRun:'Cuatro copias distintas de la misma hoja, en un ZIP.',dPla:'Una hoja en gris por tinta, para una riso de verdad. En un ZIP.',dVid:'Ocho tiradas en bucle, en MP4.',dGif:'Ocho tiradas en bucle, a 960 px.',dVso:'MP4 a 24 fps, con el mismo ritmo y el mismo encuadre.',
  tono:'Tono continuo',conTrama:'Con trama',nuevoTit:'Trama',toca:'Toca la hoja',zoom:'Acercamiento',cerrar:'Cerrar',mas:'Añadir tinta',masC:'Añadir color',medidaMm:'Lado largo en mm',sinColor:'Sin color, solo tóner.',general:'General',copia:'Copia',salida:'Salida',medidas:'Medidas',ppp:'ppp',textura:'Textura',superficie:'Superficie',otroColor:'Otro color',huecos:'Huecos',con:'Con qué',cortadas:'Se cortan por',acerca:'Tema, idioma y créditos',devolverG:'Devolver',sinAjustes:'El dibujo tal como llega, sin imprimir.'};
const EN={estilos:'Styles',guardar:'Save mine',nombre:'Name',exportar:'Export',abrirTuya:'Open your image',tintas:'Inks',color:'Colour',relieve:'Relief',otraTinta:'Another ink',cuantas:'How many',cuantos:'How many',
  hoja:'Sheet',prepara:'Preparing the technique…',negro:'Toner black',papelOscuro:'Dark paper',idioma:'Language',ocultar:'Hide the controls',mostrar:'Show the controls',comparar:'Compare with the original',lupa:'Loupe',animar:'Animate',ejemplo:'Sample drawing',ejemploC:'Sample',tirada:'New run',lab:'Super Riso Lab',volver:'Back to Diorame',
  soltar:'Back to the style',iniciada:'Download started',descargado:'Downloaded',guardado:'Saved',sinGuardar:'Not saved',lista:'Ready to save',guardarA:'Save',borrar:'Delete style',quitar:'Remove this ink',quitarC:'Remove this colour',devolver:'Revert',
  corte:'Cut',carga:'Load',levantada:'Lift',niebla:'Overspray',copias:'Generations',tapa:'Lid',mueve:'Motion',toner:'Toner',tipo:'Type',formato:'Format',video:'Video',redes:'Social',t4:'4 runs',planchas:'Plates',
  dImg:'The sheet, as you see it.',dSoc:'A JPG up to 1440 px and under 8 MB, same framing.',dRun:'Four different copies of the same sheet, in a ZIP.',dPla:'One grey sheet per ink, for a real riso. In a ZIP.',dVid:'Eight runs on a loop, as MP4.',dGif:'Eight runs on a loop, at 960 px.',dVso:'A 24 fps MP4, same rate and same framing.',
  tono:'Continuous tone',conTrama:'Screened',nuevoTit:'Screen',toca:'Tap the sheet',zoom:'Zoom',cerrar:'Close',mas:'Add an ink',masC:'Add a colour',medidaMm:'Long side in mm',sinColor:'No colour, toner only.',general:'Overall',copia:'Copy',salida:'Output',medidas:'Size',ppp:'ppi',textura:'Texture',superficie:'Surface',otroColor:'Another colour',huecos:'Gaps',con:'Made with',cortadas:'Cut by',acerca:'Theme, language and credits',devolverG:'Revert',sinAjustes:'The drawing as it arrives, unprinted.'};
const N=k=>(LANG==='es'?ES:EN)[k]??T(k);
const TACTIL=matchMedia('(pointer:coarse)').matches, MAC=/Mac|iPad|iPhone/.test(navigator.platform), CTRL=MAC?'⌘':'Ctrl+';
const ls=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem(k); localStorage.setItem(k,v); }catch(_){ return null; } };

// ── piezas
function h(t,a,...c){ const e=document.createElement(t); for(const [k,v] of Object.entries(a||{})){ if(v===null||v===undefined||v===false) continue;
    if(k==='class') e.className=v; else if(k.startsWith('on')) e.addEventListener(k.slice(2),v); else if(k==='html') e.innerHTML=v; else e.setAttribute(k,v===true?'':v); }
  e.append(...c.flat(9).filter(x=>x!==null&&x!==undefined&&x!==false)); return e; }
const ic=(n,z=22)=>{ const p=PICTOS[n]||PICTOS.info; return `<svg width="${z}" height="${z}" viewBox="0 0 24 24" aria-hidden="true"${z<20?' class="peq"':''}>${p.line?`<path class="ln" d="${p.line}"/>`:''}${p.solid?`<path class="so" d="${p.solid}"/>`:''}</svg>`; };
const tecla=(pic,name,key,fn,z)=>{ const b=h('button',{type:'button',class:'tecla',html:ic(pic,z),onclick:fn}); nombra(b,name,key); return b; };
const nombra=(b,fn,key)=>{ b._nom=fn; b._key=key||''; const s=fn(); if(s) b.setAttribute('aria-label',s); return b; };
const on=(e,v,a='aria-pressed')=>e.setAttribute(a,String(!!v));
// NADA SE MUEVE AL CAMBIAR UNA OPCIÓN (guardia: measure/guards/quieta.mjs). Un mando que no hace falta se apaga en su sitio; lo que crece tiene su hueco
// reservado; un contador o un botón va en la cabecera del grupo, nunca detrás de una lista. Parkinsans no trae cifras de igual ancho: cada una va en su caja
const cifras=(e,t)=>{ t=String(t); if(e._t===t) return; e._t=t; e.replaceChildren(...t.split(/(\d)/).filter(Boolean).map(x=>/^\d$/.test(x)?h('s',{},x):x)); };
const apaga=(e,no)=>{ e.classList.toggle('off',!!no); e.inert=!!no; };
// muestra casi redonda (la fórmula de la paleta de Diorame)
function mancha(r,i){ const a=i*2.39996,b=i*1.7+.6,A=.03*(.75+.5*((i*7)%5)/4),B=.0105,n=1/Math.sqrt(1+(A*A+B*B)/2),P=[]; for(let k=0;k<40;k++){ const t=k/40*2*Math.PI,q=r*n*(1+A*Math.cos(2*(t-a))+B*Math.cos(3*(t-b))); P.push((q*Math.cos(t)).toFixed(2)+' '+(q*Math.sin(t)).toFixed(2)); } return 'M'+P.join('L')+'Z'; }
const gota=(hex,i,r=12)=>`<svg width="34" height="34" viewBox="-17 -17 34 34" aria-hidden="true"><path class="aro" d="${mancha(r+3.2,i)}"/><path class="tinta" fill="${hex}" d="${mancha(r,i)}"/></svg>`;

// ── grano de las losas (el mismo cálculo de Diorame)
const SI=Math.sin(32*Math.PI/180), CO=Math.cos(32*Math.PI/180), dado=s=>{ let a=s>>>0; return ()=>{ a=a+0x6d2b79f5>>>0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
const granos=new Map(), vistos=new Map();
function grano(el){ const w=Math.round(el.offsetWidth), hh=Math.round(el.offsetHeight); if(!w||!hh) return; const osc=document.documentElement.dataset.theme==='dark', key=w+'|'+hh+'|'+osc; if(el._gr===key) return; el._gr=key;
  if(!granos.has(key)){ if(granos.size>60) granos.clear(); const L=.31*(w*SI+hh*CO), W=Math.ceil(Math.min(w,L/SI)), H=Math.ceil(Math.min(hh,L/CO)), k=Math.min(3,Math.max(1,devicePixelRatio)), c=document.createElement('canvas'), g=c.getContext('2d'), r=dado(w*4099+hh);
    c.width=Math.ceil(W*k); c.height=Math.ceil(H*k); g.translate(c.width,c.height); g.scale(-k,-k); g.fillStyle=osc?'rgb(243 241 236/.35)':'rgb(27 27 26/.22)'; g.beginPath();
    for(let n=Math.round(W*H*.3);n>0;n--){ const x=r()*W,y=r()*H,d=x*SI+y*CO; if(d<L&&r()<Math.pow(1-d/L,1.9)){ g.moveTo(x+.42,y); g.arc(x,y,.42,0,7); } } g.fill(); granos.set(key,[c.toDataURL(),`${c.width/k}px ${c.height/k}px`]); }
  const [u,z]=granos.get(key); el.style.backgroundImage=`url(${u})`; el.style.backgroundSize=z; }
const mide=new ResizeObserver(L=>L.forEach(({target:t})=>{ clearTimeout(vistos.get(t)); vistos.set(t,setTimeout(()=>grano(t),180)); }));
const losa=e=>{ mide.observe(e); return e; };

// ── los mandos de la fila: qué son en cada técnica
const REFV=(t,k)=>REF[t]&&REF[t].snap?REF[t].snap[k]:undefined;
const simple=(t,o,k)=>({get:()=>o()[k],set:v=>{ o()[k]=v; },ref:()=>REFV(t,k),fmt:()=>pct(o()[k])});
const X=()=>st.x,S=()=>st.s,ST=()=>st;
const fino=(k,max,fmt)=>({get:()=>(Object.assign(xBase(),st.x.fine)[k])/max,set:v=>{ st.x.fine[k]=k==='motion'?Math.round(v*60)/2:v*max; },ref:()=>((refFine('xerox')||{})[k]||0)/max,fmt:()=>fmt(Object.assign(xBase(),st.x.fine)[k])});
// nombres cortos de los ajustes finos: el grupo ya dice de qué son. El nombre entero sale al pasar por encima
const CORTO={es:{riso:{inkLoad:'Carga del grano',trap:'Reventado',lpi:'Lineatura',scanNoise:'Ruido',smooth:'Limpieza'},xerox:{thr:'Umbral',genSpread:'Dispersión',dust:'Motas',scratch:'Arañazos',offset:'Desplazamiento',slop:'Se pasan',fast:'Trazos rápidos',stroke:'Ancho de punta',strokeAng:'Dirección',overlap:'Solape',strength:'Intensidad',wobMm:'Borde que escapa',bloom:'Floraciones',gran:'Granulación',dryB:'Pincel seco',scanNoise:'Ruido'},
  stencil:{facet:'Filo irregular',misreg:'Desregistro',bridgeMm:'Ancho',liftMm:'Ancho de niebla',liftScale:'Tramos',dripLen:'Largo',dripW:'Grosor',splatSize:'Tamaño',cloudMm:'Tamaño de nube',supTex:'Relieve',scanNoise:'Ruido'}},
 en:{riso:{inkLoad:'Grain load',trap:'Trapping',lpi:'Line screen',scanNoise:'Noise',smooth:'Clean-up'},xerox:{thr:'Threshold',genSpread:'Spread',dust:'Specks',scratch:'Scratches',offset:'Offset',slop:'Overshoot',fast:'Fast strokes',stroke:'Tip width',strokeAng:'Direction',overlap:'Overlap',strength:'Strength',wobMm:'Runaway edge',bloom:'Blooms',gran:'Granulation',dryB:'Dry brush',scanNoise:'Noise'},
  stencil:{facet:'Rough edge',misreg:'Misregistration',bridgeMm:'Width',liftMm:'Mist width',liftScale:'Lifted runs',dripLen:'Length',dripW:'Thickness',splatSize:'Size',cloudMm:'Cloud size',supTex:'Relief',scanNoise:'Noise'}}};
const lpiX=()=>st.x.mode==='photo';
const FILA={
 riso:[
  {id:'trama',nom:'ctl.screenSize',...simple('riso',ST,'screenSize'),fmt:()=>sizeLabel(),seg:['screen'],keys:['grain','lpi','solidLv','minDot']},
  {id:'imp',tit:'ctl.imperfection',...simple('riso',ST,'imperfection'),keys:['misreg','rot','edge','bleed','texAmp','inkLoad','voids','mottle','starve','streak','trap']},
  {id:'scan',tit:'ctl.scan',...simple('riso',ST,'scan'),keys:['scanNoise','smooth']}],
 xerox:[
  {id:'trama',nom:'ctl.screenSize',get:()=>lpiX()?1-lpiPos(Object.assign(xBase(),st.x.fine).lpi)/LPI_POS:st.x.screenSize,set:v=>{ if(lpiX()) st.x.fine.lpi=lpiAt(LPI_POS*(1-v)); else st.x.screenSize=v; },dev:()=>{ if(lpiX()) fineBack('xerox','lpi'); else st.x.screenSize=REFV('xerox','screenSize'); },
    ref:()=>lpiX()?1-lpiPos((refFine('xerox')||{}).lpi??xBase().lpi)/LPI_POS:REFV('xerox','screenSize'),fmt:()=>lpiX()?Object.assign(xBase(),st.x.fine).lpi+' lpi':xSizeText(st.x.screenSize),seg:['xMode','xAng'],segOn:{xAng:lpiX},keys:['grain'],kOn:{grain:()=>!lpiX()}},
  {id:'dark',nom:'ctl.dark',...simple('xerox',X,'dark'),keys:['thr']},
  {id:'toner',nom:'toner',tit:'ctl.toner',...simple('xerox',X,'toner'),keys:[]},
  {id:'gens',nom:'copias',tit:'ctl.gens',pasos:6,get:()=>(st.x.gens-1)/5,set:v=>{ st.x.gens=1+Math.round(v*5); },ref:()=>(REFV('xerox','gens')-1)/5,fmt:()=>String(st.x.gens),keys:['genSpread']},
  {id:'lid',nom:'ctl.lid',...fino('lid',1,pct),dev:()=>fineBack('xerox','lid'),keys:[]},
  {id:'motion',nom:'mueve',tit:'ctl.motion',...fino('motion',30,v=>dec(v,1)+' mm'),dev:()=>fineBack('xerox','motion'),keys:[]},
  {id:'dirt',tit:'ctl.dirt',...simple('xerox',X,'dirt'),keys:['hollow','dust','hairs','scratch','prints','smear','fog','streak','band']},
  {id:'scan',tit:'ctl.scan',...simple('xerox',X,'scan'),keys:['scanNoise']},
  {id:'gestos',nom:'ctl.sloppy',...simple('xerox',X,'sloppy'),act:()=>st.x.hand!=='none',keys:['offset','cover',['slop','sloppy'],['dry','dryB'],['fast','wobMm'],['stroke','bloom'],'strokeAng',['overlap','gran']]}],
 stencil:[
  {id:'dark',nom:'ctl.dark',...simple('stencil',S,'dark'),keys:[]},
  {id:'cut',nom:'corte',tit:'ctl.cut',...simple('stencil',S,'cut'),fmt:()=>dec(lerp(.3,4,Math.pow(st.s.cut,1.5)),1)+' mm',seg:['sBridges'],segTras:true,keys:['bridgeMm']},
  {id:'load',nom:'carga',tit:'ctl.load',...simple('stencil',S,'load'),keys:['drop']},
  {id:'lift',nom:'levantada',tit:'ctl.lift',...simple('stencil',S,'lift'),keys:['liftMm','liftScale']},
  {id:'over',nom:'niebla',tit:'ctl.over',...simple('stencil',S,'over'),keys:[]},
  {id:'drips',nom:'ctl.drips',...simple('stencil',S,'drips'),keys:['dripLen','dripW']},
  {id:'splat',nom:'ctl.splat',...simple('stencil',S,'splat'),keys:['splatSize']},
  {id:'sloppy',nom:'ctl.sloppy',...simple('stencil',S,'sloppy'),keys:['facet','misreg','mist']}]};
const tec=()=>TECHS.includes(st.tech)?st.tech:'riso';
const seve=(t,k,c)=>(!(DSHOW[t]||{})[k]||DSHOW[t][k]())&&(!(c&&c.kOn&&c.kOn[k])||c.kOn[k]());
const base1=t=>t==='riso'?baseParams():t==='xerox'?xBase():sBase(), base0=t=>Object.assign(base1(t),fineOf(t));
const difiere=(a,b)=>canon(a)!==canon(b);

// ── la mesa: qué grupos tiene cada técnica. K, lo que guarda el estilo; F, sus ajustes finos. lado: en qué columna va cuando hay dos
const G=(id,lado,tit,K,F,hace)=>({id,lado,tit,K,F,hace});
const de=(t,...ids)=>ids.map(i=>FILA[t].find(c=>c.id===i));
const mandos=(t,...ids)=>()=>de(t,...ids).flatMap(c=>mando(t,c));
const GR={
 riso:[G('estilo','B','sec.style',[],[],()=>gEstilo()),
  G('trama','A','ctl.screen',['screen','screenSize'],['grain','lpi','solidLv','minDot'],mandos('riso','trama')),
  G('imp','A','ctl.imperfection',['imperfection'],['misreg','rot','edge','bleed','texAmp','inkLoad','voids','mottle','starve','streak','trap'],mandos('riso','imp')),
  G('scan','A','ctl.scan',['scan'],['scanNoise','smooth'],mandos('riso','scan')),
  G('tintas','B','tintas',['inkMode','maxInks','manual'],[],()=>gTintas()),
  G('papel','B','sec.paper',['paper','paperHex','ptex','ptexAmt'],['fibers','incl'],()=>gPapel())],
 xerox:[G('estilo','B','sec.style',[],[],()=>gEstilo()),
  G('trama','A','ctl.screen',['mode','screenSize','photoAng'],['grain','lpi'],mandos('xerox','trama')),
  G('copia','A','copia',['dark','toner','gens'],['thr','genSpread','lid','motion'],mandos('xerox','dark','toner','gens','lid','motion')),
  G('dirt','A','ctl.dirt',['dirt'],['hollow','dust','hairs','scratch','prints','smear','fog','streak','band'],mandos('xerox','dirt')),
  G('scan','A','ctl.scan',['scan'],['scanNoise'],mandos('xerox','scan')),
  G('tintas','B','sec.colors',['hand','what','pal','n','box','over','fillCover','fillSeed'],['strength'],()=>gTintas()),
  G('gestos','B','sec.gestures',['sloppy'],['offset','sloppy','cover','slop','wobMm','dry','fast','stroke','strokeAng','overlap','bloom','gran','dryB'],mandos('xerox','gestos')),
  G('papel','B','sec.paper',['paper','paperHex','ptex','ptexAmt'],[],()=>gPapel())],
 stencil:[G('estilo','B','sec.style',[],[],()=>gEstilo()),
  G('plantilla','A','sec.stencils',['dark','cut','bridges','sloppy'],['bridgeMm','facet','misreg','mist'],mandos('stencil','dark','cut','sloppy')),
  G('spray','A','sec.spray',['load','lift','over','drips','splat'],['drop','liftMm','liftScale','dripLen','dripW','splatSize'],mandos('stencil','load','lift','over','drips','splat')),
  G('scan','A','ctl.scan',[],['scanNoise'],()=>finos('stencil',['scanNoise'])),
  G('tintas','B','sec.colors',['mode','n','colors','manual','accent','cloud','cloudHex'],['cloudMm'],()=>gTintas()),
  G('papel','B','sec.support',['sup','supHex','supType'],['supTex'],()=>gPapel())]};
GR.xerox.find(g=>g.id==='gestos').ve=()=>st.x.hand!=='none';
const cambiado=g=>{ const t=tec(), r=REF[t]; if(!r||(g.ve&&!g.ve())) return false; const c=slice(t); if(g.id==='estilo') return difiere(c,r.snap); return g.K.some(k=>difiere(c[k],r.snap[k]))||g.F.some(k=>isMan(t,k)&&seve(t,k)); };
// un ajuste guardado vuelve a lo que puso el estilo
function vuelve(K,F=[]){ const t=tec(), s=JSON.parse(JSON.stringify(REF[t].snap)), o=t==='riso'?st:t==='xerox'?st.x:st.s; for(const k of K){ if(!(k in s)) continue; if(k==='ptex'||k==='ptexAmt') st[k]=s[k]; else o[k]=s[k]; } for(const k of F) fineBack(t,k); if(t==='riso') updateInks(true); else if(t==='xerox') updateMarkers(); syncUI(); schedule(); }
const difK=(...K)=>()=>{ const r=REF[tec()]; return !!r&&K.some(k=>difiere(slice(tec())[k],r.snap[k])); };

// ── armazón
const nu=h('div',{class:'nu',id:'nu'}); let sel=0, vivos=[], dest='img', ultFmt=st.fmt==='social'?'png':st.fmt, plegados=new Set((ls('srl-plegados')||'').split(',').filter(Boolean));
const bAbrir=h('button',{type:'button',class:'palabra abrir',onclick:()=>$('file').click()}), bLab=h('button',{type:'button',class:'palabra marca1',onclick:()=>panel('lab')},'Super Riso Lab');
const bForma=h('button',{type:'button',class:'palabra forma1',onclick:()=>{ if(dior) panel('for'); }});
nombra(bAbrir,()=>T('top.openTitle'),CTRL+'O'); nombra(bLab,()=>N('acerca')); nombra(bForma,()=>T('top.shape'));
const sEj=h('span',{id:'nuEj'}), top_=h('div',{id:'nuTop'},losa(h('div',{class:'losa fila'},tecla('back',()=>N('volver'),'',()=>$('backDio').click(),18),h('div',{class:'raya'}),bLab)),losa(h('div',{class:'losa fila'},bAbrir,h('div',{class:'raya'}),bForma)),sEj);
const tComp=tecla('comparar',()=>N('comparar'),'C',()=>compara()), tLupa=tecla('lupa',()=>N('lupa'),'L',()=>$('loupeBtn').click()), tOjo=tecla('eye',()=>N('ocultar'),'H',()=>oculta(true));
const nSeed=h('input',{class:'num',type:'number',inputmode:'numeric',min:1,max:999,onchange:e=>{ $('seed').value=e.target.value; $('seed').onchange({target:e.target}); },onkeydown:e=>{ if(e.key==='Enter') e.target.blur(); }});
const pTir=losa(h('div',{class:'losa fila',id:'nuTir'},h('label',{}),nSeed,tecla('tirada',()=>N('tirada'),'R',()=>$('reroll').click())));
// Animar: el mismo ajuste que Salida, a la vista. Las ocho tiradas se cuentan en ocho puntos mientras salen
const RUEDA='<svg class="rueda" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">'+[...Array(8)].map((_,i)=>{ const a=i*Math.PI/4; return `<circle cx="${(12+8*Math.sin(a)).toFixed(2)}" cy="${(12-8*Math.cos(a)).toFixed(2)}" r="1.9"/>`; }).join('')+'</svg>';
const bAni=h('button',{type:'button',class:'palabra ani',html:ic('play')+ic('pause')+RUEDA,onclick:()=>anima()},h('span')); nombra(bAni,()=>N('animar'),'A');
const oAni=h('div',{class:'ritmos'}), pAni=losa(h('div',{class:'losa fila',id:'nuAni'},bAni,h('div',{class:'raya'}),oAni));
const pBajo=h('div',{id:'nuBajo'},losa(h('div',{class:'losa fila'},tComp,tLupa,tOjo)),h('div',{class:'junto'},pAni,pTir));
const pTec=h('div',{class:'losa',id:'nuTec',role:'group'},h('i')), cA=h('div',{class:'col'}), cB=h('div',{class:'col'}), pie=h('div',{class:'pie'}), pCarta=losa(h('div',{class:'flota',id:'nuCarta',role:'dialog'})), pSal=losa(h('div',{class:'flota',id:'nuSal',role:'dialog'}));
const con=losa(h('div',{class:'losa',id:'nuCon'},cA,cB,pie,pCarta,pSal)), pan=h('div',{id:'nuPan'},losa(pTec),con);   // la técnica va en su propia losa, encima: se elige primero y no se va al bajar la consola
const PAN={lab:losa(h('div',{class:'panel',id:'nuLab',role:'dialog'})),for:losa(h('div',{class:'panel',id:'nuFor',role:'dialog'})),sal:pSal};
const nom=h('div',{id:'nuNom'}), av=losa(h('div',{class:'losa',id:'nuAviso',role:'status'})), pVuelve=losa(h('div',{class:'losa fila',id:'nuVuelve'},tecla('eyeOff',()=>N('mostrar'),'H',()=>oculta(false))));
const corte=h('div',{id:'nuCorte',role:'slider',tabindex:0},h('i'),h('span'),h('span'));
nu.append(top_,pBajo,pan,PAN.lab,PAN.for,av,nom,pVuelve); document.body.append(nu); $('stage').append(corte);

// ── por pantalla: dónde va la consola, de cuántas columnas, y el hueco que le queda a la hoja
const modo=espera.modo;
function hueco(){ const m=modo(); if(nu.classList.contains('oculta')) return {t:18,r:18,b:18,l:18}; const rat=previewW?previewW/previewH:1.414, area=p=>{ const w=m.W-p.l-p.r,hh=m.H-p.t-p.b; if(w<80||hh<80) return 0; const x=Math.min(w,hh*rat); return x*x/rat; };
  const r=m.vert?12:m.ancho+22, b=m.vert?m.alto+20:12; const sobre={t:60,r,b:b+10+Math.max(40,pBajo.offsetHeight),l:12}; if(m.W<700) return sobre;   // en el móvil los botones van en dos filas de lado a lado: entre ellos no cabe la hoja
  return [sobre,{t:60,r:r+pBajo.lastChild.offsetWidth+12,b,l:12+pBajo.firstChild.offsetWidth+12}].sort((p,q)=>area(q)-area(p))[0]; }
function sitio(anima=true){ espera.sitio(nu.classList.contains('oculta')); const m=modo(), R=document.documentElement; nu.dataset.modo=(m.vert?'vert':'lado')+(m.dos?' dos':' una'); nu.toggleAttribute('data-amplia',m.amplia); R.style.setProperty('--con',(m.vert?0:m.ancho+10)+'px'); R.style.setProperty('--ancho',m.ancho+'px'); R.style.setProperty('--alto',m.alto+'px'); R.style.setProperty('--suelo',(m.vert?m.alto+10:0)+'px');
  const sc=$('scroller'), s=$('stage'), a=s.getBoundingClientRect(), p=hueco(), pad=`calc(env(safe-area-inset-top,0px) + ${p.t}px) ${p.r}px calc(env(safe-area-inset-bottom,0px) + ${p.b}px) ${p.l}px`;
  if(sc._pad===pad) return; sc._pad=pad; sc.style.padding=pad; layout(); const b=s.getBoundingClientRect(); if(!anima||!a.width||!b.width||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  s.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(${a.width/b.width})`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.32,.72,0,1)'}); }
// ── nombres y avisos
let nomT=0, nomE=null;
function nombre(e,rapido){ const t=e._nom&&e._nom(); if(!t||e.getAttribute('aria-expanded')==='true') return; nom.replaceChildren(t); if(e._key&&!rapido) nom.append(h('em',{},e._key)); const r=e.getBoundingClientRect(), w=nom.offsetWidth, x=r.left+r.width/2-w/2, y=r.bottom>innerHeight-48||pBajo.contains(e)?r.top-34:r.bottom+7;
  nom.style.left=Math.max(8,Math.min(innerWidth-w-8,x))+'px'; nom.style.top=y+'px'; nom.classList.add('va'); if(rapido) nomT=setTimeout(callaNom,900); }
function callaNom(){ clearTimeout(nomT); nomE=null; nom.classList.remove('va'); }
const conNom=t=>{ let e=t instanceof Element?t:null; while(e&&e!==nu){ if(e._nom) return e; e=e.parentElement; } return null; };
nu.addEventListener('pointerover',e=>{ if(e.pointerType!=='mouse') return; const el=conNom(e.target); if(el===nomE) return; callaNom(); if(el){ nomE=el; nomT=setTimeout(()=>nombre(el),420); } });
nu.addEventListener('pointerleave',callaNom); nu.addEventListener('pointerdown',callaNom,true);
nu.addEventListener('click',e=>{ if(!TACTIL) return; const el=conNom(e.target); if(el&&(el.classList.contains('gota')||el.dataset.dice)){ callaNom(); requestAnimationFrame(()=>nombre(el,true)); } });
let avT=0; function avisa(pic,txt,ms=3600){ clearTimeout(avT); av.innerHTML=ic(pic); av.append(h('span',{},txt)); av.classList.toggle('gira',pic==='waiting'); av.classList.add('va'); if(ms) avT=setTimeout(()=>av.classList.remove('va'),ms); }
const say0=say; say=function(fn){ let k=null; const t0=T; try{ T=(a,b)=>{ k=a; return t0(a,b); }; fn(); }catch(_){} finally{ T=t0; } say0(fn);
  if(/^st\.(render|original)$/.test(k)){ if(av.classList.contains('gira')) av.classList.remove('va'); if(true) vivos.forEach(f=>f()); return; }
  if(/^(what\.|st\.(framing|preparing|styleApplied))/.test(k)||!k) return; if(/^st\.(technique|openingDior)$/.test(k)) return avisa('waiting',N('prepara'),0);
  if(k==='st.downloaded'||k==='st.saved'){ const n=fn().replace(/^[^:]*:\s*/,''); panel(null); return avisa('done',(LOW_DEV&&k==='st.downloaded'?N('iniciada'):N('descargado'))+' · '+n,4200); }
  avisa(/styleSaved$|styleReplaced$/.test(k)?'done':k==='st.cancelled'?'info':'alert',fn(),/style(Exists|Full)|bad|no[A-Z]/.test(k)?6500:3600); };
// ── regla de puntos
function regla(o){ const e=h('div',{class:'regla',role:'slider',tabindex:0,'aria-label':o.nom,'aria-valuemin':o.min,'aria-valuemax':o.max},h('u'),h('i')); const q=v=>{ v=Math.max(o.min,Math.min(o.max,v)); return +(o.min+Math.round((v-o.min)/o.paso)*o.paso).toFixed(5); };
  const pos=v=>Math.max(0,Math.min(1,(v-o.min)/(o.max-o.min))), viva=()=>{ const v=o.get(), d=o.ref&&o.ref(); e.style.setProperty('--r',typeof d==='number'?pos(d):0); e.style.setProperty('--v',pos(v)); e.setAttribute('aria-valuenow',v); e.setAttribute('aria-valuetext',o.fmt(v)); }; let id=null, x0=0, y0=0, v0=0, va=false;
  const cambia=v=>{ v=q(v); if(v!==o.get()){ o.set(v); viva(); schedule(); } }, pon=x=>{ const r=e.getBoundingClientRect(); cambia(o.min+(x-r.left)/r.width*(o.max-o.min)); };
  // con el dedo no salta: se mueve desde donde está, y solo si el gesto es horizontal (así se puede pasar la página por encima)
  e.addEventListener('pointerdown',v=>{ if(v.button) return; id=v.pointerId; x0=v.clientX; y0=v.clientY; v0=o.get(); va=v.pointerType==='mouse'; e.setPointerCapture(id); if(va){ e.classList.add('va'); pon(v.clientX); } });
  e.addEventListener('pointermove',v=>{ if(v.pointerId!==id) return; if(v.pointerType==='mouse') return pon(v.clientX); const dx=v.clientX-x0, dy=v.clientY-y0; if(!va){ if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy)) return; va=true; x0=v.clientX; e.classList.add('va'); return; } cambia(v0+(v.clientX-x0)/e.offsetWidth*(o.max-o.min)); });
  const fin=v=>{ if(v.pointerId!==id) return; if(v.type==='pointerup'&&!va&&Math.hypot(v.clientX-x0,v.clientY-y0)<14) pon(v.clientX); id=null; e.classList.remove('va'); syncUI(); }; e.addEventListener('pointerup',fin); e.addEventListener('pointercancel',fin);
  e.addEventListener('keydown',v=>{ const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[v.key]; if(!d) return; v.preventDefault(); o.set(q(o.get()+d*o.paso*(v.shiftKey?10:1))); syncUI(); schedule(); }); viva(); vivos.push(viva); return e; }
// ── un ajuste: nombre, regla y valor. Cambiado, el valor va en tinta y es el botón que lo devuelve; la raya de la regla marca de dónde salió
const vuelta=(nombre,dev,...m)=>h('button',{type:'button',class:'val','data-n':nombre,'aria-label':N('devolver')+': '+nombre,onclick:dev},...m,h('i',{html:ic('undo',14)}));
function ajuste(o){ const out=h('output'), b=vuelta(o.nom,()=>{ o.dev(); syncUI(); schedule(); },out), e=h('div',{class:'aj'+(o.fino?' fino':''),'data-k':o.k,title:o.largo&&o.largo!==o.nom?o.largo:null},h('span',{class:'n'},o.nom),regla(o),b);
  const v=()=>{ cifras(out,o.fmt(o.get())); const a=!o.act||!!o.act(), m=a&&!!o.man(); apaga(e,!a); e.classList.toggle('man',m); b.disabled=!m; }; v(); vivos.push(v); return e; }
const principal=(t,c)=>ajuste({k:c.id,act:c.act,nom:c.nom?N(c.nom):N('general'),largo:c.tit?N(c.tit):null,min:0,max:1,paso:c.pasos?1/(c.pasos-1):.01,get:c.get,set:c.set,ref:c.ref,fmt:()=>c.fmt(),man:()=>{ const r=c.ref(); return typeof r==='number'&&Math.abs(r-c.get())>1e-6; },dev:()=>c.dev?c.dev():c.set(c.ref())});
// dos ajustes que nunca hacen falta a la vez (rotulador o acuarela) comparten hueco
function finos(t,keys,c){ const act=k=>seve(t,k,c)&&!(c&&c.act&&!c.act()), uno=k=>{ const [,l,mi,ma,p,f]=FDEF[t][k], corto=(CORTO[LANG==='es'?'es':'en'][t]||{})[k]; return ajuste({k,fino:true,nom:corto||T(l),largo:T(l),min:mi,max:ma,paso:p,act:()=>act(k),get:()=>base0(t)[k],ref:()=>(refFine(t)||{})[k]??base1(t)[k],set:v=>{ fineOf(t)[k]=v; },fmt:f,man:()=>isMan(t,k),dev:()=>fineBack(t,k)}); };
  return (keys||[]).flatMap(k=>{ if(!Array.isArray(k)) return [uno(k)]; const L=k.map(uno), v=()=>{ const n=Math.max(0,k.findIndex(q=>seve(t,q,c))); L.forEach((e,i)=>e.hidden=i!==n); }; v(); vivos.push(v); return L; }); }
// unas pocas opciones, todas a la vista
const op=(txt,es,fn,no)=>{ const x=h('button',{type:'button',class:'op',onclick:fn},txt), v=()=>{ on(x,es()); if(no) x.disabled=!!no(); }; v(); vivos.push(v); return x; };
function ops(id,filtro){ return [...$(id).querySelectorAll('button')].filter(b=>!b.hidden&&(!filtro||filtro(b))).map(b=>op(b.textContent,()=>b.getAttribute('aria-pressed')==='true',()=>b.click(),()=>b.disabled)); }
const opsSel=id=>{ const s=$(id); return [...s.options].map(o=>op(o.textContent,()=>s.value===o.value,()=>{ s.value=o.value; s.onchange(); })); };
function elige(nombre,L,{K,larga,tres,act}={}){ const e=h('div',{class:'aj el'+(larga?' larga':'')+(tres?' tres':''),role:'group','aria-label':nombre},h('span',{class:'n'},nombre),h('div',{class:'ops'},...L)); if(K){ const b=vuelta(nombre,()=>vuelve(K)), m=difK(...K), v=()=>{ const x=m(); e.classList.toggle('man',x); b.disabled=!x; }; v(); vivos.push(v); e.append(b); } if(act){ const v=()=>apaga(e,!act()); v(); vivos.push(v); } return e; }
function mando(t,c){ const S=(c.seg||[]).map(s=>elige(N(SEG[s][0]),ops(s),{act:c.segOn&&c.segOn[s],K:[SEG[s][1]],larga:s==='xAng',tres:s==='xMode'})), P=(c.solo?[]:[principal(t,c)]), f=finos(t,c.keys,c); const q=par(f); return c.segTras?[...P,...S,q]:[...S,...P,q]; }
const par=L=>L.length?h('div',{class:'par'},...L):null;
const SEG={screen:['tipo','screen'],xMode:['tipo','mode'],xAng:['ctl.angle','photoAng'],sBridges:['ctl.bridges','bridges']};
// «Cuántas», en la cabecera del grupo, junto a ↺. Con los colores puestos a mano dice cuántos hay, apagado
const CNT={riso:['cntRiso','cuantas'],xerox:['cntX','cuantos'],stencil:['cntS','cuantos']};
function cuantas(){ const t=tec(), id=CNT[t][0], txt=N(CNT[t][1]), el=$(id), b=h('b'), a=tecla('menos',()=>T('cnt.minus'),'',()=>stepCounter(id,-1),16), z=tecla('plus',()=>T('cnt.plus'),'',()=>stepCounter(id,1),16), e=h('div',{class:'cuantas',role:'group','aria-label':txt},h('span',{},txt),a,b,z);
  const v=()=>{ const no=el.classList.contains('ghost')||(t==='xerox'&&st.x.hand==='none'), n=no&&t!=='stencil'?mineral().length:+el.getAttribute('aria-valuenow'); cifras(b,n); a.disabled=no||n<=+el.getAttribute('aria-valuemin'); z.disabled=no||n>=+el.getAttribute('aria-valuemax'); e.classList.toggle('off',no); }; v(); vivos.push(v); return e; }
// «Guardar el mío», también en la cabecera: la lista de estilos crece por debajo. El nombre se escribe ahí mismo
function guardar(){ const e=h('div',{class:'guarda'}), v=()=>{ if(e._g===guardando) return; e._g=guardando; const i=guardando?h('input',{maxlength:28,placeholder:N('nombre'),'aria-label':T('style.name'),onkeydown:q=>{ if(q.key==='Enter') guarda(i.value); if(q.key==='Escape'){ q.stopPropagation(); guardando=false; v(); } },onblur:q=>{ if(!i.value.trim()&&guardando&&!e.contains(q.relatedTarget)){ guardando=false; setTimeout(v); } }}):null;
    e.replaceChildren(...(i?[i,h('button',{type:'button',class:'capsula',onclick:()=>guarda(i.value)},T('style.save'))]:[h('button',{type:'button',class:'nueva',html:ic('plus',14),onclick:()=>{ guardando=true; v(); e.querySelector('input').focus(); }},h('span',{},N('guardar')))])); }; v(); vivos.push(v); return e; }
PICTOS.menos={line:'M5 12L19 12',solid:''};
const cabeza=(t,cierra,...m)=>h('div',{class:'cabeza'},h('b',{},t),...m,nombra(h('button',{type:'button',class:'tecla',html:ic('close',18),onclick:cierra}),()=>N('cerrar'),'Esc'));

// ── los grupos: se pliegan por su título y el Lab lo recuerda
let puestos=[], conF='', plegando=false;
const firma=g=>JSON.stringify([g.id,LANG,g.id==='estilo'?mineOf(mineLoad(),tec()).map(p=>clave(tec(),0,p)):0,
  g.id==='tintas'?[mineral().map(x=>[x.hex,x.nom]),sumable(),markers.what,markers.zones,st.x.hand,st.s.cloud]:0]);
function llenaG(p){ vivos=vivos.filter(v=>!p.v.includes(v)); const n=vivos.length; p.in.replaceChildren(...p.g.hace().flat(9).filter(Boolean)); p.v=vivos.slice(n); }
// si la consola está bajada y su contenido encoge, el tope de bajada movería lo que se toca: un hueco al final lo sujeta, y se va al subir
for(const c of [cA,cB]) c._cola=h('div',{class:'cola'});
const ajustaCola=(c,y=c.scrollTop)=>{ const q=c._cola, alto=c.scrollHeight-q.offsetHeight, falta=Math.max(0,Math.ceil(y+c.clientHeight-alto)), H=y>0?falta:0; if(q._h!==H){ q._h=H; q.style.height=H+'px'; } if(c.scrollTop!==y) c.scrollTop=y; };
function pliega(id,v){ v=v??!plegados.has(id); if(v) plegados.add(id); else plegados.delete(id); ls('srl-plegados',[...plegados].join()); const p=puestos.find(q=>q.g.id===id), c=p&&p.el.parentNode; if(c&&v&&c.scrollTop){ const q=c._cola; q._h=(q._h||0)+p.in.offsetHeight+8; q.style.height=q._h+'px'; } plegando=true; pintaCon(); plegando=false; if(c) setTimeout(()=>ajustaCola(c),320); }
function monta(g){ const t=()=>N(g.tit), b=h('button',{type:'button',class:'gt',html:ic('chevronDown',14),onclick:()=>pliega(g.id)}), d=nombra(h('button',{type:'button',class:'val',onclick:()=>{ if(g.id==='estilo') $('styleBack').click(); else vuelve(g.K,g.F.filter(k=>seve(tec(),k))); }},h('i',{html:ic('undo',14)})),()=>g.id==='estilo'?N('soltar'):N('devolverG')+' '+t()), i=h('div',{class:'gi'}), n=vivos.length, ex=g.id==='tintas'?cuantas():g.id==='estilo'?guardar():g.id==='papel'&&arribaRel()?ajRelieve():null; b.prepend(h('span',{},t()));
  return {g,b,d,in:i,v:[],vh:vivos.slice(n),f:'',el:h('section',{class:'gr','data-g':g.id,'aria-label':t()},h('div',{class:'gh'},b,ex||'',d),h('div',{class:'gb'},i))}; }
function pintaCon(){ const m=modo(), ys=[cA.scrollTop,cB.scrollTop], O=st.tech==='orig', k=[st.tech,LANG,m.dos,m.amplia].join(); if(conF!==k){ conF=k; cierraCarta(); ys[0]=ys[1]=0; puestos.forEach(p=>{ vivos=vivos.filter(v=>!p.v.includes(v)&&!p.vh.includes(v)); }); puestos=O?[]:GR[tec()].map(monta); cA.replaceChildren(...puestos.filter(p=>!m.dos||p.g.lado==='A').map(p=>p.el)); cB.replaceChildren(...puestos.filter(p=>m.dos&&p.g.lado==='B').map(p=>p.el)); if(O) cA.append(h('p',{class:'nota sola'},N('sinAjustes'))); cA.append(cA._cola); cB.append(cB._cola); }
  con.dataset.t=st.tech; for(const p of puestos){ const f=firma(p.g); if(p.f!==f){ p.f=f; llenaG(p); if(p.g.id==='estilo') setTimeout(pruebas,60); } const pl=plegados.has(p.g.id); p.el.classList.toggle('plegado',pl); on(p.b,!pl,'aria-expanded'); p.el.querySelector('.gb').inert=pl; } if(!plegando) [cA,cB].forEach((c,i)=>ajustaCola(c,ys[i])); pintaEstilos(); pintaPie(); pintaCarta(); vivaG(); }
function vivaG(){ for(const p of puestos){ const c=cambiado(p.g); p.el.classList.toggle('man',c); p.d.disabled=!c; } }
const ve=id=>{ const p=puestos.find(q=>q.g.id===id); if(!p) return; if(plegados.has(id)) pliega(id,false); const c=p.el.parentNode; c.scrollTo({top:p.el.offsetTop-c.offsetTop,behavior:'smooth'}); };

// ── estilos: la previa es tu imagen, impresa en pequeño
let guardando=false;
function gEstilo(){ const t=tec(), M=mineOf(mineLoad(),t), cel=(k,nm,p)=>{ const b=h('button',{type:'button',class:'est','data-k':clave(t,k,p),onclick:()=>{ cierraCarta(); if(p) mineApply(p); else document.querySelector(`#styles [data-k="${k}"],#stylesMore [data-k="${k}"]`).click(); }},h('span',{class:'hoja'}),h('span',{class:'nm'},nm)); b._k=k; b._p=p; return p?h('div',{class:'mio'},b,nombra(h('button',{type:'button',class:'quita',html:ic('close',14),onclick:()=>{ mineStore(mineLoad().filter(z=>!sameMine(z,p))); renderMine(); syncUI(); }}),()=>N('borrar')+': '+p.name)):b; };
  return [h('div',{class:'ests'},...Object.entries(TAB(t)).map(([k,s])=>cel(k,T(s.label))),...M.map(p=>cel(null,p.name,p)))]; }
function pintaEstilos(){ const t=tec(), r=REF[t], act=r&&r.mine?mineOf(mineLoad(),t).find(p=>p.name===r.name):null, key=r?(r.mine?act&&clave(t,0,act):clave(t,r.key)):null; con.querySelectorAll('.est[data-k]').forEach(b=>on(b,b.dataset.k===key));
  // un nombre mío que no cabe en dos líneas junto a la × ocupa dos huecos de la rejilla
  con.querySelectorAll('.mio').forEach(m=>{ const n=m.querySelector('.nm'); m.classList.remove('ancho'); m.classList.toggle('ancho',n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth); }); }

// ── tintas: filas con su muestra; al tocar una se abre la carta, encima de la consola y sin tapar la hoja
// el motor guarda una tinta como «RisoFederal Blue»; aquí se lee Federal Blue
const llama=n=>colorName(n).replace(/^Riso(?=[A-Z])/,'');
const mineral=()=>{ const t=tec(); if(t==='riso') return (inks?inks.inks:[]).map((x,i)=>({hex:x,nom:inks.names[i]?llama(inks.names[i]):x.toUpperCase()}));
  if(t==='xerox') return (markers.rows||[]).map(r=>({hex:r.hex,nom:r.name?colorName(r.name):r.hex.toUpperCase(),r})); if(!analysis) return []; const L=sLayers().layers.map((l,i)=>({hex:l.hex,nom:sprayName(l.hex)?T(sprayName(l.hex)):l.hex.toUpperCase(),capa:l.name,i})); if(st.s.cloud==='color') L.push({hex:st.s.cloudHex,nom:sprayName(st.s.cloudHex)?T(sprayName(st.s.cloudHex)):T('layer.cloud'),capa:T('layer.cloud'),i:'cloud'}); return L; };
const sumable=()=>{ const t=tec(); return t==='riso'?!!inks&&inks.inks.length<8:t==='xerox'&&markers.what==='fill'&&(markers.rows||[]).length<6; };
// los huecos del máximo, siempre: 8 tintas de Riso, 6 colores de Fotocopia y 6 de Stencil (cuatro tonos, el acento y la nube)
const HUECOS={riso:8,xerox:6,stencil:6}, aMano=()=>st.x.hand!=='none', enHuecos=()=>markers.what==='fill';
function filas(){ const t=tec(), M=mineral(), g=h('div',{class:'tins'},...M.map((x,i)=>{ const b=h('button',{type:'button',class:'tin','data-i':i,title:x.capa||null,html:gota(x.hex,i+1,10),onclick:e=>abreCarta(i,!e.detail)},h('span',{},x.nom)), v=()=>on(b,cartaAb&&sel===i,'aria-expanded'); v(); vivos.push(v); return b; }));
  if(sumable()){ const b=h('button',{type:'button',class:'tin mas','data-i':-1,html:`<span class="ci">${ic('plus',16)}</span>`,onclick:()=>abreCarta(-1)},h('span',{},t==='riso'?N('otraTinta'):N('otroColor'))), v=()=>on(b,cartaAb&&sel<0,'aria-expanded'); v(); vivos.push(v); g.append(b); }
  while(g.children.length<HUECOS[t]) g.append(h('i',{class:'tin'})); if(t==='xerox'){ if(!enHuecos()&&!markers.zones) g.append(h('p',{class:'nota'},T('xnote.noZones'))); const v=()=>apaga(g,!aMano()); v(); vivos.push(v); } return g; }
function gTintas(){ const t=tec();
  if(t==='riso') return [filas(),elige(T('ctl.source'),opsSel('inkMode'),{K:['inkMode','manual'],larga:true})];
  if(t==='xerox'){ const rep=h('button',{type:'button',class:'capsula hueca',onclick:()=>$('xReroll').click()},T('ctl.shuffle')), vr=()=>apaga(rep,!aMano()||!enHuecos()); vr(); vivos.push(vr);
    return [elige(N('con'),ops('xHand'),{K:['hand'],larga:true}),filas(),h('div',{class:'conb'},elige(T('ctl.what'),ops('xWhat'),{K:['what'],larga:true,act:aMano}),rep),elige(T('ctl.source'),opsSel('xPal'),{K:['pal','over'],larga:true,act:()=>aMano()&&!enHuecos()}),
      par([ajuste({k:'fillCover',fino:true,nom:N('huecos'),largo:T('ctl.fill'),min:.2,max:1,paso:.01,act:()=>aMano()&&enHuecos(),get:()=>st.x.fillCover,ref:()=>REFV('xerox','fillCover'),set:v=>{ $('xFill').value=v; $('xFill').oninput(); },fmt:pct,man:()=>REFV('xerox','fillCover')!==st.x.fillCover,dev:()=>{ $('xFill').value=REFV('xerox','fillCover'); $('xFill').oninput(); }}),...finos('xerox',['strength'],{act:aMano})])]; }
  return [elige(N('cortadas'),ops('sMode'),{K:['mode'],larga:true}),filas(),elige(T('ctl.accent'),ops('sAccent'),{K:['accent'],act:()=>$('sAccBox').style.display!=='none'}),elige(T('ctl.source'),opsSel('sColors'),{K:['colors','manual'],larga:true,act:()=>$('sSrcRow').style.display!=='none'}),elige(T('ctl.cloud'),ops('sCloud'),{K:['cloud','cloudHex'],larga:true}),...finos('stencil',['cloudMm'])]; }
let cartaAb=false, vCar=[], ancla=0;
function abreCarta(i,teclado){ if(cartaAb&&sel===i) return cierraCarta(); sel=i; ancla=i<0?mineral().length:i; cartaAb=true; callaNom(); if(abierto) panel(null); pCarta._f=''; pintaCarta(); leve(); if(teclado){ const b=pCarta.querySelector('.red [tabindex="0"]'); if(b) b.focus({preventScroll:true}); } }
function cierraCarta(){ if(!cartaAb) return; cartaAb=false; if(pCarta.contains(document.activeElement)){ const b=con.querySelectorAll('.tins .tin')[ancla]; if(b) b.focus({preventScroll:true}); } vivos=vivos.filter(v=>!vCar.includes(v)); vCar=[]; pCarta.classList.remove('abierto'); leve(); }
function pintaCarta(){ if(!cartaAb) return; const L=mineral(); if(sel>=L.length) sel=L.length-1; if(!L.length) return cierraCarta(); const f=JSON.stringify([tec(),sel,LANG,L.map(x=>[x.hex,x.nom]),markers.what]); if(pCarta._f!==f){ pCarta._f=f; const y=pCarta.scrollTop, foco=!!document.activeElement.closest('.red'); vivos=vivos.filter(v=>!vCar.includes(v)); const n=vivos.length; pCarta.replaceChildren(...hazCarta(L)); vCar=vivos.slice(n); pCarta.scrollTop=y; if(foco){ const r=pCarta.querySelector('.red'); if(r) r.children[enRed].focus({preventScroll:true}); } }
  // debajo de la tinta si cabe; si no, encima. Con dos columnas, en la de al lado
  const m=modo(), c=con.getBoundingClientRect(), b=con.querySelectorAll('.tins .tin')[ancla], r=b?b.getBoundingClientRect():c; if(m.dos&&!m.vert){ const x=cA.getBoundingClientRect(); pCarta.style.left=x.left-c.left+8+'px'; pCarta.style.width=x.width-16+'px'; } else { const w=Math.min(c.width-16,tec()==='riso'&&m.dos?540:1e4); pCarta.style.width=w+'px'; pCarta.style.left=Math.max(8,Math.min(r.left-c.left,c.width-w-8))+'px'; }
  pCarta.style.maxHeight=c.height-16+'px'; { const v=pCarta.querySelector('.carta canvas'); if(v){ const w=v.parentNode.clientWidth, a=celda(w,c.height-16-42-10); if(v._a!==a||v._w!==w){ v._a=a; v._w=w; v._f=''; v.width=w*2; v.height=(a*FAMILIAS.length+2*PADC)*2; } } } const a=pCarta.offsetHeight, de=r.bottom-c.top+4, en=r.top-c.top-a-4, tope=c.height-a-8; pCarta.style.top=Math.max(8,m.dos&&!m.vert?Math.min(r.top-c.top-4,tope):Math.max(8,de<=tope?de:en>=8?Math.min(en,tope):tope))+'px'; pCarta.classList.add('abierto'); }
// tintas: la carta está impresa con esta misma máquina, sobre el papel puesto
// por familias, una por fila y desde la izquierda. Solo es el orden en que se enseñan: la lista del motor no cambia
const FAMILIAS=['Bisque,Light Mauve,Bubble Gum,Fluorescent Pink,Dark Mauve,Cranberry,Maroon,Burgundy',
  'Fluorescent Orange,Red,Fluorescent Red,Scarlet,Bright Red,Crimson,Marine Red',
  'Sunflower,Melon,Apricot,Paprika,Pumpkin,Orange',
  'Yellow,Fluorescent Yellow,Light Lime,Bright Olive Green,Metallic Gold,Flat Gold,Bright Gold',
  'Copper,Brick,Brown,Mahogany',
  'Mist,Fluorescent Green,Kelly Green,Green,Ivy,Emerald,Grass',
  'Moss,Slate,Forest,Hunter Green,Spruce',
  'Mint,Sea Foam,Turquoise,Light Teal,Teal,Pine,Smoky Teal,Lagoon',
  'Aqua,Cornflower,Sky Blue,Blue,Sea Blue,Lake,Medium Blue,Federal Blue',
  'Violet,Orchid,Purple,Plum,Grape,Raisin,Indigo',
  'Granite,Gray,Light Gray,Charcoal,Steel,Midnight,Black'].map(f=>f.split(','));
const COLS=Math.max(...FAMILIAS.map(f=>f.length)), RIS=FAMILIAS.flatMap((f,r)=>f.map((n,c)=>{ const t=R.RISO.find(x=>llama(x[0])===n); return {n:t[0],v:n,h:t[1],r,c}; }));
// la altura de cada tinta: la suya o, si no cabe la carta entera, la que quepa
const PADC=8, celda=(w,alto)=>Math.min(Math.round((w-2*PADC)/COLS*1.12),Math.floor((alto-2*PADC)/FAMILIAS.length));
// las flechas siguen la cuadrícula: a los lados, dentro de la familia; arriba y abajo, a la misma altura o, si esa familia es más corta, a su última
let enRed=0; function flechas(e){ const d={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0],Home:[0,-9],End:[0,9]}[e.key]; if(!d||e.ctrlKey||e.metaKey||e.altKey) return; e.preventDefault(); e.stopPropagation(); const B=e.currentTarget.children, q=RIS[[...B].indexOf(document.activeElement)]; if(!q) return; const r=Math.max(0,Math.min(FAMILIAS.length-1,q.r+d[0])); if(d[0]&&r===q.r) return; if(!d[0]||flechas.q!==q) flechas.c=null; const c0=d[0]?flechas.c??(flechas.c=q.c):q.c+d[1], c=Math.max(0,Math.min(FAMILIAS[r].length-1,c0)); const i=RIS.findIndex(x=>x.r===r&&x.c===c); flechas.q=RIS[i]; B[i].focus({preventScroll:true}); }
const fija=(b,ve)=>{ if(!ve){ b.disabled=true; b.style.visibility='hidden'; } return b; };
function hazCarta(L){ const t=tec(), x=L[sel], extra=[], D=[];
  if(t==='riso'){ extra.push(fija(tecla('trash',()=>N('quitar'),'',()=>{ toManual(); const j=st.manual.findIndex(q=>q[0]===(inks.names[sel]||'')&&q[1]===inks.inks[sel]); st.manual.splice(j<0?sel:j,1); cierraCarta(); refreshInks(); },20),x&&L.length>1));
    const cv=h('canvas',{'aria-hidden':true}), red=h('div',{class:'red',style:`grid-template:repeat(${FAMILIAS.length},1fr)/repeat(${COLS},1fr)`,onkeydown:flechas}); RIS.forEach((q,i)=>{ const b=h('button',{type:'button',title:q.v,'aria-label':q.v,style:`grid-area:${q.r+1}/${q.c+1}`,tabindex:i?-1:0,onfocus:()=>{ enRed=i; for(const x of red.children) x.tabIndex=x===b?0:-1; },onclick:()=>ponTinta(q.n,q.h)}); red.append(b); const v=()=>{ on(b,sel>=0&&inks&&inks.inks[sel]===q.h&&(inks.names[sel]||q.n)===q.n); b.classList.toggle('usa',!!inks&&inks.inks.includes(q.h)&&b.getAttribute('aria-pressed')!=='true'); }; v(); vivos.push(v); }); { const p=red.querySelector('[aria-pressed=true]'); if(p){ red.children[0].tabIndex=-1; p.tabIndex=0; } }
    D.push(h('div',{class:'carta'},cv,red)); requestAnimationFrame(()=>carta(cv)); vivos.push(()=>carta(cv)); }
  else if(t==='xerox'){ const f=markers.what==='fill'; extra.push(f?fija(tecla('trash',()=>N('quitarC'),'',()=>{ st.x.box=markers.rows.map(q=>[q.name,q.hex]); st.x.box.splice(sel,1); cierraCarta(); xRefresh(); },20),x&&x.r&&L.length>1):fija(tecla('undo',()=>T('plate.resetAria'),'',()=>{ delete st.x.over[x.r.over]; xRefresh(); },18),x&&x.r&&x.r.over));
    const g=h('div',{class:'botes'}); gamaNow().list.forEach(([n,hx],i)=>{ const b=nombra(h('button',{type:'button',class:'gota',html:gota(hx,i+3,11.5),onclick:()=>{ const M=markers.rows||[]; if(!f){ const r=M[sel]||M[0]; if(!r) return; if(r.over) delete st.x.over[r.over]; st.x.over[r.zone]=[n,hx]; } else { const box=M.map(q=>[q.name,q.hex]); if(sel<0){ box.push([n,hx]); sel=box.length-1; } else box[sel]=[n,hx]; st.x.box=box; } xRefresh(); }}),()=>colorName(n)); on(b,x&&x.hex===hx); g.append(b); }); D.push(g); }
  else for(const [,ns] of SPRAY_FAM){ const g=h('div',{class:'botes'}); ns.forEach((n,i)=>{ const hx=SPRAYS.find(q=>q[0]===n)[1], b=nombra(h('button',{type:'button',class:'gota',html:gota(hx,i+5,11.5),onclick:()=>{ if(!x) return; if(x.i==='cloud') st.s.cloudHex=hx; else { st.s.manual=sLayers().layers.map(l=>l.hex); st.s.manual[x.i]=hx; } syncUI(); schedule(); }}),()=>T(n)); on(b,x&&x.hex===hx); g.append(b); }); D.push(g); }
  return [cabeza(sel<0?(t==='riso'?N('otraTinta'):N('otroColor')):x.nom,cierraCarta,...extra),h('div',{class:'dentro'},...D)]; }
function ponTinta(n,hx){ toManual(); if(sel<0) st.manual.push([n,hx]); else { const a=inks.names[sel]||'', b=inks.inks[sel], j=st.manual.findIndex(q=>q[0]===a&&q[1]===b); st.manual[j<0?sel:j]=[n,hx]; } updateInks(true); sel=Math.max(0,inks.inks.findIndex((q,i)=>q===hx&&inks.names[i]===n)); syncUI(); schedule(); }
// ── impresiones pequeñas, con el motor de verdad
const lienzo=(w,hh)=>{ const c=document.createElement('canvas'); c.width=w; c.height=hh; return c; }, blanco=(w,hh)=>{ const c=lienzo(w,hh), x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,w,hh); return c; };
const pausa=()=>new Promise(r=>setTimeout(r,0));
// lo pequeño espera siempre a que la hoja grande esté impresa
let impresas=0, hecha=''; const libre=async()=>{ while(impresas||nav||exporting||(hecha!==st.tech&&st.tech!=='orig')) await new Promise(r=>setTimeout(r,60)); };
let cartaV=0;
async function carta(cv){ if(!eng||!cv.isConnected) return; const f=JSON.stringify([cv._w,cv._a,st.paper,st.paperHex,st.screen,st.screenSize,st.imperfection,st.scan,st.fine,st.ptex,st.ptexAmt]); if(!cv._a||cv._f===f) return; cv._f=f; const yo=++cartaV; await new Promise(r=>setTimeout(r,120)); await libre(); if(yo!==cartaV) return;
  const k=2, W=cv.width, H=cv.height, pad=PADC*k, w=(W-2*pad)/COLS, alto=cv._a*k, px=5.2, P=(i,o)=>Object.assign(baseParams(),st.fine,{pxmm:px,scanBlur:.35,inks:[i.h],names:[i.n],opac:[R.opacityFor(i.n,i.h)],srcPaper:[1,1,1],seed:st.seed},o);
  const src=blanco(W,H), sx=src.getContext('2d'), out=lienzo(W,H), ox=out.getContext('2d'); ox.drawImage(await R.renderImage(eng,src,W,H,P(RIS[RIS.length-1]),{}),0,0); const ens=()=>{ if(yo!==cartaV||!cv.isConnected) return; if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; } cv.getContext('2d').drawImage(out,0,0); };
  ens();
  for(let i=0;i<RIS.length;i++){ const q=RIS[i], x=Math.round(pad+q.c*w), y=pad+q.r*alto, m=3*k; sx.fillStyle='#fff'; sx.fillRect(0,0,W,H); const g=sx.createLinearGradient(0,y+m,0,y+alto-m), c=R.hex2rgb(q.h).map(v=>Math.round(v*255)); g.addColorStop(0,q.h); g.addColorStop(.42,q.h); g.addColorStop(1,`rgb(${c.map(v=>Math.round(v+(255-v)*.86))})`); sx.fillStyle=g; sx.beginPath(); sx.roundRect(x+m,y+m,w-2*m,alto-2*m,[7,10,8,12]); sx.fill();
    const X0=Math.max(0,x), Y0=Math.max(0,y), rw=Math.min(Math.ceil(w),W-X0), rh=Math.min(alto,H-Y0); ox.drawImage(await R.renderImage(eng,src,W,H,P(q),{region:{x:X0,y:Y0,w:rw,h:rh}}),X0,Y0); if(i%16===15){ await pausa(); if(yo!==cartaV||!cv.isConnected) return; } }
  await textura(out,st.ptex,st.ptexAmt,px); if(yo===cartaV) ens(); }
// la textura del papel, a la manera de paperOn, en una hoja pequeña
async function textura(c,k,amt,pxmm){ if(k==='none'||!(amt>0)) return; const im=await ptexLoad(k).catch(()=>null); if(!im) return; const [,mm,f]=PTEX[k], n=im.width, W=c.width,H=c.height, t=lienzo(W,H), x=t.getContext('2d'), s=mm*pxmm/n, p=x.createPattern(im,'repeat'); p.setTransform(new DOMMatrix([s,0,0,s,0,0])); x.fillStyle=p; x.imageSmoothingQuality='high'; x.fillRect(0,0,W,H);
  const g=x.getImageData(0,0,W,H).data, cx=c.getContext('2d'), I=cx.getImageData(0,0,W,H), d=I.data, q=f*amt; for(let i=0;i<d.length;i+=4){ const z=(g[i]-128)/32*1.5, m=Math.max(0,1+q*z); for(let j=0;j<3;j++) d[i+j]=Math.min(255,d[i+j]*m); } cx.putImageData(I,0,0); }
async function hojaBlanca(t,k,w,hh,o={}){ await libre(); if(!eng||!analysis) return null; const px=o.px||3.2, keep=JSON.stringify(st), sm=[sMaps,sMapKey]; let p; const src=blanco(w,hh);
  try{ if(t==='riso'){ if(k!=='custom') st.paper=k; else st.paper='custom'; p=Object.assign(baseParams(),st.fine,{pxmm:px,scanBlur:.3,inks:['#000000'],names:['Black'],opac:[1],srcPaper:[1,1,1],seed:1}); }
    else if(t==='xerox'){ st.x.paper=k; p=Object.assign(xparams(px,1),{hand:0,lid:0,motion:0,dust:.1,hairs:0,scratch:0,prints:0,smear:0,streak:0,band:0,fog:0,srcPaper:[1,1,1]}); }
    else { st.s.sup=k; const b=Object.assign(sBase(),st.s.fine,{cloud:0,drips:0,splat:0,over:0,lift:0,mist:0,drop:0,scanNoise:0},o.supTex?{supTex:o.supTex}:{}), L=[{kind:0,thr:.03,hex:(SUPPORTS[k]||{hex:st.s.supHex}).hex,name:'',op:1,ch:0}]; p=Object.assign(b,{pxmm:px,scanBlur:.3,layers:L,accKey:null,srcPaper:[1,1,1],seed:1,maps:R.stencilMaps(src,{layers:L,accKey:null,cut:b.cut,bridges:false,bridgeMm:1,drips:0,dripLen:0,dripW:1,splat:0,splatSize:1,cloud:0,cloudMm:18,seed:1,printW:w/px,srcPaper:[1,1,1]})}); } }
  catch(e){ console.warn('[hoja]',e); p=null; } finally{ stReset(keep); [sMaps,sMapKey]=sm; }
  let c; try{ c=await R.renderImage(eng,src,w,hh,p,{}); }catch(e){ console.warn('[hoja]',e); c=blanco(w,hh); const x=c.getContext('2d'); x.fillStyle=(t==='stencil'?(SUPPORTS[k]||{hex:st.s.supHex}).hex:t==='xerox'?(XPAPERS[k]||{paper:st.x.paperHex}).paper:(PAPERS[k]||{paper:st.paperHex}).paper); x.fillRect(0,0,w,hh); }
  if(t!=='stencil') await textura(c,o.tex??st.ptex,o.amt??st.ptexAmt,px); return c; }
const pone=(i,c)=>{ if(c) i.replaceChildren(c); };
// ── papel y textura: muestra y nombre, con la pieza de los estilos. El color, una hoja en blanco impresa con el motor
// La muestra de textura es un recorte del papel de verdad, a la escala (px por mm) donde mejor se lee cada una y con el contraste igualado: la hoja que se imprime no pasa por aquí
const VER={natural:[1.2,.07],prensa:[6.5,.06],acuarela:[9,.1],washi:[4.5,.09],reciclado:[5.5,.1],kraft:[2.6,.09],verjurado:[2.1,.09]};
// las superficies de Stencil las pinta el motor, también a su escala: la onda del cartón, la trama del lienzo, la veta de la madera
const VERS={wall:[4,.055],wallw:[4,.05],dark:[4,.1],card:[1.2,.075],canvas:[6.5,.06],wood:[1.5,.1],paper:[4,0]};
const contrasta=(d,n,fu,base=1)=>{ const m=[0,0,0]; for(let i=0;i<d.length;i++) if(i%4<3) m[i%4]+=d[i]/n; const l=m[0]*.3+m[1]*.6+m[2]*.1; let v=0; for(let i=0;i<d.length;i+=4) v+=(d[i]*.3+d[i+1]*.6+d[i+2]*.1-l)**2/n; const g=fu*l/(Math.sqrt(v)||1); for(let i=0;i<d.length;i++) if(i%4<3) d[i]=m[i%4]*base+(d[i]-m[i%4])*g; };
async function superficie(k,z,w,hh){ const [px,fu]=VERS[k]||[4,0], c=await hojaBlanca('stencil',k,Math.round(w*z),Math.round(hh*z),{px:px*z,supTex:fu?1.5:0}); if(c&&fu){ const x=c.getContext('2d'), I=x.getImageData(0,0,c.width,c.height); contrasta(I.data,c.width*c.height,fu,.97); x.putImageData(I,0,0); } return c; }
const DPR=()=>Math.min(3,Math.max(1,devicePixelRatio||1)), talla=()=>modo().amplia?[46,36]:[50,38];
async function relieve(k,hex){ const z=DPR(), [w,hh]=talla(), c=lienzo(Math.round(w*z),Math.round(hh*z)), x=c.getContext('2d'), W=c.width,H=c.height; x.fillStyle=hex; x.fillRect(0,0,W,H); const im=k==='none'?null:await ptexLoad(k).catch(()=>null); if(!im) return c;
  const [px,fu]=VER[k]||[4,.08], t=lienzo(W,H), y=t.getContext('2d'), s=PTEX[k][1]*px*z/im.width, p=y.createPattern(im,'repeat'); p.setTransform(new DOMMatrix([s,0,0,s,0,0])); y.fillStyle=p; y.imageSmoothingQuality='high'; y.fillRect(0,0,W,H);
  const g=y.getImageData(0,0,W,H).data, I=x.getImageData(0,0,W,H), d=I.data, n=W*H; let m=0,v=0; for(let i=0;i<g.length;i+=4) m+=g[i]/n; for(let i=0;i<g.length;i+=4) v+=(g[i]-m)**2/n; v=Math.sqrt(v)||1;
  for(let i=0;i<d.length;i+=4){ const q=.92*(1+(g[i]-m)/v*fu); for(let j=0;j<3;j++) d[i+j]=Math.min(255,d[i+j]*q); } x.putImageData(I,0,0); return c; }
function rotulo(nombre,K){ const b=vuelta(nombre,()=>vuelve(K)), e=h('div',{class:'aj dato'},h('span',{class:'n'},nombre),b), m=difK(...K), v=()=>{ const x=m(); e.classList.toggle('man',x); b.disabled=!x; }; v(); vivos.push(v); return e; }
// «Relieve»; en Fotocopia y en pantalla muy ancha sube a la cabecera de Papel, como «Cuántos» en Colores: así cabe todo sin bajar
const arribaRel=()=>tec()==='xerox'&&modo().amplia;
function ajRelieve(){ const t=tec(), ref=()=>REFV(t,'ptexAmt'); return ajuste({k:'ptexAmt',fino:true,act:()=>st.ptex!=='none',nom:N('relieve'),min:0,max:2,paso:.05,get:()=>st.ptexAmt,ref,set:v=>{ st.ptexAmt=v; },fmt:pct,man:()=>ref()!==undefined&&ref()!==st.ptexAmt,dev:()=>{ st.ptexAmt=ref(); }}); }
function gPapel(){ let rel=null; const t=tec(), D=[], S=t==='stencil', id=t==='riso'?'papers':t==='xerox'?'xPapers':'sSups', cus=t==='riso'?'paperCustom':t==='xerox'?'xPaperCustom':'sSupCustom', TB=t==='riso'?PAPERS:t==='xerox'?XPAPERS:SUPPORTS, act=()=>t==='riso'?st.paper:t==='xerox'?st.x.paper:st.s.sup;
  const pieza=(nom,i,fn)=>h(fn?'button':'label',fn?{type:'button',class:'est pliego',onclick:fn}:{class:'est pliego'},i,h('span',{class:'nm'},T(nom))), hoja=()=>h('span',{class:'hoja'}), z=DPR(), [w,hh]=talla();
  const g=h('div',{class:'pliegos'}); for(const [k,p] of Object.entries(TB)){ const i=hoja(), b=pieza(p.name,i,()=>$(id).querySelector(`[data-k="${k}"]`).click()), v=()=>on(b,act()===k); i.style.background=p.paper||p.hex; (S?superficie(k,z,w,hh):hojaBlanca(t,k,Math.round(w*z),Math.round(hh*z),{tex:'none',px:3.2*z})).then(c=>pone(i,c)); v(); vivos.push(v); g.append(b); }
  { const inp=h('input',{type:'color','aria-label':T('paper.customTitle'),oninput:e=>{ $(cus).value=e.target.value; $(cus).oninput(); }}), i=hoja(), b=pieza('paper.customCap',i); i.classList.add('color'); b.append(inp); const v=()=>{ const s=act()==='custom'; on(b,s); inp.value=$(cus).value; i.style.background=s?$(cus).value:'none'; i.innerHTML=s?'':ic('plus',16); }; v(); vivos.push(v); g.append(b); }
  D.push(h('div',{class:'papeles'},rotulo(N(S?'superficie':'color'),S?['sup','supHex','supType']:['paper','paperHex']),g));
  if(!S){ const q=h('div',{class:'pliegos'}), hex=()=>t==='riso'?(PAPERS[st.paper]||{paper:st.paperHex}).paper:(XPAPERS[st.x.paper]||{paper:st.x.paperHex}).paper;
    for(const [k,[l]] of Object.entries(PTEX)){ const i=hoja(), b=pieza(l,i,()=>$('ptex').querySelector(`[data-k="${k}"]`).click()), v=()=>{ on(b,st.ptex===k); const f=hex(); if(i._f!==f){ i._f=f; relieve(k,f).then(c=>i._f===f&&pone(i,c)); } }; v(); vivos.push(v); q.append(b); }
    D.push(h('div',{class:'papeles'},rotulo(N('textura'),['ptex']),q)); if(!arribaRel()) rel=ajRelieve(); }
  D.push(par([...(rel?[rel]:[]),...finos(t,t==='riso'?['fibers','incl']:S?['supTex']:[])])); return D; }
// ── tira de pruebas: tu imagen, impresa en pequeño con cada estilo
const PRU=new Map(); let pruTok=0, recorte=null, pruFuente=null;
function mia(t,p){ const c=toIds(JSON.parse(JSON.stringify(p.st))), d=JSON.parse(JSON.stringify(ST0)); if(t==='riso'){ for(const k of MINE_RISO) st[k]=k in c&&fits(d[k],c[k])?c[k]:d[k]; } else if(t==='xerox'){ const x=xSizeMig(isObj(c.x)?c.x:{}); x.gv=savedGv(x); x.rv=savedRv(x); delete x.gama; st.x=mergeFit(d.x,x); st.x.photoAng=snapAng(st.x.photoAng); st.x.over={}; } else { const q=isObj(c.s)?c.s:{}; q.sg=savedSg(q); st.s=mergeFit(d.s,q); } }
function tintasDe(){ if(st.inkMode!=='manual') return pickPal(st.inkMode,st.maxInks); const L=(st.manual.length?st.manual:[['Black','#000000']]).slice().sort((a,b)=>R.oklab(R.hex2rgb(R.printedHex(b[1])))[0]-R.oklab(R.hex2rgb(R.printedHex(a[1])))[0]); return {inks:L.map(x=>x[1]),names:L.map(x=>x[0]),opac:L.map(x=>R.opacityFor(x[0],x[1])),srcPaper:analysis.srcPaper}; }
// el trozo con más dibujo
function trozo(t){ const parte=t==='stencil'?.8:.5; if(recorte&&recorte.src===prevSrc&&recorte.parte===parte) return recorte; const n=60, a=prevSrc.width/prevSrc.height, w=a>=1?n:Math.round(n*a), hh=a>=1?Math.round(n/a):n, c=lienzo(w,hh), x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,w,hh); x.drawImage(prevSrc,0,0,w,hh); const d=x.getImageData(0,0,w,hh).data, L=(i,j)=>{ const q=(j*w+i)*4; return d[q]*.3+d[q+1]*.6+d[q+2]*.1; };
  const E=[]; for(let j=0;j<hh;j++){ E.push([]); for(let i=0;i<w;i++) E[j].push(i&&j?Math.abs(L(i,j)-L(i-1,j))+Math.abs(L(i,j)-L(i,j-1)):0); } const R2=88/64; let cw=Math.round(w*parte), ch=Math.round(cw/R2); if(ch>hh*.9){ ch=Math.round(hh*.9); cw=Math.min(w,Math.round(ch*R2)); } let best=[-1,0,0]; for(let j=0;j<=hh-ch;j+=2) for(let i=0;i<=w-cw;i+=2){ let s=0; for(let b=0;b<ch;b+=2) for(let q=0;q<cw;q+=2) s+=E[j+b][i+q]; if(s>best[0]) best=[s,i,j]; } return recorte={src:prevSrc,parte,x:best[1]/w,y:best[2]/hh,w:cw/w,h:ch/hh}; }
async function prueba(t,k,p){ const keep=JSON.stringify(st), r0=REF[t], i0=inks, m0=markers, sm=[sMaps,sMapKey], z=trozo(t); let P,W,H; const mm=t==='stencil'?190:78, px=437/mm;
  try{ if(p) mia(t,p); else (t==='riso'?applyStyle:t==='xerox'?applyXStyle:applySStyle)(k); if(t==='riso') inks=tintasDe(); else if(t==='xerox') updateMarkers(); st.sheet='custom'; st.customMm=mm; const a=prevSrc.width/prevSrc.height; W=Math.round(a>=1?mm*px:mm*px*a); H=Math.round(W/a); P=params(W/printW(),1); }
  finally{ stReset(keep); REF[t]=r0; inks=i0; markers=m0; [sMaps,sMapKey]=sm; if(t==='xerox'&&markers.rows) renderXPlates(); }
  return R.renderImage(eng,prevSrc,W,H,P,{region:{x:Math.round(z.x*W),y:Math.round(z.y*H),w:Math.round(z.w*W),h:Math.round(z.h*H)}}); }
const TAB=t=>STYLE_OF[t](), clave=(t,k,p)=>t+'|'+(p?'m:'+p.name+JSON.stringify(p.st).length:k);
async function pruebas(){ const t=st.tech; if(!TECHS.includes(t)||!eng||!prevSrc||!analysis||!previewW||waitOn()) return; const f=[imgName,prevSrc].join(); if(pruFuente!==prevSrc){ pruFuente=prevSrc; PRU.clear(); recorte=null; } const yo=++pruTok;
  const cel=[...con.querySelectorAll('.est[data-k]')]; for(const b of cel){ const key=b.dataset.k; if(!PRU.has(key)){ await libre(); if(yo!==pruTok||!prevSrc) return; try{ PRU.set(key,await prueba(t,b._k,b._p)); }catch(e){ console.warn('[prueba]',e); continue; } await pausa(); if(yo!==pruTok) return; } const c=PRU.get(key), hj=b.querySelector('.hoja'); if(hj.firstChild!==c) hj.replaceChildren(c); } }
function guarda(n){ $('saveName').value=n; mineSave(); const r=REF[tec()]; if(r&&r.mine&&r.name===n.trim()&&mineOf(mineLoad(),tec()).some(p=>p.name===r.name)&&$('saveForm').hidden) guardando=false; pintaTodo(); }
$('saveForm').hidden=true;
// ── paneles
let abierto=null, vPan=[];
function panel(id){ if(id===abierto) id=null; vivos=vivos.filter(v=>!vPan.includes(v)); vPan=[]; if(abierto) PAN[abierto].classList.remove('abierto'); abierto=id; for(const [b,k] of [[bLab,'lab'],[bForma,'for']]) on(b,id===k,'aria-expanded'); pie.querySelectorAll('.campo').forEach(b=>on(b,id==='sal','aria-expanded')); if(!id) return; cierraCarta(); callaNom(); llena(); if(id==='sal') pSal.style.bottom=pie.offsetHeight+'px'; PAN[id].classList.add('abierto'); }
function llena(){ if(!abierto) return; vivos=vivos.filter(v=>!vPan.includes(v)); const n=vivos.length, e=PAN[abierto]; e.replaceChildren(...{lab:panLab,for:panForma,sal:()=>[cabeza(N('salida'),()=>panel(null)),h('div',{class:'dentro'},...filasSal())]}[abierto]()); vPan=vivos.slice(n); e._gr=''; grano(e); }
const parr=(L,act,fn)=>{ const e=h('div',{class:'parr'}); for(const [k,t] of L){ const b=h('button',{type:'button',onclick:()=>fn(k)},t); const v=()=>on(b,act()===k); v(); vivos.push(v); e.append(b); } return e; };
function panLab(){ const osc=()=>document.documentElement.dataset.theme==='dark', sw=h('button',{type:'button',class:'renglon',role:'switch',onclick:()=>{ setTheme(osc()?'light':'dark'); pinta0(); on(sw,osc(),'aria-checked'); }},h('span',{},N('papelOscuro')),h('span',{class:'inter',style:'flex:none'})); on(sw,osc(),'aria-checked'); const en=document.querySelectorAll('#aboutPop .links a'), kofi=[...en].find(a=>/ko-fi/.test(a.href));
  return [cabeza('Super Riso Lab',()=>panel(null)),h('div',{class:'dentro'},h('small',{class:'ver'},LAB_VERSION),sw,h('div',{class:'renglon'},h('span',{},N('idioma')),parr([['es','Español'],['en','English']],()=>LANG,l=>{ setLang(l); idioma(); llena(); })),h('div',{class:'rayah'}),h('p',{class:'nota'},T('about.text')),h('p',{class:'nota'},T('about.noai')),h('div',{class:'enlaces'},h('a',{href:'https://diorame.com/',target:'_blank',rel:'noopener'},'Diorame'),h('a',{href:'https://www.instagram.com/diorameapp/',target:'_blank',rel:'noopener'},'Instagram'),h('a',{href:kofi?kofi.href:'https://ko-fi.com/dumaker',target:'_blank',rel:'noopener',html:ic('cup',20)+'Ko-fi'})))]; }
function panForma(){ const g=h('div',{class:'formas'}); for(const b of $('frameAsp').querySelectorAll('button')){ if(b.hidden) continue; const k=b.dataset.v, r=shapeRatio(k), z=34, w=r>=1?z:z*r, hh=r>=1?z/r:z, m=h('i',{style:`width:${w}px;height:${hh}px`}), x=h('button',{type:'button',class:'forma',onclick:()=>{ setAsp(k); syncUI(); schedule(); }},h('span',{class:'m'},m),(k==='scr'?T('asp.viewShort'):b.querySelector('.aname').textContent)); const v=()=>on(x,dior&&dior.asp===k); v(); vivos.push(v); g.append(x); }
  const z=h('small'), v=()=>{ z.textContent=[$('frameZoom').textContent,$('frameInfo').textContent].filter(Boolean).join(' · '); }; v(); vivos.push(v); return [cabeza(T('top.shape'),()=>panel(null)),h('div',{class:'dentro'},g,h('div',{class:'rayah'}),h('button',{type:'button',class:'renglon',html:ic('recentre'),onclick:()=>$('frameReset').click()},h('span',{},T('top.fit')),z))]; }
function destDe(){ if(st.reprintFps>0) return st.loopFmt==='mp4'?'vid':st.loopFmt==='gif'?'gif':'vsoc'; if(dest==='runs'||(dest==='plates'&&st.tech==='riso')) return dest; return st.fmt==='social'?'soc':'img'; }
function ponDest(d){ dest=d; if(d==='img'||d==='runs'||d==='plates'){ if(st.fmt==='social') st.fmt=ultFmt; st.reprintFps=0; } else if(d==='soc'){ if(st.fmt!=='social') ultFmt=st.fmt; st.fmt='social'; st.reprintFps=0; } else { const ya=st.reprintFps>0; st.loopFmt={vid:'mp4',gif:'gif',vsoc:'social'}[d]; st.reprintFps=st.loopFps; if(ya){ syncUI(); return apunta(); } } syncUI(); schedule(); }
// ── Animar: la impresión se mueve donde está. Es la misma salida: al animar, la última de animación; al parar, la última de imagen
const ANIMADAS={mp4:'vid',gif:'gif',social:'vsoc'}, anda=()=>st.reprintFps>0; let ultImg=destDe(), tiradas=0;
const apunta=()=>{ clearTimeout(saveT); saveT=setTimeout(lastSave,600); };   // lo que hace schedule(), sin volver a imprimir
function anima(){ if(st.tech==='orig'||!img) return; if(!anda()){ tiradas=0; return ponDest(ANIMADAS[st.loopFmt]||'vid'); } if(frames){ const q=frames.list[0]; stopPlay(); cx.drawImage(q,0,0); } ponDest(ultImg); }
// otra velocidad: las mismas ocho tiradas, a otro paso. Si aún se están imprimiendo, arrancan ya con el nuevo
function ritmo(v){ st.loopFps=v; if(anda()){ st.reprintFps=v; if(playTimer&&frames){ clearInterval(playTimer); frames.fps=v; const L=frames.list; let i=ritmo.i||0; playTimer=setInterval(()=>{ cx.drawImage(L[i++%L.length],0,0); ritmo.i=i; },1000/v); } } syncUI(); apunta(); }
function formato(k){ if(anda()) return ponDest(k); st.loopFmt=Object.keys(ANIMADAS).find(f=>ANIMADAS[f]===k); syncUI(); apunta(); }   // parada, solo se guarda: Salida sigue en imagen
const opsRitmo=no=>[4,6,8,12].map(v=>op(String(v),()=>st.loopFps===v,()=>ritmo(v),no));
function pintaAni(){ if(!anda()) ultImg=destDe(); const O=st.tech==='orig', va=anda(), pre=va&&!playTimer; if(oAni._f!==LANG){ oAni._f=LANG; const no=()=>st.tech==='orig'; oAni.replaceChildren(h('div',{class:'ops',role:'group','aria-label':T('out.rate')},...opsRitmo(no),h('small',{},'fps')),h('div',{class:'raya'}),h('div',{class:'ops',role:'group','aria-label':N('formato')},...[['vid','MP4'],['gif','GIF'],['vsoc',N('redes')]].map(([k,t])=>op(t,()=>ANIMADAS[st.loopFmt]===k,()=>formato(k),no)))); bAni.lastChild.textContent=N('animar'); }
  on(bAni,va); bAni.disabled=O; bAni.classList.toggle('pre',pre); bAni.setAttribute('aria-busy',pre); bAni.querySelectorAll('circle').forEach((c,i)=>{ c.classList.toggle('ya',i<tiradas); c.classList.toggle('toca',i===tiradas); }); oAni.classList.toggle('off',O); }
alTirar=n=>{ tiradas=n; pintaAni(); }; const bf0=buildFrames; buildFrames=async function(...a){ await bf0(...a); pintaAni(); };
// ── salida, al pie: qué sale, en qué formato y a qué medida. Con sitio va entera a la vista; sin él, resumida, y se toca para cambiarla
const NDEST=()=>({img:N('hoja'),soc:N('redes'),runs:N('t4'),plates:N('planchas'),vid:N('video'),gif:'GIF',vsoc:N('redes')});
function filasSal(){ const O=st.tech==='orig', d=dest=destDe(), A=['vid','gif','vsoc'].includes(d), ND=NDEST(), D=(k,no)=>op(ND[k],()=>destDe()===k,()=>ponDest(k),()=>no), hint={img:'dImg',soc:'dSoc',runs:'dRun',plates:'dPla',vid:'dVid',gif:'dGif',vsoc:'dVso'}[d];
  const mm=h('input',{class:'num caja',type:'number',inputmode:'numeric',min:20,max:2000,'aria-label':N('medidaMm'),title:N('medidaMm'),onchange:e=>{ $('customMm').onchange({target:e.target}); syncUI(); }}), cj=h('span',{class:'mm'},mm,h('small',{},'mm')), vm=()=>{ if(document.activeElement!==mm) mm.value=$('customMm').value; apaga(cj,st.sheet!=='custom'); }; vm(); vivos.push(vm);
  const pis=h('p',{class:'nota pista'}), vp=()=>{ const c=$('outCap'); pis.classList.toggle('avisa',!c.hidden); pis.textContent=c.hidden?N(hint):c.textContent; }; vp(); vivos.push(vp);
  const niti=h('button',{type:'button',class:'aj inte',role:'switch',onclick:()=>{ st.upscale=!st.upscale; syncUI(); schedule(); }},h('span',{class:'n'},T('pop.upscale')),h('span',{class:'inter'})), vn=()=>{ on(niti,st.upscale,'aria-checked'); niti.disabled=O; }; vn(); vivos.push(vn);
  const fmt=d==='img'||d==='soc'?elige(N('formato'),[...$('fmt').querySelectorAll('button')].filter(b=>b.dataset.v!=='social').map(b=>op(b.textContent,()=>d==='soc'?b.dataset.v==='jpg':b.getAttribute('aria-pressed')==='true',()=>b.click(),()=>d==='soc'&&b.dataset.v!=='jpg'))):d==='runs'?elige(N('formato'),ops('fmt')):d==='plates'?elige(N('tipo'),[['tone',N('tono')],['screen',N('conTrama')]].map(([k,t])=>op(t,()=>$('plateMode').value===k,()=>{ $('plateMode').value=k; leve(); }))):elige(T('out.rate'),[...opsRitmo(),h('small',{},'fps')]);
  fmt.classList.add('fmt');
  return [elige(T('out.image'),[D('img'),D('soc'),D('runs',O),D('plates',st.tech!=='riso')]),elige(T('out.anim'),[D('vid',O),D('gif',O),D('vsoc',O)]),pis,fmt,elige(T('pop.fits'),[...ops('sheet'),cj]),elige(N('ppp'),[100,150,200,300,400,600].map(n=>op(String(n),()=>st.ppp===n,()=>{ st.ppp=n; syncUI(); schedule(); },()=>!!dior&&(!!(outPlan()&&!st.upscale)||!fitsOut('ppp',n))))),niti].filter(Boolean); }
let vPie=[];
function pintaPie(){ const m=modo(), larga=m.dos&&!m.vert, f=JSON.stringify([larga,st.tech,LANG,destDe()]); if(pie._f!==f){ pie._f=f; vivos=vivos.filter(v=>!vPie.includes(v)); const n=vivos.length, d=destDe(), saca={img:'expImg',soc:'expImg',runs:'expRun',plates:'expPlates',vid:'expAnim',gif:'expAnim',vsoc:'expAnim'}[d];
    const a=h('b'), b=h('small'), res=()=>{ const t=($('outRes').firstChild||{}).textContent||'', [x,y]=t.split(' · '), L=d==='vid'?loopDims(1920):d==='gif'?loopDims(960):0; cifras(a,L?L[0]+' × '+L[1]+' px':y||''); cifras(b,x||''); }; res(); vivos.push(res);
    const campo=(tit,txt)=>{ const s=h('b'), e=h('button',{type:'button',class:'campo',html:ic('chevronUp',14),onclick:()=>panel('sal')}); e.prepend(h('span',{},h('small',{},tit),s)); const v=()=>cifras(s,txt()); v(); vivos.push(v); return e; }, F=()=>{ const x=[...$('fmt').querySelectorAll('button')].find(q=>q.dataset.v===st.fmt); return ['img','runs'].includes(d)&&x&&st.fmt!=='social'?' · '+x.textContent:''; }, H=()=>{ const x=[...$('sheet').querySelectorAll('button')].find(q=>q.dataset.v===st.sheet); return (st.sheet==='custom'?st.customMm+' mm':x?x.textContent:'')+' · '+st.ppp+' '+N('ppp'); };
    const bX=nombra(h('button',{type:'button',class:'capsula exporta',onclick:()=>$(saca).click()},N('exportar')),()=>'',CTRL+'E');
    pie.replaceChildren(...(larga?[h('div',{class:'gh'},h('span',{class:'gt'},N('salida'))),...filasSal()]:[h('div',{class:'campos'},campo(N('formato'),()=>NDEST()[destDe()]+F()),campo(N('medidas'),H))]),h('div',{class:'saca'},h('div',{class:'med'},a,b),bX)); vPie=vivos.slice(n); if(abierto==='sal'){ llena(); if(larga) panel(null); else pSal.style.bottom=pie.offsetHeight+'px'; } } }
// ── guardar en iPad y iPhone. Una descarga no dice si se aceptó: Safari pregunta después, y un «no» nunca llega a la página. La hoja del
// sistema sí lo dice, así que «Guardado» sale, y la pieza cuenta como exportada, solo cuando se ha aceptado. La hoja pide una pulsación reciente:
// si la exportación ha tardado más, o se cancela, la pieza espera en un aviso con su botón. No se espera la respuesta: Safari puede no darla.
const APPLE=/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const pEnt=losa(h('div',{class:'losa',id:'nuEntrega',role:'status'})); nu.append(pEnt); let entrega=0; const cierraEnt=()=>{ pEnt.classList.remove('va'); pEnt.inert=true; }; cierraEnt();
const offer0=offer, dudosa=async(...a)=>{ const m=markClean; markClean=()=>{}; try{ await offer0(...a); } finally{ markClean=m; } };
offer=async function(name,blob,isImage){ if(!APPLE||(window.claude&&window.claude.use)) return offer0(name,blob,isImage); let f=null; try{ f=new File([blob],name,{type:blob.type}); if(!navigator.share||!navigator.canShare||!navigator.canShare({files:[f]})) f=null; }catch(_){ f=null; }
  if(!f) return dudosa(name,blob,isImage); const yo=++entrega, firmaE=labSig(); cierraEnt(); av.classList.remove('va');
  const espera=txt=>{ if(yo!==entrega) return; pEnt.replaceChildren(h('span',{},txt+' · '+name),h('button',{type:'button',class:'capsula',onclick:()=>{ cierraEnt(); pide(); }},N('guardarA')),nombra(h('button',{type:'button',class:'tecla',html:ic('close',18),onclick:cierraEnt}),()=>N('cerrar'))); pEnt.inert=false; pEnt.classList.add('va'); };
  const pide=()=>navigator.share({files:[f]}).then(()=>{ if(yo===entrega) cierraEnt(); avisa('done',N('guardado')+' · '+name,4200); if(labSig()===firmaE) markClean(); },e=>{ const n=e&&e.name; if(n==='AbortError') espera(N('sinGuardar')); else if(n==='NotAllowedError'||n==='InvalidStateError') espera(N('lista')); else dudosa(name,blob,isImage); });
  panel(null); pide(); };
// ── comparar, lupa, ocultar
let corta=0; function compara(v){ corta=v??(corta?0:50); $('split').value=corta; layout(); corte.classList.toggle('va',corta>0); corte.style.left=corta+'%'; on(tComp,corta>0); const s=corte.querySelectorAll('span'); s[0].textContent=T('hud.original'); s[1].textContent=T('hud.result'); s[0].style.visibility=corta<14?'hidden':''; s[1].style.visibility=corta>86?'hidden':''; corte.setAttribute('aria-label',T('hud.compare')); corte.setAttribute('aria-valuenow',Math.round(corta)); }
{ let id=null; const pon=x=>{ const r=$('stage').getBoundingClientRect(); compara(Math.max(1,Math.min(99,(x-r.left)/r.width*100))); }; corte.addEventListener('pointerdown',e=>{ e.stopPropagation(); id=e.pointerId; corte.setPointerCapture(id); }); corte.addEventListener('pointermove',e=>{ if(e.pointerId===id) pon(e.clientX); }); for(const t of ['pointerup','pointercancel']) corte.addEventListener(t,e=>{ e.stopPropagation(); id=null; }); for(const t of ['click','dblclick']) corte.addEventListener(t,e=>e.stopPropagation());
  corte.addEventListener('keydown',e=>{ const d={ArrowLeft:-2,ArrowRight:2}[e.key]; if(d){ e.preventDefault(); compara(Math.max(1,Math.min(99,corta+d))); } }); }
{ const fila1=$('loupeBox').querySelector('.row'), z=h('div',{class:'nu',style:'position:static;display:flex;pointer-events:auto'}); $('loupeBox').style.pointerEvents='auto'; fila1.append(z); const pintaZ=()=>z.replaceChildren(...[['1','100'],['2','200']].map(([k,t])=>{ const b=h('button',{type:'button',class:'op',style:'padding:0 7px',onclick:()=>{ $('loupeZoom').value=k; $('loupeZoom').onchange(); pintaZ(); }},t+' %'); on(b,$('loupeZoom').value===k); return b; }),h('button',{type:'button',class:'tecla',html:ic('close',18),'aria-label':N('cerrar'),onclick:()=>$('loupeBtn').click()})); pintaZ();
  $('stage').addEventListener('click',e=>{ if(loupeOn) $('loupeBox').classList.toggle('izq',e.clientX>innerWidth/2); },true); $('loupeBtn').addEventListener('click',()=>on(tLupa,loupeOn)); $('loupeClose').addEventListener('click',()=>on(tLupa,loupeOn)); }
function oculta(v){ nu.classList.toggle('oculta',v); if(v){ panel(null); cierraCarta(); } sitio(); }

// ── poner al día
function pinta0(){ granos.clear(); document.querySelectorAll('.losa,.panel,.flota').forEach(e=>{ e._gr=''; grano(e); }); }
function pintaTec(){ const L=[...$('tech').querySelectorAll('button')], f=L.map(b=>b.textContent).join(); if(pTec._f!==f){ pTec._f=f; pTec.replaceChildren(pTec.querySelector('i'),...L.map(b=>{ const x=nombra(h('button',{type:'button',onclick:()=>{ cierraCarta(); sel=0; guardando=false; b.click(); }},b.textContent),()=>''); x.dataset.v=b.dataset.v; return x; })); }
  let a=null; pTec.querySelectorAll('button').forEach(b=>{ const s=b.dataset.v===st.tech; on(b,s); b.disabled=b.dataset.v==='orig'&&!(dior&&dior.vector); if(s) a=b; }); if(a){ const i=pTec.querySelector('i'); i.style.width=a.offsetWidth+'px'; i.style.transform=`translateX(${a.offsetLeft}px)`; } }
function pintaTodo(){ pintaTec(); const n=dior&&!dior.sample?(dior.name||T('file.generic')):N('abrirTuya'); if(bAbrir._n!==n){ bAbrir._n=n; bAbrir.innerHTML=ic('open',20); bAbrir.append(h('span',{},n)); }
  const s=shapeName(); if(bForma._n!==s){ bForma._n=s; bForma.innerHTML=ic('format',20); bForma.append(h('span',{},s)); } bForma.classList.toggle('apagado',!dior); sEj.textContent=dior&&dior.sample?N(innerWidth<700?'ejemploC':'ejemplo'):'';
  if(document.activeElement!==nSeed) nSeed.value=st.seed; nSeed.setAttribute('aria-label',T('hud.seedAria')); pTir.querySelector('label').textContent=T('hud.run'); pintaAni(); pintaCon(); leve(); }
function leve(){ vivos.forEach(f=>f()); vivaG(); }
function idioma(){ conF=pTec._f=pie._f=pCarta._f=''; nu.querySelectorAll('*').forEach(e=>{ if(e._nom) nombra(e,e._nom,e._key); }); if(corta) compara(corta); pintaTodo(); }

// ── engancharse a las funciones del Lab
const sync0=syncUI; syncUI=function(){ sync0(); pintaTodo(); };
const sch0=schedule; schedule=function(){ sch0(); leve(); };
let impT=0; const ren0=renderPreview; renderPreview=async function(){ clearTimeout(impT); impT=setTimeout(()=>pTir.classList.add('imprime'),350); const antes=previewW/previewH, t=st.tech; impresas++; tiradas=0; try{ return await ren0(); } finally{ impresas--; pintaAni(); hecha=t; clearTimeout(impT); pTir.classList.remove('imprime'); if(Math.abs(antes-previewW/previewH)>.001){ $('scroller')._pad=''; sitio(false); } setTimeout(pruebas,120); } };
new MutationObserver(()=>{ nu.inert=!$('busy').hidden; }).observe($('busy'),{attributes:true,attributeFilter:['hidden']});
const sl0=setLang; setLang=function(l,r){ sl0(l,r); idioma(); };
document.addEventListener('pointerdown',e=>{ const x=e.target instanceof Element&&e.target.closest('[aria-expanded=true]'); if(abierto&&!PAN[abierto].contains(e.target)&&!(x&&!x.classList.contains('gt'))) panel(null); if(cartaAb&&!pCarta.contains(e.target)&&!(e.target.closest&&e.target.closest('.tin'))) cierraCarta(); });
for(const c of [cA,cB]) c.addEventListener('scroll',()=>{ if(cartaAb) pintaCarta(); if(c._cola._h) ajustaCola(c); },{passive:true});
con.style.setProperty('--gu',cA.offsetWidth-cA.clientWidth+'px');   // lo que ocupa la barra de bajar: siempre reservado, y descontado del margen
addEventListener('resize',()=>{ $('scroller')._pad=''; sitio(false); pintaTodo(); });
addEventListener('keydown',e=>{ const c=e.ctrlKey||e.metaKey, k=e.key.toLowerCase(); if(/^(input|select|textarea)$/i.test(e.target.tagName||'')||!$('leave').hidden||exporting) return; if(c&&k==='o'){ e.preventDefault(); return $('file').click(); } if(c&&k==='e'){ e.preventDefault(); if(nu.classList.contains('oculta')) oculta(false); return modo().dos&&!modo().vert?pie.querySelector('.exporta').focus():panel('sal'); } if(c||e.altKey) return;
  if(k==='escape'){ if(nu.classList.contains('oculta')) oculta(false); else if(cartaAb) cierraCarta(); else if(abierto) panel(null); else if(loupeOn) $('loupeBtn').click(); else if(corta) compara(0); return; }
  const f={c:()=>compara(),l:()=>$('loupeBtn').click(),a:()=>anima(),r:()=>$('reroll').click(),h:()=>oculta(!nu.classList.contains('oculta')),e:()=>ve('estilo'),t:()=>ve('tintas'),p:()=>ve('papel'),1:()=>pTec.children[1].click(),2:()=>pTec.children[2].click(),3:()=>pTec.children[3].click()}[k]; if(f&&(st.tech!=='orig'||/[1-3chl]/.test(k))) f(); });
document.addEventListener('gesturestart',e=>e.preventDefault());
$('scroller').style.padding=''; sitio(false); pintaTodo(); if(!$('noKeep').hidden) avisa('alert',T('st.noKeep'),9000);
document.fonts.ready.then(()=>{ pTec._f=''; pintaTodo(); $('scroller')._pad=''; sitio(false); }); setTimeout(()=>{ $('scroller')._pad=''; sitio(false); pruebas(); },300);
// ── el ejemplo: entra como imagen, que es lo más rápido, y en cuanto está impreso y quieto se cambia por su .dior, con el mismo encuadre y los mismos colores. Si el .dior o el motor de Diorame no llegan, sigue la imagen
let vivoYa=null; async function vivo(){ while(!dior) await new Promise(r=>setTimeout(r,60)); const d=dior; if(!d.sample||d.vector||d.viene) return; d.viene=true; try{ while(dior===d&&(waitOn()||!previewW)) await new Promise(r=>setTimeout(r,60)); if(dior!==d) return;
    const [M,proj]=await (vivoYa||(vivoYa=(async()=>{ const [M,b]=await Promise.all([diorModule(),fetch('nueva/buhio.dior').then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); })]); return [M,await M.parseDior(b)]; })())); const fr=M.frameOf(proj), full=await diorDraw(M,proj,{width:Math.min(2400,Math.round(fr.width*2)),view:null}), q=full.getContext('2d').getImageData(3,3,1,1).data;
    while(dior===d&&(nav||fPtr.size||impresas||exporting||anda()||loupeOn)) await new Promise(r=>setTimeout(r,60)); if(dior!==d||d.vector) return;
    const k=fr.width/d.fr.width, v=d.view, toca=labDirty(), f0=fitAll(d.fr,v.w/v.h), igual=Math.abs(v.w-f0.w)<.5&&Math.abs(v.x-f0.x)<.5&&Math.abs(v.y-f0.y)<.5; Object.assign(d,{M,proj,fr,full,bg:`rgb(${q[0]},${q[1]},${q[2]})`,vector:true}); d.view=igual?fitAll(fr,shapeRatio(d.asp,fr)):clampView(reshape({x:v.x*k,y:v.y*k,w:v.w*k,h:v.h*k},shapeRatio(d.asp,fr)),fr); hiCache=pvCache=null; snap=painted=null;
    syncUI(); await applyFrame(); if(!toca) markClean(); }catch(e){ vivoYa=null; d.viene=false; console.warn('[ejemplo] sigue la imagen',e); } }
const wb0=waitBegin; waitBegin=function(){ espera.carga(); wb0(); };   // la espera es la de Diorame: espera.js
const ej0=openSample; openSample=async function(){ await ej0(); vivo(); }; vivo();
window.nu={panel,anima,ritmo,vivo,FAMILIAS,compara,oculta,ponDest,pruebas,abreCarta,cierraCarta,pliega,ve,FILA,GR,cambiado,estado:()=>({sel,cartaAb,abierto,dest,puestos})};
})();
