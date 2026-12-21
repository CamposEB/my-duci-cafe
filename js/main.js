(function(){
const A=window.ASSETS||{}, WA='https://wa.me/554333251155';
document.querySelectorAll('img[data-img]').forEach(i=>{const s=A[i.dataset.img];if(s)i.src=s;});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const catalogo=document.getElementById('catalogo'),abas=document.getElementById('abas'),busca=document.getElementById('busca');
let ativa='todas',expandido=false;
const WA_ICO='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
function itemHTML(cat,it){
 const[nome,preco,desc,foto]=it;
 const thumb=foto&&A[foto]?`<img class="item-thumb" src="${A[foto]}" alt="" loading="lazy">`:'';
 return `<article class="item${thumb?' com-foto':''}">${thumb}<div class="item-corpo">
 <div class="item-linha"><h4>${nome}</h4><span class="pontos" aria-hidden="true"></span><span class="preco">R$ ${preco}</span></div>
 ${desc?`<p>${desc}</p>`:''}
 <div class="item-rodape"><a class="pedir" href="${WA}?text=${encodeURIComponent('Olá! Quero pedir: '+nome+' (R$ '+preco+')')}" target="_blank" rel="noopener" aria-label="Pedir ${nome} no WhatsApp">${WA_ICO}Pedir no WhatsApp</a></div>
 </div></article>`;
}
function render(){
 const q=norm(busca.value.trim());let html='';
 window.CARDAPIO.forEach(cat=>{
  if(ativa!=='todas'&&cat.id!==ativa)return;
  let itens=cat.itens.filter(it=>!q||norm(it[0]+' '+(it[2]||'')).includes(q)); if(!expandido&&!q)itens=itens.slice(0,3);
  if(!itens.length)return;
  html+=`<div class="cat"><div class="cat-cab">${cat.foto&&A[cat.foto]?`<img src="${A[cat.foto]}" alt="" loading="lazy">`:''}<div><h3>${cat.nome}</h3>${cat.nota?`<span>${cat.nota}</span>`:''}</div></div>
  <div class="grade">${itens.map(it=>itemHTML(cat,it)).join('')}</div></div>`;
 });
 catalogo.innerHTML=html||'<p class="centro sub">Nada encontrado — tente outro nome ou chame no WhatsApp.</p>';
}
abas.innerHTML='<button class="ativa" data-cat="todas">Tudo</button>'+window.CARDAPIO.map(c=>`<button data-cat="${c.id}">${c.nome}</button>`).join('');
abas.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ativa=b.dataset.cat;
 abas.querySelectorAll('button').forEach(x=>x.classList.toggle('ativa',x===b));
 b.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});render();});
const setaAnt=document.getElementById('abas-ant'),setaProx=document.getElementById('abas-prox');
function atualizaSetas(){const max=abas.scrollWidth-abas.clientWidth;
 setaAnt.disabled=abas.scrollLeft<=4;setaProx.disabled=abas.scrollLeft>=max-4;}
setaAnt.addEventListener('click',()=>abas.scrollBy({left:-abas.clientWidth*.7,behavior:'smooth'}));
setaProx.addEventListener('click',()=>abas.scrollBy({left:abas.clientWidth*.7,behavior:'smooth'}));
abas.addEventListener('scroll',atualizaSetas,{passive:true});
addEventListener('resize',atualizaSetas);requestAnimationFrame(atualizaSetas);
busca.addEventListener('input',()=>{if(busca.value.trim()){expandido=true;btnCardapio.textContent='Recolher cardápio';btnCardapio.setAttribute('aria-expanded','true');}render();});
const btnCardapio=document.getElementById('btn-cardapio');
btnCardapio.addEventListener('click',()=>{expandido=!expandido;btnCardapio.textContent=expandido?'Recolher cardápio':'Ver cardápio completo';btnCardapio.setAttribute('aria-expanded',String(expandido));render();if(!expandido)document.getElementById('cardapio').scrollIntoView({behavior:'smooth'});});
render();
const gal=['brunch','doces','milkshake','frapes','almoco-1','almoco-2','chocolate-quente','hario','salgados'];
document.getElementById('galeria-grade').innerHTML=gal.filter(k=>A[k]).map(k=>`<img src="${A[k]}" alt="Foto da My Duci" loading="lazy" tabindex="0">`).join('');
const lb=document.getElementById('lightbox'),lbi=document.getElementById('lb-img');
document.getElementById('galeria-grade').addEventListener('click',e=>{if(e.target.tagName==='IMG'){lbi.src=e.target.src;lb.hidden=false;}});
document.getElementById('lb-fechar').onclick=()=>lb.hidden=true;
lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true;});
})();
// elevação: reveal, header ao rolar, atalhos de categoria
(function(){
 const topo=document.querySelector('.topo');let ultimoY=scrollY;
 addEventListener('scroll',()=>{const y=scrollY;
  topo.classList.toggle('rolou',y>40);
  if(y>140&&y>ultimoY+6)topo.classList.add('escondido');
  else if(y<ultimoY-6||y<=140)topo.classList.remove('escondido');
  ultimoY=y;},{passive:true});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visivel');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 document.querySelectorAll('[data-cat-link]').forEach(a=>a.addEventListener('click',()=>{
  const b=document.querySelector(`#abas button[data-cat="${a.dataset.catLink}"]`); if(b)b.click();
 }));
})();
