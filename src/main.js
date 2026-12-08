const app = document.querySelector('#app');
const answerKey = 'visual-hierarchy-pilot-answer';
const topicSelection = new Set();
let cleanupHero = () => {};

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
  <h1 id="hero-title" class="hero-title"><span class="title-line"><span>Можешь<span class="hero-title-mobile-break"></span> объяснить</span></span><span class="title-line"><span>своё <span class="title-accent">решение?</span></span></span></h1>
  <div class="skill-slider" role="slider" tabindex="0" aria-label="Проверь свои навыки" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="Перетащи ручку вправо, чтобы проверить свои навыки"><div class="slider-track"><span class="slider-label" aria-hidden="true">Проверь свои навыки</span><span class="slider-thumb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15M12 5l7 7-7 7"/></svg></span></div></div>
</section>`;

const icons = {
  composition: '<svg viewBox="0 0 48 48"><path d="m24 5 19 10-19 10L5 15 24 5Z"/><path d="m5 23 19 10 19-10M5 31l19 10 19-10"/></svg>',
  typography: '<svg viewBox="0 0 48 48"><path d="M8 12h32M24 12v28M15 40h18M8 40h9M31 40h9"/><path d="m24 12-11 28m11-28 11 28"/></svg>',
  color: '<svg viewBox="0 0 48 48"><circle cx="19" cy="19" r="10"/><circle cx="29" cy="19" r="10"/><circle cx="24" cy="29" r="10"/></svg>',
  perception: '<svg viewBox="0 0 48 48"><path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24Z"/><circle cx="24" cy="24" r="7"/></svg>',
  infographic: '<svg viewBox="0 0 48 48"><path d="M8 39V27h8v12H8Zm12 0V17h8v22h-8Zm12 0V8h8v31h-8Z"/></svg>',
  industrial: '<svg viewBox="0 0 48 48"><path d="m24 5 18 10v19L24 44 6 34V15L24 5Z"/><path d="M6 15l18 10 18-10M24 25v19"/></svg>',
  limitations: '<svg viewBox="0 0 48 48"><path d="m24 5 18 10v19L24 44 6 34V15L24 5Z"/><path d="M6 15l18 10 18-10M24 25v19"/></svg>',
  hierarchy: '<svg viewBox="0 0 48 48"><circle cx="24" cy="13" r="6"/><circle cx="12" cy="35" r="5"/><circle cx="36" cy="35" r="5"/><path d="M24 19v7m0 0H12v4m12-4h12v4"/></svg>',
  thinking: '<svg viewBox="0 0 48 48"><path d="M10 9h28v22H23l-9 8v-8h-4V9Z"/><path d="M17 17h14M17 23h10"/></svg>',
  information: '<svg viewBox="0 0 48 48"><rect x="7" y="7" width="14" height="14" rx="2"/><rect x="27" y="7" width="14" height="8" rx="2"/><rect x="27" y="21" width="14" height="20" rx="2"/><rect x="7" y="27" width="14" height="14" rx="2"/></svg>',
  research: '<svg viewBox="0 0 48 48"><circle cx="21" cy="20" r="12"/><path d="m30 29 11 11M15 20h12m-6-6v12"/></svg>',
  argument: '<svg viewBox="0 0 48 48"><path d="M7 10h34v23H23l-9 8v-8H7V10Z"/><path d="M14 18h20m-20 7h14"/></svg>',
  diagrams: '<svg viewBox="0 0 48 48"><circle cx="24" cy="9" r="5"/><circle cx="10" cy="38" r="5"/><circle cx="24" cy="38" r="5"/><circle cx="38" cy="38" r="5"/><path d="M24 14v9M10 23h28m-28 0v10m14-10v10m14-10v10"/></svg>',
  tables: '<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="32" rx="2"/><path d="M6 18h36M6 29h36M18 18v22m12-22v22"/></svg>',
  explain: '<svg viewBox="0 0 48 48"><path d="M11 5h19l8 8v30H11V5Z"/><path d="M29 5v9h9M17 22h15M17 28h15M17 34h10"/></svg>'
};
const topics = [
  ['thinking','Дизайнерское мышление','Дизайн','Проблема и решение'],
  ['composition','Композиция','Дизайн','Баланс и структура'],
  ['hierarchy','Визуальная иерархия и якоря','Дизайн','Порядок внимания'],
  ['typography','Типографика','Дизайн','Читаемость и акценты'],
  ['color','Цвет','Дизайн','Контраст и смысл'],
  ['perception','Психология восприятия','Дизайн','Как мы воспринимаем'],
  ['information','Информационный дизайн','Дизайн','Ясность и структура'],
  ['infographic','Инфографика','Аналитика','Визуализация данных'],
  ['diagrams','Диаграммы и схемы','Аналитика','Связи и логика'],
  ['tables','Таблицы и данные','Аналитика','Сравнение и данные'],
  ['research','Дизайн-исследования','Методология','Методы и выводы'],
  ['industrial','Промышленный дизайн','Дизайн','Форма и функция'],
  ['limitations','Функции и ограничения продукта','Продукт','Требования и выбор'],
  ['argument','Аргументация решений','Коммуникация','Обоснование выбора'],
  ['explain','Объяснение сложного','Коммуникация','Понятно о сложном']
];

const topicScreen = () => `<section class="topics-screen" aria-labelledby="topics-title">
  <svg class="svg-filters" aria-hidden="true" focusable="false"><filter id="topicSilkWarp"><feTurbulence type="fractalNoise" baseFrequency=".008 .022" numOctaves="2" seed="8" result="grain"><animate attributeName="baseFrequency" values=".008 .022;.009 .025;.008 .022" dur="8s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="grain" scale="11" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
  <div class="topics-backdrop" aria-hidden="true"><img class="topics-ribbon topics-ribbon-back" src="./assets/hero-scene/silk-back.webp" alt=""><img class="topics-ribbon topics-ribbon-front" src="./assets/hero-scene/silk-front.webp" alt=""></div>
  <div class="topics-layout">
    <header class="topics-header"><button class="home-button" type="button" aria-label="На главную"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg></button><h1 id="topics-title">Выбери темы<br><span>для проверки</span></h1><p>Отметь направления, в которых хочешь проверить знания и умение аргументировать решения.</p></header>
    <div class="topics-list" role="group" aria-label="Темы для проверки">${topics.map(([id,label,category,description],i)=>`<button class="topic-card${topicSelection.has(id)?' is-selected':''}" type="button" role="switch" aria-checked="${topicSelection.has(id)}" data-topic="${id}" style="--card-order:${i}"><span class="topic-icon" aria-hidden="true">${icons[id]}</span><span class="topic-copy"><span class="topic-category" data-category="${category}">${category}</span><span class="topic-name">${label}</span><span class="topic-description">${description}</span></span><span class="topic-toggle" aria-hidden="true"><span></span></span></button>`).join('')}</div>
    <footer class="topics-footer"><button class="start-check" type="button"${topicSelection.size?'':' disabled'}>Проверить себя</button><p class="topics-status" role="status" aria-live="polite"></p></footer>
  </div>
</section>`;

const slide = `<div class="slide" role="img" aria-label="Учебный слайд: время ожидания транспорта сократилось на 24 процента; показан трамвай, заголовок и пояснение"><div class="slide-meta">Городской транспорт · учебный пример</div><div class="slide-inner"><div class="slide-copy"><div class="slide-big">−24<span>%</span></div><h3>Меньше времени<br>на остановке</h3><p>Среднее ожидание после обновления расписания</p></div><div class="slide-illustration" aria-hidden="true"><img src="./assets/tram.webp" alt="" width="2200" height="900"></div></div><div class="slide-source">Условные данные для упражнения · сравнение с прошлым периодом</div></div>`;
const lesson = () => `<section class="lesson" aria-labelledby="lesson-title"><header class="lesson-header"><button class="back" type="button">← На главный экран</button><span>Практика восприятия</span></header><div class="lesson-intro"><span class="section-label">Первое упражнение</span><h2 id="lesson-title">Визуальная<br><em>иерархия</em></h2><p>Зритель не читает слайд целиком за один взгляд. Сначала он замечает самый сильный элемент, затем ищет объяснение и только после — детали.</p></div><div class="mentor-row" data-state="explaining"><div class="mentor-figure">${mentor}</div><div class="speech" role="status">Привет! Посмотри на слайд ниже. Не читай его по порядку — заметь, куда взгляд попал первым.</div></div><div class="exercise"><div class="exercise-head"><span class="section-label">Посмотри на пример</span><p>Цель слайда — быстро показать результат изменения расписания.</p></div>${slide}<form class="answer-form"><label for="answer">Что ты заметил первым? Почему именно это и помогает ли оно передать главную мысль?</label><textarea id="answer" name="answer" rows="5" minlength="10" required placeholder="Например: сначала я заметил…"></textarea><div class="form-actions"><button class="primary" type="submit">Сохранить ответ <span aria-hidden="true">↗</span></button><span class="save-message" role="status"></span></div></form><section class="analysis" hidden><span class="section-label">Пример разбора</span><h3>Взгляд цепляется за «−24%»</h3><p>Число крупнее остальных элементов, стоит в начале композиции и резко отличается по цвету от фона. Это соответствует цели: зритель сразу видит результат. Заголовок объясняет, что именно стало меньше, а пояснение уточняет контекст. Иллюстрация трамвая поддерживает тему, не перетягивая внимание с результата.</p><p class="analysis-note">Это пример анализа композиции, а не оценка твоего ответа. Сравни ход рассуждений со своим.</p></section></div></section>`;

function attachHero() {
  cleanupHero();
  app.innerHTML = hero();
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

function handleFutureTest(selectedTopicIds) {
  const status=app.querySelector('.topics-status');
  status.textContent=`Тест по выбранным темам пока готовится. Выбрано тем: ${selectedTopicIds.length}.`;
}
function renderTopics() {
  cleanupHero();
  app.innerHTML=topicScreen();
  const screen=app.querySelector('.topics-screen');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)app.querySelector('.svg-filters').pauseAnimations();
  app.querySelector('.home-button').addEventListener('click',()=>{
    screen.classList.add('is-leaving');document.body.classList.add('is-transitioning');
    window.setTimeout(()=>{history.pushState({view:'hero'},'','#');attachHero();window.scrollTo(0,0);document.body.classList.remove('is-transitioning')},matchMedia('(prefers-reduced-motion: reduce)').matches?0:500);
  });
  app.querySelectorAll('.topic-card').forEach(card=>card.addEventListener('click',()=>{
    const id=card.dataset.topic,selected=topicSelection.has(id);
    if(selected)topicSelection.delete(id);else topicSelection.add(id);
    card.classList.toggle('is-selected',!selected);card.setAttribute('aria-checked',String(!selected));
    app.querySelector('.start-check').disabled=topicSelection.size===0;
    app.querySelector('.topics-status').textContent=topicSelection.size?`Выбрано тем: ${topicSelection.size}.`:'';
  }));
  app.querySelector('.start-check').addEventListener('click',()=>{if(topicSelection.size)handleFutureTest([...topicSelection])});
}

function renderLesson(){cleanupHero();app.innerHTML=lesson();const form=app.querySelector('form'),area=form.answer,analysis=app.querySelector('.analysis'),speech=app.querySelector('.speech'),row=app.querySelector('.mentor-row');const saved=localStorage.getItem(answerKey);if(saved){area.value=saved;showAnalysis(false)}function showAnalysis(scroll){analysis.hidden=false;row.dataset.state='complete';speech.textContent='Ответ сохранён. Теперь сравни свою мысль с примером разбора — совпадать слово в слово не нужно.';app.querySelector('.save-message').textContent='Ответ сохранён на этом устройстве.';if(scroll)analysis.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;try{localStorage.setItem(answerKey,area.value.trim())}catch{app.querySelector('.save-message').textContent='Не удалось сохранить ответ на устройстве.';return}showAnalysis(true)});app.querySelector('.back').addEventListener('click',()=>{history.pushState({view:'hero'},'','#');attachHero();window.scrollTo(0,0)})}
window.addEventListener('popstate',()=>{location.hash==='#lesson'?renderLesson():location.hash==='#topics'?renderTopics():attachHero()});
location.hash==='#lesson'?renderLesson():location.hash==='#topics'?renderTopics():attachHero();
