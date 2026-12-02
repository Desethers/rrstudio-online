import './category.js';
import './styles/article.css';

// Static HTML is the readable final state. Only visible demonstrations animate.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const language = document.documentElement.lang;
const labels = language === 'en' ? {playing:'Pause',paused:'Resume',ready:'Replay animation'} : {playing:'Mettre en pause',paused:'Reprendre',ready:'Rejouer l’animation'};
const demos = [...document.querySelectorAll('[data-demo]')];
const states = new WeakMap();
function updateButton(demo, mode) {
  const button = demo.querySelector('.ie-demo__toggle');
  button.setAttribute('aria-pressed', String(mode === 'playing'));
  button.innerHTML = `${labels[mode]} <span aria-hidden="true">↗</span>`;
}
function start(demo) {
  const state = states.get(demo);
  if (reducedMotion.matches) return;
  demo.classList.remove('has-motion', 'is-playing', 'is-paused');
  // Restart CSS animations only on explicit replay (or first viewport entry).
  void demo.offsetWidth;
  demo.classList.add('has-motion', 'is-playing');
  state.started = true;
  state.mode = 'playing';
  updateButton(demo, 'playing');
}
const observer = new IntersectionObserver(entries => {
  for (const {target: demo, isIntersecting} of entries) {
    const state = states.get(demo);
    if (isIntersecting && !state.started) start(demo);
    // Finite animations pause off screen to avoid background work.
    if (state.mode === 'playing') demo.classList.toggle('is-paused', !isIntersecting);
  }
}, {threshold: 0.12});
for (const demo of demos) {
  demo.classList.add('is-interactive');
  states.set(demo, {started:false,mode:'ready'});
  demo.querySelector('.ie-demo__toggle').addEventListener('click', () => {
    const state = states.get(demo);
    if (state.mode === 'ready') { start(demo); return; }
    state.mode = state.mode === 'playing' ? 'paused' : 'playing';
    demo.classList.toggle('is-paused', state.mode === 'paused');
    updateButton(demo,state.mode);
  });
  demo.querySelector('.ie-timeline').addEventListener('animationend', () => {
    states.get(demo).mode = 'ready';
    updateButton(demo,'ready');
  });
  observer.observe(demo);
}
reducedMotion.addEventListener('change', () => {
  for (const demo of demos) {
    demo.classList.remove('has-motion', 'is-playing', 'is-paused');
    states.set(demo,{started:false,mode:'ready'});
    updateButton(demo,'ready');
  }
});
