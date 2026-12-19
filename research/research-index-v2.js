(()=>{'use strict';
const items=[
{key:'ri',id:'01',title:'|RU| Интеллект',category:'INTELLECTUAL HISTORY',question:'Как идеи, люди и институты складываются в историю вычислительной культуры?',process:'Люди → школы → методы → технологии.',result:'История технологий складывается из траекторий передачи знания между поколениями и институциями, а не из изолированных эпох.',route:'/research/russian-intellect/',image:'/assets/art-is-you/research/russian-intellect-current-neutral.png',alt:'Актуальная нейтральная карта исследования «Русский интеллект»',evidence:'selected-route'},
{key:'reverse',id:'02',title:'Обратный промпт',category:'MACHINE READING',question:'Что сохраняется и теряется, когда произведение переводится из изображения в текст и обратно?',process:'Оригинал → экфрасис → промпт → две системы → сопоставление.',result:'Корпус показывает диапазон машинных операций — от прерывания до нормализации, редукции и перекодировки.',route:'/research/reverse-prompt/',image:'/assets/art-is-you/research/reverse-prompt/reverse-prompt-experiment-schema-snob.png',alt:'Схема эксперимента «Обратный промпт»'},
{key:'field',id:'03',title:'Полевые исследования',category:'FIELD METHODS',question:'Как наблюдение территории превращается в проектное решение?',process:'Территория → наблюдение → метод → материал.',result:'Территория меняет проект через наблюдение, архив, поведение, материал и моделирование, переводя условия места в художественную форму.',route:'/research/lab/',image:'/assets/static.tildacdn.com/Arch_2019_artre003.jpeg',alt:'Arch_2019: наблюдение, найденный объект и проектная трансформация'},
{key:'prearchive',id:'04',title:'Преархив',category:'MEMORY & EVIDENCE',question:'Почему сконструированное прошлое начинает выглядеть как документ?',process:'Кейс → режим документа → механизм доверия → сопоставление.',result:'Документ может создавать прошлое, авторов, институции и материальные следы для вымышленного мира.',route:'/protoarchive/',image:'/assets/art-is-you/research/prearchive-vertical-temp.png',alt:'Документ и типология исследования «Преархив»'},
{key:'living',id:'05',title:'Живое как медиум',category:'LIVING SYSTEMS',question:'Что меняется в произведении, когда живое становится героем?',process:'Объект → модель → материал → действующая система.',result:'Сопоставление показывает изменение художественной операции с живым — от описания и моделирования к включению в материал и условия работы.',route:'/research/russian-bioart-history/',image:'./assets/living-microbial-agar-snob-2026.jpg',alt:'Микробиальное искусство на агаре: иллюстрация к авторской статье о биоарте'},
{
  "key": "quantum",
  "id": "06",
  "title": "Квантовая запутанность",
  "category": "QUANTUM TECHNOLOGIES",
  "question": "Как связаны научные школы, современные исследователи и компании, которые работают с квантовыми технологиями в России?",
  "process": "Выберите учёного, технологию или компанию, чтобы проследить связи и проверить их по источникам.",
  "result": "258 узлов · 264 связи",
  "route": "/research/quantum-technologies/",
  "image": "/research/quantum-technologies/map.png",
  "alt": "Фрагмент карты квантовых технологий"
},
{
  "key": "artakt",
  "id": "07",
  "title": "АртАкт. Слова",
  "category": "LANGUAGE ATLAS",
  "question": "Какими словами описывают вечное?",
  "process": "Исследуем язык художников, обращаясь к пяти понятиям: любви, ненависти, жизни, смерти и мечте.",
  "result": "Ранняя версия атласа: частоты и состав выборки уточняются.",
  "route": "/research/artakt-language/",
  "image": "/research/artakt-preview.svg",
  "alt": "Предпросмотр частотного атласа пяти понятий"
},
{
  "key": "dialogue-with-machine",
  "id": "08",
  "title": "Диалог с машиной",
  "category": "HUMAN–TECHNOLOGY RESEARCH",
  "question": "Что происходит с человеком, когда искусственный интеллект становится его постоянным интеллектуальным партнёром?",
  "process": "Смысловая схема первого занятия: от делегирования интеллектуальной работы — к распределённому мышлению и гипотезе об интеллектуальной эстафете.",
  "result": "Карта понятий и связей · RESEARCH MAP / PROPOSED. Доверие, автономия, распределённое мышление, авторство и интеллектуальное наследие.",
  "route": "/research/dialogue-with-machine/",
  "image": "/research/dialogue-with-machine/map.png",
  "alt": "Карта понятий и связей первого занятия"
}
];
const selector=document.querySelector('.rp-selector'),active=document.querySelector('.rp-active');let selected=0,interacted=false,expanded=true;
const media=i=>`<figure class="rp-media"><div class="index-preview__media"><img src="${i.image}" alt="${i.alt}" loading="eager" decoding="async"></div><figcaption>${i.evidence==='selected-route'?'КАРТА / АКТУАЛЬНАЯ ВЕРСИЯ / ЛЮДИ → ТЕХНОЛОГИИ → КОМПАНИИ':i.category+' / EVIDENCE PREVIEW'}</figcaption></figure>`;
const mobileIndex=matchMedia('(max-width:768px)');
const workspace=active.parentElement;
['ВЫБРАТЬ ИССЛЕДОВАНИЕ','ПРЕДПРОСМОТР'].reverse().forEach(text=>{
  const label=document.createElement('div');label.className='index-navigation__label';label.textContent=text;workspace.prepend(label);
});
function placePreview(){
  const mobile=mobileIndex.matches;
  active.hidden=mobile&&!expanded;
  selector.setAttribute('role','group');
  active.setAttribute('role','region');
  [...selector.children].filter(e=>e.classList.contains('rp-row')).forEach((row,n)=>{
    const button=row.querySelector('.rp-row-button'),on=n===selected&&(!mobile||expanded);
    button.id=`research-selector-${n}`;
    button.setAttribute('role',mobile?'button':'link');
    button.removeAttribute('aria-selected');
    if(mobile)button.setAttribute('aria-expanded',String(on));else button.removeAttribute('aria-expanded');
    button.tabIndex=0;
    row.classList.remove('is-selected');
    row.classList.toggle('is-preview',on);
    row.classList.toggle('is-open',mobile&&on);
    let action=button.querySelector('.rp-row-action');
    if(!action){action=document.createElement('span');action.className='rp-row-action';action.setAttribute('aria-hidden','true');button.append(action);}
    action.textContent=mobile?(on?'−':'+'):'→';
  });
  active.setAttribute('aria-labelledby',`research-selector-${selected}`);
  if(mobile)selector.children[selected].append(active);else workspace.append(active);
}
function render(index,user=true){
  interacted=interacted||user;
  if(index===selected&&active.children.length){placePreview();return;}
  selected=index;const i=items[index];
  active.innerHTML=`<header class="index-preview__header"><span class="index-preview__number">${i.id}</span><div class="index-preview__identity"><h2>${i.title}</h2><p class="index-preview__meta">${i.category} · ${i.id} / ${String(items.length).padStart(2,'0')}</p></div></header>${media(i)}<p class="rp-selected-question">${i.question}</p><div class="rp-proof"><p><span class="rp-proof__label">МЕТОД</span><span>${i.process}</span></p><p><span class="rp-proof__label">РЕЗУЛЬТАТ</span><span>${i.result}</span></p></div><a class="rp-cta" href="${i.route}">Открыть исследование →</a>`;
  placePreview();
}
const togglePreview=n=>{expanded=n===selected?!expanded:true;render(n);};
items.forEach((i,n)=>{
  const row=document.createElement('article');row.className='rp-row';row.id=i.key;
  row.innerHTML=`<a class="rp-row-button" href="${i.route}" aria-controls="rp-active"><span class="rp-number">${i.id}</span><span><strong class="rp-row-title">${i.title}</strong><small class="rp-category">${i.category}</small></span></a>`;
  const link=row.querySelector('a');
  row.addEventListener('mouseenter',()=>{if(!mobileIndex.matches)render(n)});
  link.addEventListener('focus',()=>{if(!mobileIndex.matches)render(n)});
  link.addEventListener('click',event=>{if(mobileIndex.matches){event.preventDefault();togglePreview(n)}});
  link.addEventListener('keydown',event=>{if(mobileIndex.matches&&event.key===' '){event.preventDefault();togglePreview(n)}});
  selector.append(row);
});
selector.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?items.length-1:(selected+(e.key==='ArrowDown'?1:items.length-1))%items.length;expanded=true;render(next);selector.children[next].querySelector('.rp-row-button').focus()});render(0,false);
mobileIndex.addEventListener('change',placePreview);
// Adapted from Lieflat Charts G6, templates/glance-gallery.html (4b4e75b).
// https://github.com/larashero3-dotcom/lieflat-charts — https://polyformproject.org/licenses/noncommercial/1.0.0/
const edges = [
  ['ri','quantum','Научные школы и технологии'],
  ['ri','dialogue-with-machine','Передача знаний между поколениями'],
  ['reverse','prearchive','Реконструкция без прямого доступа'],
  ['field','living','Активный материал'],
  ['field','prearchive','Архив и документ'],
  ['reverse','dialogue-with-machine','Машинная обработка текста'],
  ['reverse','artakt','Описание искусства словами']
];
const list = document.querySelector('#rg-list');
const detail = document.querySelector('#rg-links');
const map = document.querySelector('#rg-map');
const byKey = new Map(items.map(item=>[item.key,item]));
let graph;
function choose(key){
  const shown = edges.filter(([a,b])=>!key||a===key||b===key);
  const related = new Set(shown.flatMap(([a,b])=>[a,b]));
  for(const button of list.children){
    button.setAttribute('aria-pressed',String(button.value===key));
  }
  detail.replaceChildren();
  for(const [a,b,label] of shown){
    const row=document.createElement('p');
    const left=byKey.get(a),right=byKey.get(b);
    row.innerHTML=`<a href="${left.route}" title="${left.title}">${key?left.title:left.id}</a> ↔ <a href="${right.route}" title="${right.title}">${key?right.title:right.id}</a> · ${label}`;
    detail.append(row);
  }
  if(!graph)return;
  const style=getComputedStyle(map);
  const color=name=>style.getPropertyValue('--rp-'+name).trim();
  graph.setOption({
    animationDuration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:450,
    animationEasing:'quarticOut',
    series:[{
      type:'graph',layout:'circular',circular:{rotateLabel:false},
      left:32,right:32,top:32,bottom:32,
      data:items.map(i=>({
        id:i.key,name:i.title,symbolSize:40,
        itemStyle:{color:i.key===key?color('blue'):color('text'),opacity:related.has(i.key)?1:.25},
        label:{show:true,formatter:i.id,position:'inside',color:color('bg'),fontFamily:'PT Mono',fontSize:14}
      })),
      links:edges.map(([source,target,label])=>({
        source,target,name:label,
        lineStyle:{width:1.6,color:key?color('blue'):color('text'),
          opacity:!key||key===source||key===target ? .7 : .09,curveness:.28}
      })),
      emphasis:{focus:'adjacency',lineStyle:{color:color('blue'),opacity:1}}
    }]
  });
}
items.forEach(i=>{
  const button=document.createElement('button');
  button.type='button';
  button.value=i.key;
  button.textContent=i.id+'  '+i.title;
  button.onclick=()=>choose(i.key);
  list.append(button);
});
document.querySelector('.rp-atlas-reset').onclick=()=>choose(null);
choose(null);
window.addEventListener('DOMContentLoaded',()=>{
  if(!window.echarts){map.hidden=true;return;}
  graph=echarts.init(map,null,{renderer:'svg'});
  graph.on('click','series.graph',p=>{if(p.dataType==='node')choose(p.data.id)});
  new ResizeObserver(()=>graph.resize()).observe(map);
  choose(null);
});
function openFragment(){
  const index=items.findIndex(i=>'#'+i.key===location.hash);
  if(index<0)return;
  expanded=true;
  render(index);
  selector.children[index].scrollIntoView();
}
window.addEventListener('hashchange',openFragment);
openFragment();
customElements.whenDefined('art-is-you-header').then(()=>setTimeout(()=>{document.querySelectorAll('art-is-you-header a').forEach(a=>{if(new URL(a.href,location.href).pathname==='/research/'){a.classList.add('is-current');a.setAttribute('aria-current','location')}})},0));
})();
