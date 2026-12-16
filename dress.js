

(()=>{
const dlg=$('dressDialog');
const names=['Причёски','Верх','Низ','Обувь','Аксессуары'];
const labels=[
  [
    ['Неоновая чёлка','Электро-боб','Розовые кудри','Лайм-хвостики'],
    ['Глам-топ','Полосатый топ','Бомбер','Плюш-худи'],
    ['Мини-юбка','Широкие джинсы','Капри','Плиссе'],
    ['Балетки','Кеды','Платформы','Сапожки'],
    ['Очки','Сумочка','Корона','MP3-плеер']
  ],
  [
    ['Лайм-спайки','Фиолетовый флип','Бирюзовый вихрь','Розовый шэг'],
    ['Чёрная футболка','Бомбер','Полосатая футболка','Плюш-худи'],
    ['Синие джинсы','Брюки карго','Шорты','Чёрные брюки'],
    ['Кеды','Ботинки','Хайтопы','Лоферы'],
    ['Очки','Цепь','Кепка','Наушники']
  ]
];
let sex=0, items=[0,0,0,0], accessories=[];
let saved=store.get('dressLook',null);
if(saved&&[0,1].includes(saved.sex)&&Array.isArray(saved.items)&&saved.items.length>=4&&saved.items.slice(0,4).every(x=>Number.isInteger(x)&&x>=0&&x<4)){sex=saved.sex;items=saved.items.slice(0,4);accessories=[...new Set((Array.isArray(saved.accessories)?saved.accessories:saved.items.slice(4)).filter(x=>Number.isInteger(x)&&x>=0&&x<4))]}
const SKIN='#f3c4a0',BLUSH='#e995a0',EYE='#090909',WHITE='#fffaf8',OUT='#241525';
const svgWrap=(inner,label='Пиксельная кукла')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${label}">${inner}</svg>`;
const px=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" shape-rendering="crispEdges"/>`;
const star=(x,y,c)=>`<text x="${x}" y="${y}" font-size="2.8" text-anchor="middle" fill="${c}" style="font-family:Verdana">★</text>`;
function shadow(){return px(6,34,12,1,'#140a1f')+px(7,35,10,1,'#140a1f')}
function bodyBase(g){
  let s='';
  s+=px(8,3,8,7,SKIN)+px(9,10,6,1,SKIN); // head + neck
  s+=px(7,5,1,3,SKIN)+px(16,5,1,3,SKIN); // ears
  // Minimal black eyes, no coloured iris
  s+=px(10,6,1,1,EYE)+px(13,6,1,1,EYE); // black dot eyes
  s+=px(9,8,2,1,BLUSH)+px(13,8,2,1,BLUSH)+px(11,9,2,1,'#cf4e78');
  s+=px(7,11,2,7,SKIN)+px(15,11,2,7,SKIN); // arms
  s+=px(9,11,6,8,'#f8e7f3'); // undershirt
  s+=px(9,19,3,8,SKIN)+px(12,19,3,8,SKIN); // legs
  if(g===1){ s+=px(8,3,1,1,SKIN)+px(15,3,1,1,SKIN); }
  return s;
}
function hair(g,i){
  const girl=[
    {d:()=>px(7,1,10,2,'#fff35d')+px(6,3,3,4,'#fff35d')+px(15,3,3,4,'#fff35d')+px(8,2,8,1,'#ffd400')},
    {d:()=>px(7,1,10,3,'#5de8ff')+px(5,4,4,4,'#5de8ff')+px(15,4,4,4,'#5de8ff')+px(8,1,1,1,'#c6fbff')+px(14,1,1,1,'#c6fbff')},
    {d:()=>px(7,1,10,3,'#ff6ed1')+px(6,4,3,7,'#ff6ed1')+px(15,4,3,7,'#ff6ed1')+px(8,2,1,1,'#ffd4f3')+px(14,2,1,1,'#ffd4f3')},
    {d:()=>px(8,1,8,2,'#95ff4b')+px(4,3,3,3,'#95ff4b')+px(17,3,3,3,'#95ff4b')+px(3,6,3,5,'#95ff4b')+px(18,6,3,5,'#95ff4b')+px(4,3,1,1,'#fff')+px(18,3,1,1,'#fff')}
  ];
  const boy=[
    {d:()=>px(7,1,10,2,'#d9ff37')+px(6,3,2,2,'#d9ff37')+px(9,0,2,2,'#d9ff37')+px(12,1,2,2,'#d9ff37')+px(15,3,2,2,'#d9ff37')},
    {d:()=>px(7,1,10,2,'#b47cff')+px(6,3,5,2,'#b47cff')+px(8,4,5,2,'#b47cff')+px(12,5,3,1,'#e9d4ff')},
    {d:()=>px(7,1,10,3,'#4ef6e0')+px(6,4,2,3,'#4ef6e0')+px(16,4,2,3,'#4ef6e0')+px(10,0,2,2,'#d4fffb')+px(12,0,2,2,'#4ef6e0')},
    {d:()=>px(7,1,10,3,'#ff78da')+px(5,4,4,2,'#ff78da')+px(15,4,4,2,'#ff78da')+px(8,2,1,1,'#ffe2f5')+px(14,2,1,1,'#ffe2f5')}
  ];
  return (g===1?boy:girl)[i].d();
}
function top(g,i){
  if(g===0){
    return [
      px(9,11,6,7,'#f53d93')+px(10,12,4,1,'#ffd56f')+star(12,16,'#fff0ba'),
      px(9,11,6,7,'#fffaf8')+px(9,12,6,1,'#ff6f96')+px(9,14,6,1,'#ff6f96')+px(9,16,6,1,'#ff6f96'),
      px(8,11,8,8,'#5a85c9')+px(6,12,2,6,'#5a85c9')+px(16,12,2,6,'#5a85c9')+px(10,12,4,1,'#dbe9ff')+px(11,13,2,5,'#dbe9ff'),
      px(8,11,8,8,'#e6a7e8')+px(6,12,2,6,'#e6a7e8')+px(16,12,2,6,'#e6a7e8')+px(10,12,4,1,'#fff0ff')+px(9,18,6,1,'#b78ce0')
    ][i];
  }
  return [
    px(9,11,6,7,'#1f1f29')+px(10,12,4,1,'#c9c2ff'),
    px(8,11,8,8,'#a4587a')+px(6,12,2,6,'#a4587a')+px(16,12,2,6,'#a4587a')+px(10,12,4,1,'#ffd65e')+px(11,13,2,4,'#ffefc0'),
    px(9,11,6,7,'#fff8f0')+px(9,12,6,1,'#e6506c')+px(9,14,6,1,'#e6506c')+px(9,16,6,1,'#e6506c'),
    px(8,11,8,8,'#bfb8c9')+px(6,12,2,6,'#bfb8c9')+px(16,12,2,6,'#bfb8c9')+px(10,12,4,1,'#ffffff')+px(9,18,6,1,'#9c8eb0')
  ][i];
}
function bottom(g,i){
  if(g===0){
    return [
      px(8,19,8,4,'#e53f93')+px(9,23,3,4,'#f3c4a0')+px(12,23,3,4,'#f3c4a0'),
      px(8,19,8,2,'#6ea2ea')+px(9,21,3,8,'#6ea2ea')+px(12,21,3,8,'#6ea2ea')+px(8,20,8,1,'#d8e6ff'),
      px(8,19,8,3,'#e68cb5')+px(9,22,3,7,'#a88f62')+px(12,22,3,7,'#a88f62')+px(8,21,8,1,'#ffd7eb'),
      px(8,19,8,7,'#cf97f3')+px(8,20,8,1,'#ffdfff')+px(9,21,1,5,'#b271df')+px(11,21,1,5,'#b271df')+px(13,21,1,5,'#b271df')+px(15,21,1,5,'#b271df')
    ][i];
  }
  return [
    px(8,19,8,2,'#5d88d1')+px(9,21,3,8,'#5d88d1')+px(12,21,3,8,'#5d88d1'),
    px(8,19,8,3,'#887a55')+px(9,22,3,7,'#887a55')+px(12,22,3,7,'#887a55')+px(8,21,8,1,'#b3a57c'),
    px(8,19,8,5,'#e8d8d2')+px(9,24,3,3,'#f3c4a0')+px(12,24,3,3,'#f3c4a0'),
    px(8,19,8,2,'#2d2037')+px(9,21,3,8,'#2d2037')+px(12,21,3,8,'#2d2037')+px(9,27,1,2,'#473559')+px(14,27,1,2,'#473559')
  ][i];
}
function shoes(g,i){
  const sets=g===0?
    [px(9,27,3,3,'#3f2745')+px(12,27,3,3,'#3f2745')+px(8,29,5,1,'#e8d095')+px(11,29,5,1,'#e8d095'),
     px(9,28,3,2,'#ffffff')+px(12,28,3,2,'#ffffff')+px(8,29,5,1,'#ff77a8')+px(11,29,5,1,'#ff77a8'),
     px(9,26,3,4,'#ffb4dc')+px(12,26,3,4,'#ffb4dc')+px(9,30,3,1,'#704b59')+px(12,30,3,1,'#704b59'),
     px(9,28,3,2,'#f8e0ea')+px(12,28,3,2,'#f8e0ea')+px(10,28,1,1,'#f47da4')+px(13,28,1,1,'#f47da4')]:
    [px(9,28,3,2,'#ffffff')+px(12,28,3,2,'#ffffff')+px(8,29,5,1,'#5c6fdd')+px(11,29,5,1,'#5c6fdd'),
     px(9,27,3,3,'#493938')+px(12,27,3,3,'#493938')+px(8,29,5,1,'#d0bb8d')+px(11,29,5,1,'#d0bb8d'),
     px(9,27,3,3,'#151520')+px(12,27,3,3,'#151520')+px(9,26,3,1,'#ff515f')+px(12,26,3,1,'#ff515f'),
     px(9,28,3,2,'#2d2338')+px(12,28,3,2,'#2d2338')+px(8,29,5,1,'#c7b68c')+px(11,29,5,1,'#c7b68c')];
  return sets[i];
}
function accessory(g,i){
  const glasses=px(7,6,4,2,'#111')+px(13,6,4,2,'#111')+px(11,6,2,1,'#111')+px(8,7,2,1,'#8fe8ff')+px(14,7,2,1,'#8fe8ff')+px(8,8,2,1,'#8fe8ff')+px(14,8,2,1,'#8fe8ff');
  if(g===0){
    return [
      glasses,
      px(16,18,4,4,'#ff6eb8')+px(17,19,2,2,'#ffd8ec')+px(15,20,1,4,'#f3c4a0'),
      px(9,0,6,1,'#fab940')+px(10,1,1,1,'#fff4cb')+px(13,1,1,1,'#fff4cb'),
      px(5,15,2,4,'#1f1f29')+px(5,15,1,2,'#c7ffd7')+px(5,18,2,1,'#ff68a5')
    ][i];
  }
  return [
    glasses,
    px(9,10,6,1,'#d6b15d')+px(10,11,4,1,'#d6b15d'),
    px(8,1,8,2,'#4161c9')+px(7,3,3,1,'#4161c9')+px(14,3,3,1,'#4161c9'),
    px(6,5,2,4,'#2f2f3b')+px(16,5,2,4,'#2f2f3b')+px(8,4,8,1,'#73738e')
  ][i];
}
function bgDecor(){
  return px(0,0,24,36,'#34104b')+px(1,1,22,34,'#43125d')+px(2,2,20,32,'#5a1b77')+star(4,6,'#fab940')+star(20,10,'#ffdff5')+star(5,31,'#f776b0')+star(19,28,'#d8ed48');
}
function renderDoll(g,arr,label='Пиксельная кукла',acc=accessories){
  const doll='<g transform="translate(0 1)">'+bodyBase(g)+hair(g,arr[0])+top(g,arr[1])+bottom(g,arr[2])+shoes(g,arr[3])+acc.map(i=>accessory(g,i)).join('')+'</g>';
  const inner=bgDecor()+shadow()+doll;
  return svgWrap(inner,label);
}

function itemPreview(g,k,i){const parts=[hair,top,bottom,shoes,accessory];const crops=['2 0 20 13','5 10 14 10','6 18 12 12','6 25 12 7'];const ac=g===0?['7 5 10 4','14 17 7 8','8 0 8 3','4 14 5 6']:['7 5 10 4','8 9 8 4','6 0 12 5','5 3 14 7'];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${k===4?ac[i]:crops[k]}" aria-hidden="true">${parts[k](g,i)}</svg>`}
function draw(){
  const svg=renderDoll(sex,items,'Выбранный образ');
  $('dressDoll').innerHTML=svg;$('dressPreview').innerHTML=svg;
  $('dressLook').textContent=items.map((x,k)=>labels[sex][k][x]).concat(accessories.length?accessories.map(i=>labels[sex][4][i]):['Без аксессуаров']).join(' · ');
  $('dressGirl').setAttribute('aria-pressed',String(sex===0));$('dressBoy').setAttribute('aria-pressed',String(sex===1));
  let root=$('dressOptions');root.replaceChildren();labels[sex].forEach((group,k)=>{
    let r=el('div',null,'dress-row');r.append(el('b',names[k]+(k===4?' (можно несколько)':' (4)')));
    let grid=el('div',null,'dress-choices');group.forEach((v,i)=>{let b=el('button');b.type='button';b.setAttribute('aria-pressed',String(k===4?accessories.includes(i):items[k]===i));b.innerHTML=itemPreview(sex,k,i);b.append(document.createTextNode(v));b.onclick=()=>{if(k===4){accessories=accessories.includes(i)?accessories.filter(j=>j!==i):[...accessories,i].sort((a,b)=>a-b)}else items[k]=i;draw();$('dressOptions').children[k].querySelectorAll('button')[i]?.focus()};grid.append(b)});r.append(grid);if(k===4){let clear=el('button','Снять все аксессуары','clear-accessories');clear.type='button';clear.disabled=!accessories.length;clear.onclick=()=>{accessories=[];draw()};r.append(clear)}root.append(r)})
}

 const shareForm=$('dressShareForm'), shareSubmit=shareForm.querySelector('button[type=submit]');
 const maskOf=arr=>arr.reduce((m,i)=>m|(1<<i),0);
 const describe=(g,arr,acc)=>arr.map((x,k)=>labels[g][k][x]).concat(acc.length?acc.map(i=>labels[g][4][i]):['Без аксессуаров']).join(' · ');
 window.renderSharedLook=(g,arr,mask)=>{const card=el('div',null,'shared-look');const acc=[0,1,2,3].filter(i=>mask&(1<<i));const art=el('div');art.innerHTML=renderDoll(g,arr,'Пиксельный образ гостя',acc);const info=el('div',null,'look-details');info.append(el('strong','★ Мой образ на днюху ★'),el('span',describe(g,arr,acc)));card.append(art.firstElementChild,info);return card;};
 let shareLook=null;
 function hideShare(){shareForm.hidden=true;shareLook=null;}
 $('dressShare').onclick=()=>{shareLook={sex,items:items.slice(),mask:maskOf(accessories)};shareForm.hidden=false;$('dressShareStatus').textContent='';$('dressSharePreview').replaceChildren(window.renderSharedLook(shareLook.sex,shareLook.items,shareLook.mask));if(!$('dressShareName').value)$('dressShareName').value=$('commentForm').elements.name.value||$('rsvpForm').elements.name.value||'';shareForm.scrollIntoView({block:'nearest'});$('dressShareName').focus({preventScroll:true});};
 $('dressShareCancel').onclick=hideShare;
 shareForm.onsubmit=async e=>{e.preventDefault();if(!shareLook||shareSubmit.disabled)return;const name=$('dressShareName').value.trim(),note=$('dressShareNote').value.trim();if(!name){$('dressShareStatus').textContent='Введи свой ник.';return}const snapshot=shareLook;const message=`[LOOK:${snapshot.sex}:${snapshot.items.join('')}:${snapshot.mask}] ${note||'Мой лук на днюху ;3'}`;shareSubmit.disabled=true;try{if(!live)throw Error('Сначала войди на сайт.');await api('comment',{name,message,parent:null});hideShare();$('dressShareNote').value='';dlg.close();$('commentMsg').textContent='Твой образ опубликован! ;3';$('guestbook').scrollIntoView({behavior:'smooth'});try{renderComments(await api('comments'))}catch(err){console.warn('Запись сохранена; обновление стенки:',err)}}catch(err){$('dressShareStatus').textContent=err.message}finally{shareSubmit.disabled=false}};
 function open(){ hideShare(); draw(); $('dressStatus').textContent=''; if(!dlg.open) dlg.showModal(); }
 $('promoSlay').onclick=open;
 $('dressOpen').onclick=open;
 $('dressClose').onclick=()=>dlg.close();
 $('dressGirl').onclick=()=>{ sex=0; items=[0,0,0,0]; accessories=[]; draw(); };
 $('dressBoy').onclick=()=>{ sex=1; items=[0,0,0,0]; accessories=[]; draw(); };
 $('dressRandom').onclick=()=>{ items=items.map(()=>Math.floor(Math.random()*4)); accessories=[0,1,2,3].filter(()=>Math.random()<.5); draw(); };
 $('dressSave').onclick=()=>{ $('dressStatus').textContent=store.set('dressLook',{sex,items,accessories}) ? 'Пиксельный образ сохранён! ;3' : 'Не удалось сохранить образ.'; };
 draw();
})();
