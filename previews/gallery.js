export function gallery({ styles, build, storage, scale }) {
const $ = s => document.querySelector(s);
const num = n => String(n).padStart(2, '0');
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21 3.8 12.8C-2 6.8 6.4-.7 12 5.5c5.6-6.2 14 1.3 8.2 7.3Z"/></svg>';
let favorites = new Set();
try { favorites=new Set(JSON.parse(localStorage.getItem(storage)||'[]')); } catch {}
let phone=false, overview=false, current=1;
const like=$('#like'), main=$('#lab');
like.innerHTML=heart;
$('#switch').innerHTML=styles.map((name,i)=>`<button data-style="${i+1}" title="${name}" aria-label="${num(i+1)} · ${name}">${num(i+1)}</button>`).join('');
function save(n) {
  if(favorites.has(n))favorites.delete(n);else favorites.add(n);
  try{localStorage.setItem(storage,JSON.stringify([...favorites]))}catch{}
  update();
}
function update() {
  $('#current').textContent=overview?styles.length+' pistes':styles[current-1];
  $('#switch').querySelectorAll('button').forEach(b=>{
    b.setAttribute('aria-pressed',!overview&&+b.dataset.style===current);
    b.classList.toggle('marked',favorites.has(+b.dataset.style));
  });
  document.querySelectorAll('[data-fav]').forEach(b=>b.setAttribute('aria-pressed',favorites.has(+b.dataset.fav)));
  like.setAttribute('aria-pressed',favorites.has(current));
  like.title=favorites.has(current)?'Retirer des favoris':'Ajouter aux favoris';
  like.setAttribute('aria-label',like.title);
  $('#phone').setAttribute('aria-pressed',phone&&!overview);
  $('#overview').setAttribute('aria-pressed',overview);
  like.disabled=$('#phone').disabled=overview;
  if(overview) {
    const nums=[...favorites].sort((a,b)=>a-b).map(num);
    $('#selection').textContent=nums.length?'Favoris · '+nums.join(' / '):'Marquez vos pistes préférées avec le cœur.';
    $('#copy').disabled=!nums.length;
    $('#copy').textContent='Copier ma sélection';
  }
}
function draw() {
  history.replaceState(null,'',overview?'#comparatif':'#'+num(current));
  scale?.disconnect();
  main.replaceChildren();
  main.className=overview?'grid-mode':phone?'phone':'';
  if(overview) {
    main.innerHTML=`<div class="summary"><span id="selection"></span><button id="copy">Copier ma sélection</button></div><div class="grid"></div>`;
    styles.forEach((name,i)=>{
      const item=document.createElement('article');
      item.innerHTML=`<button class="mini" data-style="${i+1}" aria-label="Voir ${name}"></button><div class="caption"><button data-style="${i+1}">${num(i+1)} &nbsp; ${name}</button><button data-fav="${i+1}" aria-label="Favori · ${name}">${heart}</button></div>`;
      const child=build(i+1,true);
      child.querySelectorAll('button,a').forEach(el=>{el.tabIndex=-1;});
      child.inert=true;
      child.setAttribute('aria-hidden','true');
      item.querySelector('.mini').append(child);
      $('.grid').append(item);
      scale?.observe(item.querySelector('.mini'));
    });
    $('#copy').onclick=async()=>{
      const text=[...favorites].sort((a,b)=>a-b).map(n=>num(n)+' · '+styles[n-1]).join(', ');
      try{await navigator.clipboard.writeText(text);$('#copy').textContent='Sélection copiée'}catch{window.prompt('Ma sélection',text)}
    };
  } else main.append(build(current));
  update();
  window.scrollTo(0,0);
}
function go(n){
  current=(n+styles.length-1)%styles.length+1;
  overview=false;
  draw();
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('button');
  if(!btn)return;
  if(btn.dataset.style) go(+btn.dataset.style);
  if(btn.dataset.fav)save(+btn.dataset.fav);
});
like.onclick=()=>save(current);
$('#overview').onclick=()=>{overview=!overview;draw()};
$('#phone').onclick=()=>{phone=!phone;draw()};
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'&&overview){overview=false;draw()}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1))}
});
function hash(){
  if(location.hash==='#comparatif'){
    overview=true;
    draw();
    return;
  }
  const n=Number(location.hash.slice(1));
  go(Number.isInteger(n)&&n>0&&n<=styles.length?n:1);
}
window.addEventListener('hashchange',hash);
hash();
}
