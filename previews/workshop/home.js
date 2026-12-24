// Behaviour of the Workshop cards tried inside the home page copies.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rail = document.querySelector('.wk .rail');
if (rail) {
  const [back, forward] = document.querySelectorAll('.wk .controls button');
  const move = way => rail.scrollBy({ left: way * (rail.children[1].offsetLeft - rail.children[0].offsetLeft), behavior: calm ? 'auto' : 'smooth' });
  const limits = () => {
    back.disabled = rail.scrollLeft < 4;
    forward.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
  };
  back.onclick = () => move(-1);
  forward.onclick = () => move(1);
  rail.addEventListener('scroll', limits, { passive: true });
  addEventListener('resize', limits);
  limits();
}
const buttons = [...document.querySelectorAll('.wk .list h3 button')];
buttons.forEach(button => {
  button.onclick = () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    buttons.forEach(b => b.setAttribute('aria-expanded', b === button && !open));
  };
});
