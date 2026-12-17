(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* меню */
var bg=$('#burger'),nav=$('#nav');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')})});

/* лайтбокс */
var lb=$('#lb');
function openLb(img,t,d,btn){
  $('#lbimg').src=img;$('#lbimg').alt=t;$('#lbt').textContent=t;$('#lbd').textContent=d;$('#lbbtn').textContent=btn||'Запросить';
  if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
}
$('#lbx').addEventListener('click',function(){lb.close()});
$('#lbbtn').addEventListener('click',function(){lb.close()});
lb.addEventListener('click',function(e){var r=lb.getBoundingClientRect();if(e.target===lb&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))lb.close()});

/* автосвет: каталог */
var L=window.LIGHTS||[],lgrid=$('#lgrid');
function renderL(g){
  lgrid.innerHTML=L.filter(function(x){return x.g===g}).map(function(x,i){
    return '<button class="card" type="button" data-i="'+L.indexOf(x)+'"><span class="ci"><img src="img/'+x.i+'" width="560" height="420" alt="'+esc(x.t)+'" loading="lazy"></span><b>'+esc(x.t)+'</b><small>'+esc(x.d)+'</small></button>';
  }).join('');
}
$$('#ltabs .tab').forEach(function(t){t.addEventListener('click',function(){
  $$('#ltabs .tab').forEach(function(x){x.setAttribute('aria-pressed',x===t)});renderL(t.dataset.g);
})});
lgrid.addEventListener('click',function(e){var c=e.target.closest('.card');if(!c)return;var x=L[+c.dataset.i];openLb('img/'+x.i,x.t,x.d,'Запросить поставку')});
renderL('plafon');

/* хозтовары */
var G=window.GOODS||[],cats=[],gtabs=$('#gtabs'),ggrid=$('#ggrid');
var CN={'Вешалки':'Вешалки','Ведра':'Вёдра','Тазы':'Тазы','Корзинки':'Корзинки','Аптечки':'Аптечки'};
G.forEach(function(x){if(cats.indexOf(x.cat)<0)cats.push(x.cat)});
function num(v){return String(v).replace('.',',')}
const groups=['Корзинки','Боксы',...cats.filter(c=>c!=='Корзинки')];
function items(c){
  if(c==='Боксы')return G.filter(x=>['КПК','АПБ','АПМ'].includes(x.a));
  return G.filter(x=>x.cat===c);
}
function details(x){
  const labels={v:'Объём',len:'Длина',w:'Ширина',h:'Высота',dia:'Диаметр',shoulder:'Ширина плеча'};
  return Object.keys(labels).filter(k=>x.dims[k]).map(k=>[labels[k],num(x.dims[k])+' '+(k==='v'?'л':'см')]);
}
function renderG(c){
  ggrid.innerHTML=items(c).map(x=>{
    const params=details(x).map(([label,value])=>'<span>'+label+' <strong>'+value+'</strong></span>').join('');
    return '<button class="good" type="button" data-i="'+G.indexOf(x)+'"><span class="ci"><img src="img/'+x.i+'" width="560" height="420" alt="" loading="lazy"></span><b>'+esc(x.k)+'</b><small>Артикул '+esc(x.a)+'</small><span class="specs">'+params+'</span></button>';
  }).join('');
}
gtabs.innerHTML=groups.map((c,i)=>'<button class="tab" type="button" aria-pressed="'+(!i)+'" data-c="'+c+'">'+(CN[c]||c)+'<sup>'+items(c).length+'</sup></button>').join('');
$$('.tab',gtabs).forEach(t=>t.onclick=()=>{
  $$('.tab',gtabs).forEach(x=>x.setAttribute('aria-pressed',x===t));
  renderG(t.dataset.c);
});
renderG(groups[0]);
ggrid.onclick=e=>{
  const card=e.target.closest('.good');
  if(!card)return;
  const x=G[card.dataset.i];
  openLb('img/'+x.i,x.k+' ('+x.a+')',[x.d,...details(x).map(v=>v.join(' '))].join('\n'),'Запросить поставку');
};

const view=$('#division-view'), choices=$$('.division-list button');
choices.forEach(button=>button.onclick=()=>{
  choices.forEach(item=>item.setAttribute('aria-pressed',item===button));
  const {id,img,description}=button.dataset;
  $('img',view).src=img;
  $('img',view).alt=$('b',button).textContent;
  $('a',view).href='#'+id;
  $('span',view).textContent=description;
});
const form=$('#request'), fields=form.elements, message=fields.message;
function selectProduct(text){
  if(!message.value || message.value===message.dataset.previous)message.value=text;
  else if(!message.value.includes(text))message.value+='\n'+text;
  message.dataset.previous=text;
}
$('#lbbtn').addEventListener('click',()=>selectProduct($('#lbt').textContent));
const ar=$('#axRange');
function ax(){
  const length=Number(ar.value), end=30+length;
  $('#axShaft').setAttribute('width',length);
  $('#axHole').setAttribute('cx',end-9);
  $('#axDim').setAttribute('d','M30 100H'+end);
  $('#axDimEnd').setAttribute('d','M'+end+' 94v12');
  $('#axTxt').setAttribute('x',30+length/2);
  $('#axTxt').textContent=length+' мм';
  $('#axBtn').textContent='Запросить оси '+length+' мм';
}
ar.oninput=ax;
ax();
$('#axBtn').onclick=()=>selectProduct('Оси ГОСТ 9650-80, диаметр 25 мм, длина '+ar.value+' мм');
function draft(){
  const phone=fields.phone.value.trim();
  fields.phone.setCustomValidity(/^[+()0-9 .-]+$/.test(phone)&&/^\d{10,15}$/.test(phone.replace(/\D/g,''))?'':'Укажите телефон с кодом города или оператора');
  message.setCustomValidity(message.value.trim()?'':'Опишите заказ');
  if(!form.reportValidity())return '';
  return [message.value.trim(),fields.client.value.trim(),phone].filter(Boolean).join('\n');
}
form.oninput=()=>{fields.phone.setCustomValidity('');message.setCustomValidity('');$('output',form).textContent=''};
form.onsubmit=e=>{
  e.preventDefault();
  const body=draft();
  if(!body)return;
  $('output',form).textContent='Завершите отправку в почтовом приложении. Если оно не открылось, скопируйте заявку и отправьте на plast36@mail.ru.';
  location.href='mailto:plast36@mail.ru?subject='+encodeURIComponent('Заявка на расчёт')+'&body='+encodeURIComponent(body);
};
$('#copy').onclick=async()=>{
  const body=draft();
  if(!body)return;
  const status=$('output',form);
  try{await navigator.clipboard.writeText(body);status.textContent='Заявка скопирована. Отправьте её на plast36@mail.ru.'}
  catch{status.textContent=body;window.getSelection().selectAllChildren(status)}
};
})();
