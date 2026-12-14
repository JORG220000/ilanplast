(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* меню */
var bg=$('#burger'),nav=$('#nav');
bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false')})});

/* датировщик: цифры месяцев */
var sn=$('#stampnums');
if(sn){var h='';for(var i=1;i<=12;i++){var a=(i/12)*Math.PI*2-Math.PI/2;h+='<text x="'+(50+31*Math.cos(a)).toFixed(1)+'" y="'+(53+31*Math.sin(a)).toFixed(1)+'">'+i+'</text>'}sn.innerHTML=h}

/* литниковая система: заливка при появлении */
var tree=$('#tree');
function go(){tree.classList.add('go')}
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){go();io.disconnect()}})},{threshold:.25});
  io.observe(tree);
}else go();
setTimeout(go,6000);

/* лайтбокс */
var lb=$('#lb');
function openLb(img,t,d,btn){
  $('#lbimg').src=img;$('#lbimg').alt=t;$('#lbt').textContent=t;$('#lbd').textContent=d;$('#lbbtn').textContent=btn||'Запросить';
  if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
}
$('#lbx').addEventListener('click',function(){lb.close()});
$('#lbbtn').addEventListener('click',function(){lb.close()});
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});

/* автосвет: каталог */
var L=window.LIGHTS||[],lgrid=$('#lgrid');
function renderL(g){
  lgrid.innerHTML=L.filter(function(x){return x.g===g}).map(function(x,i){
    return '<button class="card" type="button" data-i="'+L.indexOf(x)+'"><span class="ci"><img src="img/'+x.i+'" width="560" height="420" alt="'+esc(x.t)+'" loading="lazy"></span><b>'+esc(x.t)+'</b><small>'+esc(x.d)+'</small></button>';
  }).join('');
}
$$('#ltabs .tab').forEach(function(t){t.addEventListener('click',function(){
  $$('#ltabs .tab').forEach(function(x){x.setAttribute('aria-selected',x===t)});renderL(t.dataset.g);
})});
lgrid.addEventListener('click',function(e){var c=e.target.closest('.card');if(!c)return;var x=L[+c.dataset.i];openLb('img/'+x.i,x.t,x.d,'Запросить поставку')});
renderL('plafon');

/* хозтовары */
var G=window.GOODS||[],cats=[],gtabs=$('#gtabs'),ggrid=$('#ggrid');
var CN={'Вешалки':'Вешалки','Ведра':'Вёдра','Тазы':'Тазы','Корзинки':'Корзинки','Аптечки':'Аптечки'};
G.forEach(function(x){if(cats.indexOf(x.cat)<0)cats.push(x.cat)});
function num(v){return String(v).replace('.',',')}
function mainDim(x){
  var d=x.dims;
  if(x.cat==='Вешалки'||x.cat==='Корзинки')return d.len?{v:d.len,l:'длина'}:null;
  if(x.cat==='Тазы')return d.dia?{v:d.dia,l:'диаметр'}:null;
  if(x.cat==='Ведра')return d.h?{v:d.h,l:'высота'}:null;
  return null;
}
function renderG(c){
  var items=G.filter(function(x){return x.cat===c});
  var mx=Math.max.apply(null,items.map(function(x){var m=mainDim(x);return m?m.v:0}).concat([1]));
  ggrid.innerHTML=items.map(function(x){
    var d=x.dims,p=[];
    if(d.v)p.push(num(d.v)+' л');
    if(d.dia)p.push('Ø '+num(d.dia)+' см');
    if(d.len)p.push(num(d.len)+(d.w?' × '+num(d.w):'')+' см');
    if(d.h)p.push('h '+num(d.h)+' см');
    var m=mainDim(x);
    var r=m?'<div class="ruler">'+m.l+' '+num(m.v)+' см<div class="bar"><i style="width:'+(m.v/mx*100).toFixed(1)+'%"></i></div></div>':'';
    return '<div class="good"><div class="ci"><img src="img/'+x.i+'" width="560" height="420" alt="'+esc(x.k+' '+x.a)+'" loading="lazy"></div><div class="art">'+esc(x.a)+'</div><div class="k">'+esc(x.k)+'</div>'+(p.length?'<div class="dims">'+p.join(' · ')+'</div>':'')+'<p>'+esc(x.d)+'</p>'+r+'</div>';
  }).join('');
}
gtabs.innerHTML=cats.map(function(c,i){var n=G.filter(function(x){return x.cat===c}).length;return '<button class="tab" role="tab" type="button" aria-selected="'+(i===0)+'" data-c="'+esc(c)+'">'+esc(CN[c]||c)+'<sup>'+n+'</sup></button>'}).join('');
$$('.tab',gtabs).forEach(function(t){t.addEventListener('click',function(){
  $$('.tab',gtabs).forEach(function(x){x.setAttribute('aria-selected',x===t)});renderG(t.dataset.c);
})});
if(cats.length)renderG(cats[0]);

/* ось */
var ar=$('#axRange');
function ax(){
  var L0=+ar.value,x0=30;
  $('#axShaft').setAttribute('width',L0);
  $('#axHole').setAttribute('cx',x0+L0-9);
  $('#axDim').setAttribute('d','M30 100H'+(x0+L0));
  $('#axDimEnd').setAttribute('d','M'+(x0+L0)+' 94v12');
  var t=$('#axTxt');t.setAttribute('x',x0+L0/2);t.textContent=L0+' мм';
  $('#axBtn').textContent='Запросить оси '+L0+' мм';
}
ar.addEventListener('input',ax);ax();
$('#axBtn').addEventListener('click',function(){qPrefill={what:'Металлообработка, оси',msg:'Оси ГОСТ 9650-80, Ø25, длина '+ar.value+' мм'};applyPrefill()});

/* квиз */
var step=1,N=5,form=$('#qform'),mould=$('#mould'),mlt=$('#mlt'),qerr=$('#qerr');
var qPrefill=null;
function applyPrefill(){
  if(!qPrefill)return;
  var r=form.querySelector('input[name=what][value="'+qPrefill.what+'"]');if(r)r.checked=true;
  if(qPrefill.msg)form.msg.value=qPrefill.msg;
}
function fillTo(k){
  mlt.style.transform='scaleY('+(k/N)+')';
  $('#sprueMelt').setAttribute('opacity',k>0?1:0);
  $$('#qprog i').forEach(function(x,i){x.classList.toggle('on',i<k)});
}
function show(){
  $$('.qstep',form).forEach(function(s){s.hidden=+s.dataset.s!==step});
  $('#qback').hidden=step===1;
  $('#qnext').textContent=step===N?'Получить расчёт':'Дальше';
  qerr.hidden=true;
}
function val(n){var r=form.querySelector('input[name='+n+']:checked');return r?r.value:''}
var names=['what','have','vol','when'];
$('#qnext').addEventListener('click',function(){
  if(step<N){
    if(!val(names[step-1])){qerr.textContent='Выберите вариант';qerr.hidden=false;return}
    fillTo(step);step++;show();return;
  }
  var ph=form.phone.value.replace(/\D/g,'');
  if(ph.length<10){qerr.textContent='Укажите телефон';qerr.hidden=false;return}
  if(!form.ok.checked){qerr.textContent='Нужно согласие на обработку персональных данных';qerr.hidden=false;return}
  fillTo(N);
  var rows=[['Задача',val('what')],['Есть',val('have')],['Объём',val('vol')],['Срок',val('when')],['Имя',form.name.value||'—'],['Телефон',form.phone.value],['Комментарий',form.msg.value||'—']];
  $('#qsum').innerHTML=rows.map(function(r){return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'}).join('');
  setTimeout(function(){mould.classList.add('open')},700);
  form.hidden=true;$('#qdone').hidden=false;
});
$('#qback').addEventListener('click',function(){if(step>1){step--;fillTo(step-1);show()}});
form.addEventListener('change',function(e){if(e.target.type==='radio'&&step<N){setTimeout(function(){$('#qnext').click()},180)}});
$('#qreset').addEventListener('click',function(){form.reset();step=1;mould.classList.remove('open');fillTo(0);form.hidden=false;$('#qdone').hidden=true;show()});
show();fillTo(0);
})();
(function(){
  var copy=document.getElementById('qcopy'), summary=document.getElementById('qsum');
  copy.onclick=async function(){
    var lines=Array.from(summary.querySelectorAll('dt'),function(dt){
      return dt.textContent+': '+dt.nextElementSibling.textContent;
    });
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      copy.textContent='Скопировано';
    } catch(e) {
      window.getSelection().selectAllChildren(summary);
      copy.textContent='Скопируйте выделенный текст';
    }
  };
  document.getElementById('qreset').addEventListener('click',function(){
    summary.replaceChildren();
    copy.textContent='Скопировать заявку';
  });
})();
