(() => {
  const stage = document.querySelector('.asset-stage');
  const cards = [...stage.querySelectorAll('.asset-card')];
  const dots = [...document.querySelectorAll('.asset-dots button')];
  const player = document.createElement('video');
  player.muted = true;
  player.playsInline = true;
  player.preload = 'none';
  const overviewSrc = 'assets/video/clips/asset-overview.mp4';
  let active = 0;
  let visible = false;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function syncPlayback() {
    if (visible && !document.hidden) player.play().catch(() => {});
    else player.pause();
  }
  function show(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      const delta = (i - active + cards.length) % cards.length;
      card.dataset.position = delta === 0 ? 'current' : delta === 1 ? 'next' : delta === cards.length-1 ? 'previous' : 'away';
      dots[i].setAttribute('aria-pressed', String(i === active));
    });
    const frame = cards[active].querySelector('.asset-frame');
    frame.append(player);
    player.poster = frame.querySelector('img').src;
    player.src = cards[active].dataset.src || overviewSrc;
    player.load();
    syncPlayback();
  }
  cards.forEach((card,i) => card.querySelector('button').onclick = () => show(i));
  dots.forEach((dot,i) => dot.onclick = () => show(i));
  stage.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();show(active + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start;
  stage.addEventListener('touchstart', e => {start=e.touches[0];}, {passive:true});
  stage.addEventListener('touchend', e => {
    if (!start) return;
    const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
    if (Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)) show(active + (dx<0?1:-1));
    start=null;
  }, {passive:true});
  player.onended = () => { if (!reduced.matches) show(active+1); };
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;syncPlayback();},{threshold:.25}).observe(stage);
  document.addEventListener('visibilitychange',syncPlayback);
  show(1);
})();
