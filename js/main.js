(function(){
const A=window.ASSETS||{}, WA='https://wa.me/message/HBNR54KEVE64F1';
document.querySelectorAll('img[data-img]').forEach(i=>{const s=A[i.dataset.img];if(s)i.src=s;});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const catalogo=document.getElementById('catalogo'),abas=document.getElementById('abas'),busca=document.getElementById('busca');
let ativa='todas';
function itemHTML(cat,it){
 const[nome,preco,desc]=it;
 return `<article class="item"><div class="item-corpo">
 <div class="item-linha"><h4>${nome}</h4><span class="pontos" aria-hidden="true"></span><span class="preco">R$ ${preco}</span></div>
 ${desc?`<p>${desc}</p>`:''}
 <div class="item-rodape"><a class="pedir" href="${WA}" target="_blank" rel="noopener" aria-label="Pedir ${nome} no WhatsApp">Pedir no WhatsApp</a></div>
 </div></article>`;
}
function render(){
 const q=norm(busca.value.trim());let html='';
 window.CARDAPIO.forEach(cat=>{
  if(ativa!=='todas'&&cat.id!==ativa)return;
  const itens=cat.itens.filter(it=>!q||norm(it[0]+' '+(it[2]||'')).includes(q));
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
busca.addEventListener('input',render);render();
const gal=['brunch','doces','milkshake','frapes','almoco-1','almoco-2','chocolate-quente','cappuccino'];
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
