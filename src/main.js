import {task, theory, theoryExamples} from './pilot/data.mjs?v=17';
import {topics,questions,difficultySeconds} from './pilot/quiz-bank.mjs?v=24';
import {sceneSvg} from './pilot/quiz-view.mjs?v=24';
const app = document.querySelector('#app');
const topicSelection = new Set();
const selectedDifficulties = new Set(['basic','medium','advanced']);
let cleanupHero = () => {};
let activeQuiz = null;

const mentor = '<img class="mentor-art" src="./assets/mentor.webp" alt="Нарисованный наставник показывает дизайн на листе" width="1024" height="1536">';
const hero = () => `<section class="hero" aria-labelledby="hero-title">
  <svg class="svg-filters" aria-hidden="true" focusable="false"><filter id="silkWarp"><feTurbulence type="fractalNoise" baseFrequency=".008 .022" numOctaves="2" seed="8" result="grain"><animate attributeName="baseFrequency" values=".008 .022;.009 .025;.008 .022" dur="8s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="grain" scale="11" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
  <div class="hero-scene" aria-hidden="true"><div class="art-stage">
    <div class="visual-layer layer-silk-back" data-layer="silk-back"><div class="layer-motion"><img src="./assets/hero-scene/silk-back.webp" alt="" fetchpriority="high"></div></div>
    <div class="visual-layer layer-perforated" data-layer="perforated"><div class="layer-motion"><img src="./assets/hero-scene/perforated-metal.webp" alt=""></div></div>
    <div class="visual-layer layer-red" data-layer="red"><div class="layer-motion"><img src="./assets/hero-scene/red-glass.webp" alt=""></div></div>
    <div class="visual-layer layer-letter" data-layer="letter"><div class="layer-motion"><img src="./assets/hero-scene/glass-a.webp" alt=""></div></div>
    <div class="visual-layer layer-relief" data-layer="relief"><div class="layer-motion"><img src="./assets/hero-scene/paper-relief.webp" alt=""></div></div>
    <div class="visual-layer layer-silk-front" data-layer="silk-front"><div class="layer-motion"><img src="./assets/hero-scene/silk-front.webp" alt=""></div></div>
  </div></div>
  <button class="hero-theory" type="button" aria-label="Открыть теорию" title="Теория"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22.5zM4 5.5v17M8 7h8M8 11h8"/></svg></button>
  <div class="hero-heading"><h1 id="hero-title" class="hero-title"><span class="title-line"><span>Можешь<span class="hero-title-mobile-break"></span> объяснить</span></span><span class="title-line"><span>своё <span class="title-accent">решение?</span></span></span></h1><p class="hero-description">Выбирай темы и проверяй, насколько уверенно ты применяешь принципы графического дизайна.</p></div>
  <div class="skill-slider" role="slider" tabindex="0" aria-label="Проверь свои навыки" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="Перетащи ручку вправо, чтобы проверить свои навыки"><div class="slider-track"><span class="slider-label" aria-hidden="true">Проверь свои навыки</span><span class="slider-thumb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15M12 5l7 7-7 7"/></svg></span></div></div>
</section>`;

const topicPaths = {layers:'<path d="m3 8 13-6 13 6-13 7zM3 15l13 7 13-7M3 22l13 7 13-7"/>',type:'<text x="1" y="24" font-family="Georgia" font-size="24" fill="#ddd" stroke="none">Aa</text>',color:'<g stroke="none"><circle cx="16" cy="10" r="9" fill="#ff343b" opacity=".9"/><circle cx="9" cy="21" r="9" fill="#32a8ed" opacity=".8"/><circle cx="23" cy="21" r="9" fill="#ff343b" opacity=".75"/></g>',tree:'<rect x="12" y="2" width="8" height="7" rx="1"/><path d="M16 9v9M5 22v-4h22v4"/><rect x="1" y="22" width="8" height="7" rx="1"/><rect x="12" y="22" width="8" height="7" rx="1"/><rect x="23" y="22" width="8" height="7" rx="1"/>',bars:'<g fill="#c8cdd5" stroke="none"><rect x="4" y="18" width="6" height="11" rx="1"/><rect x="13" y="10" width="6" height="19" rx="1"/><rect x="22" y="3" width="6" height="26" rx="1"/></g>',search:'<circle cx="13" cy="13" r="11"/><path d="m21 21 9 9M8 18v-5m5 5V9m5 9V6"/>',cube:'<path d="m16 2 13 7v15l-13 7-13-7V9zM3 9l13 8 13-8M16 17v14"/>',chat:'<path d="M3 4h26v19H13l-7 6v-6H3zM8 10h16M8 16h11"/>',eye:'<path d="M1 16Q16-5 31 16 16 37 1 16Z"/><circle cx="16" cy="16" r="6"/>',grid:'<rect x="3" y="3" width="11" height="11" rx="1"/><rect x="18" y="3" width="11" height="11" rx="1"/><rect x="3" y="18" width="11" height="11" rx="1"/><rect x="18" y="18" width="11" height="11" rx="1"/>'};
function topicRibbons(){let lines='';for(let i=0;i<44;i++){const t=i/43;lines+=`<path d="M-80 ${100+t*65} C110 ${-70+t*145},180 ${190-t*90},280 ${70+t*30} S430 ${30+t*90},490 ${140+t*80}" fill="none" stroke="url(#topics-blue)" stroke-width=".55" opacity="${.2+t*.35}"/><path d="M${210+t*50} 290 C${260+t*40} 150,${290+t*20} 60,440 ${20+t*100}" fill="none" stroke="url(#topics-red)" stroke-width=".7" opacity=".45"/><path d="M-70 ${780+t*80} Q120 ${910-t*100} 280 ${790+t*40} T460 ${670+t*60}" fill="none" stroke="url(#topics-blue)" stroke-width=".65" opacity=".5"/>`;}return '<path d="M230 290Q300 80 430 35" stroke="#ff3035" stroke-width="12" fill="none" filter="url(#topics-blur)" opacity=".65"/>'+lines+'<path d="M230 290Q300 80 430 35" stroke="url(#topics-red)" stroke-width="1.4" fill="none"/>';}

function topicCount(topicId, levels=selectedDifficulties){return questions.filter(q=>q.topicId===topicId&&levels.has(q.difficulty)).length}
function topicDurationSeconds(topicId, levels=selectedDifficulties){return questions.filter(q=>q.topicId===topicId&&levels.has(q.difficulty)).reduce((sum,q)=>sum+difficultySeconds[q.difficulty],0)}
const durationLabel=seconds=>'≈ '+Math.ceil(seconds/60)+' мин.';
const questionWord=count=>{const lastTwo=count%100,last=count%10;return lastTwo>=11&&lastTwo<=14?'вопросов':last===1?'вопрос':last>=2&&last<=4?'вопроса':'вопросов'};
const topicScreen = () => `<section class="topics-screen" aria-labelledby="topics-title">
  <svg class="topics-backdrop" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="topics-blue"><stop stop-color="#335c88" stop-opacity="0"/><stop offset=".55" stop-color="#a8c9ff" stop-opacity=".7"/><stop offset="1" stop-color="#4a6b96" stop-opacity="0"/></linearGradient><linearGradient id="topics-red"><stop stop-color="#ff3035" stop-opacity="0"/><stop offset=".6" stop-color="#ff343a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb2a2" stop-opacity=".9"/></linearGradient><filter id="topics-blur"><feGaussianBlur stdDeviation="9"/></filter></defs><g>${topicRibbons()}</g></svg>
  <div class="topics-layout">
    <header class="topics-header"><button class="home-button" type="button" aria-label="На главную"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg></button><h1 id="topics-title">Выбери темы<br><span>для проверки</span></h1><p>Отметь направления, в которых хочешь проверить понимание принципов графического дизайна.</p></header>
    <div class="topics-controls">
      <div class="topics-controls-row"><div class="filter-wrap"><button class="filter-button" type="button" aria-expanded="false" aria-controls="duration-menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18l-7 8v5l-4 2v-7z"/></svg><span>На одну тему: без ограничений</span></button><div id="duration-menu" class="filter-menu" hidden role="group" aria-label="Время на одну тему"><button type="button" data-limit="" aria-pressed="true">Без ограничений</button><button type="button" data-limit="10" aria-pressed="false">До 10 мин.</button><button type="button" data-limit="15" aria-pressed="false">До 15 мин.</button><button type="button" data-limit="20" aria-pressed="false">До 20 мин.</button><button type="button" class="filter-reset">Сбросить всё</button></div></div><button class="select-visible" type="button" aria-pressed="false"><span class="select-circle" aria-hidden="true"></span><span class="select-label">Выбрать все видимые</span></button></div>
      <div class="difficulty-controls" role="group" aria-label="Фильтр по сложности"><span class="difficulty-label">Сложность</span><button type="button" data-difficulty="basic" aria-pressed="true">Базовый</button><button type="button" data-difficulty="medium" aria-pressed="true">Средний</button><button type="button" data-difficulty="advanced" aria-pressed="true">Продвинутый</button></div>
      <p class="filter-summary" aria-live="polite" hidden></p><p class="duration-note">Фильтр учитывает время одной темы. На кнопке старта — общее время выбранных тем.</p>
    </div>
    <div class="topics-list" role="group" aria-label="Темы для проверки">${topics.map((topic,i)=>{const count=topicCount(topic.id),seconds=topicDurationSeconds(topic.id);return `<button class="topic-card${topicSelection.has(topic.id)?' is-selected':''}" type="button" role="switch" aria-checked="${topicSelection.has(topic.id)}" data-topic="${topic.id}" style="--card-order:${i}"><span class="topic-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="#e5e8ee" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${topicPaths[topic.icon]||topicPaths.layers}</svg></span><span class="topic-copy"><span class="topic-name">${topic.label}</span><span class="topic-description">${topic.description}</span></span><span class="topic-right"><span class="topic-toggle" aria-hidden="true"><span></span></span><span class="topic-duration">${count} ${questionWord(count)} · ${durationLabel(seconds)}</span></span></button>`}).join('')}<div class="topics-empty" role="status" hidden><svg viewBox="0 0 120 86" aria-hidden="true"><g fill="none" stroke="#bdc9d5" stroke-width="1.5"><rect x="13" y="20" width="54" height="40" rx="6" opacity=".25"/><rect x="21" y="14" width="54" height="40" rx="6" opacity=".45"/><rect x="29" y="8" width="54" height="40" rx="6" opacity=".7"/><circle cx="75" cy="51" r="15"/><path d="m86 62 13 13"/><path d="m70 46 10 10m0-10L70 56" stroke="#ff555b"/></g></svg><p>Для выбранной сложности вопросов нет</p><span>Включи хотя бы один уровень сложности</span></div></div>
    <footer class="topics-footer"><button class="start-check" type="button" disabled>Проверить себя</button><p class="topics-status" role="status" aria-live="polite"></p></footer>
  </div>
</section>`;
function attachHero() {
  cleanupHero();
  app.innerHTML = hero();
  app.querySelector('.hero-theory').addEventListener('click',()=>{history.pushState({view:'theory'},'','#theory');renderTheory()});
  const scene=app.querySelector('.hero'), slider=app.querySelector('.skill-slider'), track=app.querySelector('.slider-track'), thumb=app.querySelector('.slider-thumb'), layers=[...app.querySelectorAll('.visual-layer')];
  let progress=0,dragging=false,locked=false,pointerOffset=0;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)app.querySelector('.svg-filters').pauseAnimations();
  const distance=Math.min(150,Math.min(innerWidth,innerHeight)*.21);
  const spread={'silk-back':[-.28,-.10,-1],perforated:[.82,-.02,6],red:[.55,.04,4],letter:[-.62,.03,-5],relief:[-.12,-.22,2],'silk-front':[.18,.18,-2]};
  function paint(value){progress=Math.max(0,Math.min(1,value));slider.style.setProperty('--thumb-x',`${progress*Math.max(0,track.clientWidth-thumb.offsetWidth)}px`);slider.style.setProperty('--label-opacity',String(Math.max(0,1-progress*2.15)));slider.setAttribute('aria-valuenow',String(Math.round(progress*100)));slider.setAttribute('aria-valuetext',progress?`${Math.round(progress*100)} процентов`:'Перетащи ручку вправо, чтобы проверить свои навыки');for(const layer of layers){const [x,y,r]=spread[layer.dataset.layer];layer.style.setProperty('--push-x',`${x*distance*progress}px`);layer.style.setProperty('--push-y',`${y*distance*progress}px`);layer.style.setProperty('--push-r',`${r*progress}deg`);layer.style.setProperty('--push-scale',String(1+progress*.035))}}
  function complete(){if(locked)return;locked=true;dragging=false;slider.classList.remove('is-dragging');slider.setAttribute('aria-disabled','true');slider.tabIndex=-1;paint(1);scene.classList.add('is-completing');document.body.classList.add('is-transitioning');window.setTimeout(()=>{history.pushState({view:'topics'},'','#topics');renderTopics();document.body.classList.remove('is-transitioning')},matchMedia('(prefers-reduced-motion: reduce)').matches?250:650)}
  function start(e){if(locked)return;e.preventDefault();dragging=true;const knob=thumb.getBoundingClientRect();pointerOffset=e.target.closest('.slider-thumb')?e.clientX-(knob.left+knob.width/2):0;slider.classList.add('is-dragging');slider.setPointerCapture(e.pointerId);move(e)}
  function move(e){if(!dragging||locked)return;const rect=track.getBoundingClientRect(),max=rect.width-thumb.offsetWidth;paint(max>0?(e.clientX-pointerOffset-rect.left-thumb.offsetWidth/2)/max:0)}
  function release(e){if(!dragging)return;dragging=false;slider.classList.remove('is-dragging');if(slider.hasPointerCapture(e.pointerId))slider.releasePointerCapture(e.pointerId);if(progress>=.9)complete();else paint(0)}
  function cancel(e){if(!dragging)return;dragging=false;slider.classList.remove('is-dragging');if(slider.hasPointerCapture(e.pointerId))slider.releasePointerCapture(e.pointerId);paint(0)}
  function keydown(e){if(locked)return;let next=progress;if(e.key==='ArrowRight'||e.key==='ArrowUp')next=Math.min(1,progress+.05);else if(e.key==='ArrowLeft'||e.key==='ArrowDown')next=Math.max(0,progress-.05);else if(e.key==='PageUp')next=Math.min(1,progress+.2);else if(e.key==='PageDown')next=Math.max(0,progress-.2);else if(e.key==='Home')next=0;else if(e.key==='End'||e.key==='Enter'||e.key===' '){e.preventDefault();complete();return}else return;e.preventDefault();paint(next);if(progress>=.9)complete()}
  const resize=()=>paint(progress);slider.addEventListener('pointerdown',start);slider.addEventListener('pointermove',move);slider.addEventListener('pointerup',release);slider.addEventListener('pointercancel',cancel);slider.addEventListener('lostpointercapture',cancel);slider.addEventListener('keydown',keydown);window.addEventListener('resize',resize,{passive:true});
  cleanupHero=()=>{slider.removeEventListener('pointerdown',start);slider.removeEventListener('pointermove',move);slider.removeEventListener('pointerup',release);slider.removeEventListener('pointercancel',cancel);slider.removeEventListener('lostpointercapture',cancel);slider.removeEventListener('keydown',keydown);window.removeEventListener('resize',resize);cleanupHero=()=>{}};paint(0);
}

function openHome(){history.pushState({view:'hero'},'','#');attachHero();window.scrollTo(0,0)}
function openTopics(){history.pushState({view:'topics'},'','#topics');renderTopics()}
function renderTheory(){
  cleanupHero();
  app.innerHTML=`<section class="pilot theory-access" aria-labelledby="theory-title"><div class="pilot-content"><header class="pilot-nav"><button class="pilot-back" type="button">← На главную</button><span>Теория</span></header><h1 id="theory-title">Основы композиции</h1><div class="pilot-theory"></div><section class="pilot-expert"><h2>Экспертный разбор учебного слайда</h2><p class="theory-source">${task.sourceNote}</p><p>${task.expertReview.intro}</p><ul>${task.expertReview.items.map(item=>`<li>${item}</li>`).join('')}</ul><p>${task.expertReview.end}</p><h3>Исходный пример</h3><img class="pilot-image theory-full-image" src="${task.image}" alt="${task.alt}"><h3>Другой вариант оформления</h3><p>Это другой подход, а не точная переработка исходного слайда. Стрелка +24% показывает изменение за 2024 год относительно 2023-го.</p><img class="pilot-image theory-full-image" src="./assets/composition-result.webp" alt="Вариант оформления учебного слайда с диаграммой и ключевыми показателями"></section></div></section>`;
  const root=app.querySelector('.theory-access .pilot-theory');
  for(const [name,description,argument,image] of theory[task.theoryId]){
    const example=theoryExamples[image],article=document.createElement('article'),heading=document.createElement('h2'),copy=document.createElement('p'),pair=document.createElement('div');
    heading.textContent=name;copy.textContent=description;pair.className='theory-pair';
    example.variants.forEach(([label,explanation],i)=>{const figure=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption'),why=document.createElement('p');img.src=`./assets/theory/${image}-${i?'b':'a'}.svg?v=19`;img.alt=`${name}: ${label}`;caption.textContent=label;why.textContent=explanation;figure.append(img,caption,why);pair.append(figure)});
    const quote=document.createElement('p');quote.textContent=`Пример аргумента: «${argument}»`;article.append(heading,copy,pair,quote);root.append(article);
  }
  app.querySelector('.pilot-back').addEventListener('click',openHome);window.scrollTo(0,0);
}
function renderTopics(){
  cleanupHero();app.innerHTML=topicScreen();const screen=app.querySelector('.topics-screen');
  screen.querySelector('.home-button').addEventListener('click',openHome);
  const cards=[...screen.querySelectorAll('.topic-card')],filterButton=screen.querySelector('.filter-button'),menu=screen.querySelector('.filter-menu'),bulk=screen.querySelector('.select-visible'),summary=screen.querySelector('.filter-summary'),empty=screen.querySelector('.topics-empty'),cta=screen.querySelector('.start-check');let limit=null;
  function filteredTopics(){return topics.filter(t=>topicCount(t.id)>0&&(limit===null||topicDurationSeconds(t.id)<=limit*60))}
  function update(){
    const visible=filteredTopics(),visibleIds=new Set(visible.map(t=>t.id));
    cards.forEach(card=>{const id=card.dataset.topic,active=topicSelection.has(id),available=visibleIds.has(id),count=topicCount(id),seconds=topicDurationSeconds(id);card.hidden=!available;card.disabled=!available;card.classList.toggle('is-selected',active);card.setAttribute('aria-checked',String(active));card.querySelector('.topic-duration').textContent=`${count} ${questionWord(count)} · ${durationLabel(seconds)}`});
    const all=visible.length>0&&visible.every(t=>topicSelection.has(t.id));bulk.disabled=!visible.length;bulk.setAttribute('aria-pressed',String(all));bulk.querySelector('.select-label').textContent=all?'Снять выбор с видимых':'Выбрать все видимые';
    const hidden=[...topicSelection].filter(id=>!visibleIds.has(id)).length;summary.hidden=!hidden;summary.textContent=hidden?`Выбрано тем: ${topicSelection.size}. Скрыто фильтром: ${hidden}. Выбор сохранится.`:'';
    empty.hidden=visible.length>0;empty.querySelector('p').textContent=selectedDifficulties.size===0?'Выключены все уровни сложности':limit!==null?'Нет тем, которые укладываются в выбранное время':'Нет вопросов по выбранным настройкам';empty.querySelector('span').textContent=selectedDifficulties.size===0?'Включи хотя бы один уровень сложности':limit!==null?'Снизь сложность, увеличь лимит или сними фильтр времени':'Сбрось фильтры и попробуй снова';const selected=topics.filter(t=>topicSelection.has(t.id)),count=selected.reduce((sum,t)=>sum+topicCount(t.id),0),seconds=selected.reduce((sum,t)=>sum+topicDurationSeconds(t.id),0);cta.disabled=count===0;cta.textContent=count?`Начать проверку · ${count} ${questionWord(count)} · ≈ ${Math.ceil(seconds/60)} мин.`:'Проверить себя';
    filterButton.querySelector('span').textContent=limit===null?'На одну тему: без ограничений':`На одну тему: до ${limit} мин.`;menu.querySelectorAll('[data-limit]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.limit?Number(b.dataset.limit)===limit:limit===null)));
  }
  function closeMenu(restore=false){menu.hidden=true;filterButton.setAttribute('aria-expanded','false');if(restore)filterButton.focus()}
  filterButton.addEventListener('click',()=>{menu.hidden=!menu.hidden;filterButton.setAttribute('aria-expanded',String(!menu.hidden))});
  menu.addEventListener('click',e=>{const choice=e.target.closest('[data-limit]');if(choice){limit=choice.dataset.limit?Number(choice.dataset.limit):null;update();closeMenu(true);return}if(e.target.closest('.filter-reset')){limit=null;selectedDifficulties.clear();['basic','medium','advanced'].forEach(x=>selectedDifficulties.add(x));topicSelection.clear();screen.querySelectorAll('[data-difficulty]').forEach(b=>b.setAttribute('aria-pressed','true'));update();closeMenu(true)}});
  screen.addEventListener('click',e=>{if(!e.target.closest('.filter-wrap'))closeMenu()});screen.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();closeMenu(true)}});
  screen.querySelectorAll('[data-difficulty]').forEach(button=>button.addEventListener('click',()=>{const level=button.dataset.difficulty;selectedDifficulties.has(level)?selectedDifficulties.delete(level):selectedDifficulties.add(level);button.setAttribute('aria-pressed',String(selectedDifficulties.has(level)));update()}));
  bulk.addEventListener('click',()=>{const visible=filteredTopics(),all=visible.length&&visible.every(t=>topicSelection.has(t.id));visible.forEach(t=>all?topicSelection.delete(t.id):topicSelection.add(t.id));update()});
  cards.forEach(card=>card.addEventListener('click',()=>{const id=card.dataset.topic;topicSelection.has(id)?topicSelection.delete(id):topicSelection.add(id);update()}));
  cta.addEventListener('click',()=>{if(cta.disabled)return;const ids=topics.filter(t=>topicSelection.has(t.id)).map(t=>t.id);activeQuiz={topicIds:ids,levels:[...selectedDifficulties],questions:ids.flatMap(id=>questions.filter(q=>q.topicId===id&&selectedDifficulties.has(q.difficulty))),index:0,answers:[],locked:false};history.pushState({view:'quiz'},'','#quiz');renderQuiz()});update();window.scrollTo(0,0);
}
function renderQuiz(){
  cleanupHero();if(!activeQuiz){history.replaceState({view:'topics'},'','#topics');renderTopics();return}const state=activeQuiz,q=state.questions[state.index],topic=topics.find(t=>t.id===q.topicId),num=String(state.index+1).padStart(2,'0'),total=String(state.questions.length).padStart(2,'0');
  app.innerHTML=`<section class="pilot quiz" aria-labelledby="quiz-title"><div class="pilot-content"><header class="pilot-nav quiz-header"><button class="pilot-back" type="button">← К темам</button><span>${topic.label}</span></header><div class="quiz-progress" aria-label="Вопрос ${state.index+1} из ${state.questions.length}"><span>${num}</span><span aria-hidden="true">/</span><span>${total}</span></div><div class="quiz-scene" id="question-image">${sceneSvg(q)}</div><button type="button" class="scene-zoom" aria-controls="question-image" aria-pressed="false">Увеличить рисунок</button><p class="quiz-level">${({basic:'Базовый уровень',medium:'Средний уровень',advanced:'Продвинутый уровень'})[q.difficulty]}</p><h1 id="quiz-title" class="quiz-prompt">${q.prompt}</h1><fieldset class="quiz-options"><legend>Выбери один ответ</legend>${q.options.map((option,i)=>`<button type="button" class="answer-option" data-answer="${i}" data-answer-id="${option.id}" aria-pressed="false"><span class="answer-letter">${String.fromCharCode(65+i)}</span><span>${option.text}</span></button>`).join('')}</fieldset><p class="quiz-status" role="status" aria-live="polite"></p><div class="quiz-explanation" hidden><h2></h2><p></p></div><button class="quiz-action" type="button" disabled>Ответить</button></div></section>`;
  const zoom = app.querySelector('.scene-zoom');
  const picture = app.querySelector('#question-image');
  zoom.addEventListener('click', () => {
    const enlarged = picture.classList.toggle('is-enlarged');
    zoom.setAttribute('aria-pressed', String(enlarged));
    zoom.textContent = enlarged ? 'Уменьшить рисунок' : 'Увеличить рисунок';
    if (enlarged) {
      picture.tabIndex = 0;
      picture.focus({preventScroll:true});
    } else {
      picture.removeAttribute('tabindex');
      picture.scrollLeft = 0;
    }
  });
  let choice=-1;const action=app.querySelector('.quiz-action'),status=app.querySelector('.quiz-status'),options=[...app.querySelectorAll('.answer-option')];options.forEach(option=>option.addEventListener('click',()=>{if(state.locked)return;choice=Number(option.dataset.answer);options.forEach(x=>{x.classList.toggle('is-selected',x===option);x.setAttribute('aria-pressed',String(x===option))});action.disabled=false;status.textContent='Ответ выбран. Нажми «Ответить», чтобы проверить.'}));
  action.addEventListener('click',()=>{if(!state.locked){if(choice<0)return;state.locked=true;const correct=options[choice].dataset.answerId===q.correctOptionId;state.answers.push({questionId:q.id,topicId:q.topicId,correct});options.forEach((option,i)=>{option.disabled=true;if(option.dataset.answerId===q.correctOptionId){option.classList.add('is-correct');option.querySelector('.answer-letter').textContent='✓ Правильно'}else if(i===choice&&!correct){option.classList.add('is-wrong');option.querySelector('.answer-letter').textContent='× Твой ответ'}});const box=app.querySelector('.quiz-explanation');box.hidden=false;box.querySelector('h2').textContent=correct?'Верно':'Правильный ответ отмечен';box.querySelector('p').textContent=q.explanation;status.textContent=correct?'Ответ верный.':'Ответ неверный.';action.textContent=state.index===state.questions.length-1?'Завершить проверку':'Следующий вопрос';action.disabled=false;box.scrollIntoView({block:'nearest',behavior:'smooth'});return}if(state.index<state.questions.length-1){state.index++;state.locked=false;renderQuiz();window.scrollTo(0,0)}else showResults()});
  app.querySelector('.pilot-back').addEventListener('click',()=>{if(window.confirm('Завершить проверку и вернуться к выбору тем? Текущий результат не сохранится.')){activeQuiz=null;openTopics()}});window.scrollTo(0,0);
}
function showResults(){
  const state=activeQuiz,correct=state.answers.filter(a=>a.correct).length,dialog=document.createElement('dialog');dialog.className='completion-dialog';dialog.setAttribute('aria-labelledby','completion-title');const breakdown=state.topicIds.length>1?`<div class="completion-breakdown">${state.topicIds.map(id=>{const topic=topics.find(t=>t.id===id),answers=state.answers.filter(a=>a.topicId===id),right=answers.filter(a=>a.correct).length;return `<p><span>${topic.label}</span><strong>${right} из ${answers.length}</strong></p>`}).join('')}</div>`:'';dialog.innerHTML=`<div class="completion-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></div><h2 id="completion-title">Проверка завершена</h2><p class="completion-count"><strong>${correct} из ${state.questions.length}</strong><span>правильных ответов</span></p>${breakdown}<button class="completion-return" type="button" data-retry>Пройти ещё раз</button><button class="completion-return completion-secondary" type="button" data-return>Вернуться к темам</button>`;document.body.append(dialog);dialog.showModal();dialog.addEventListener('close',()=>dialog.remove());dialog.querySelector('[data-return]').addEventListener('click',()=>{dialog.close();activeQuiz=null;openTopics()});dialog.querySelector('[data-retry]').addEventListener('click',()=>{dialog.close();activeQuiz={...state,index:0,answers:[],locked:false,questions:[...state.questions]};renderQuiz()});
}
window.addEventListener('popstate', () => {
  if (activeQuiz && location.hash !== '#quiz') {
    if (!window.confirm('Завершить проверку и вернуться? Текущий результат не сохранится.')) {
      // The current DOM still holds the selection, feedback and next-question button.
      history.pushState({view:'quiz'}, '', '#quiz');
      return;
    }
    document.querySelector('.completion-dialog')?.close();
    activeQuiz = null;
  }
  if (location.hash === '#quiz') {
    if (activeQuiz) return;
    history.replaceState({view:'topics'}, '', '#topics');
    renderTopics();
  } else if (location.hash === '#topics') renderTopics();
  else if (location.hash === '#theory') renderTheory();
  else attachHero();
});
if(location.hash==='#topics')renderTopics();else if(location.hash==='#theory')renderTheory();else if(location.hash==='#quiz'){history.replaceState({view:'hero'},'','#');attachHero()}else attachHero();
