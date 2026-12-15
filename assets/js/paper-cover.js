// The outgoing wordmark stays in a viewport layer while the cover changes height.
const pageRoot = document.documentElement;
const cover = document.querySelector('.paper-cover');
const coverLogo = cover.querySelector('.cover-logo');
const paperLogo = document.querySelector('.paper-wordmark');

// Consume the initiating gesture, including a trackpad's momentum tail.
function holdTitleLanding(duration) {
  const lock = new AbortController();
  const events = {signal: lock.signal, passive:false};
  let timer;
  const earliestRelease = performance.now() + duration;
  function extend(delay = 0) {
    clearTimeout(timer);
    timer = setTimeout(release, Math.max(delay, earliestRelease - performance.now()));
  }
  function release() {
    pageRoot.classList.remove('landing-locked');
    lock.abort();
  }
  function absorb(event) {
    if (event.ctrlKey || event.metaKey) return;
    if (event.cancelable) event.preventDefault();
    extend(220);
  }
  pageRoot.classList.add('landing-locked');
  window.scrollTo({top:0,behavior:'instant'});
  window.addEventListener('wheel', absorb, events);
  window.addEventListener('touchmove', absorb, events);
  window.addEventListener('keydown', event => {
    if (['ArrowDown','PageDown','ArrowUp','PageUp',' '].includes(event.key)) absorb(event);
  }, events);
  extend();
}

const enter = cover.querySelector('.cover-enter');
function turnCover(forward) {
  const origin = coverLogo.getBoundingClientRect();
  const paperStart = paperLogo.getBoundingClientRect();
  const skipFlight = matchMedia('(prefers-reduced-motion: reduce)').matches || (forward && origin.bottom <= 0);
  holdTitleLanding(skipFlight ? 240 : 1230);
  pageRoot.classList.toggle('paper-open', forward);
  enter.setAttribute('href', forward ? '#top' : '#paper');
  enter.setAttribute('aria-label', forward ? 'Return to cover' : 'View paper and authors');
  if (skipFlight) return;

  // Account for the white margins in the supplied second-page artwork.
  const width = origin.width / 0.92;
  const height = origin.height / 0.89;
  const x = origin.left - width * 0.04;
  const y = origin.top - height * 0.05;
  const layer = document.createElement('div');
  layer.className = 'wordmark-flight';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.width = width + 'px';
  layer.style.height = height + 'px';
  const arrival = paperLogo.cloneNode();
  arrival.className = 'arrival-logo';
  arrival.alt = '';
  // Remove only the white backing while the colored wordmark crosses the cover.
  layer.innerHTML = '<svg width="0" height="0" style="position:absolute"><filter id="wordmark-key" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -4 0 0 1 3"/><feComposite in2="SourceGraphic" operator="in"/></filter></svg>';
  arrival.style.filter = 'url(#wordmark-key)' + (pageRoot.dataset.theme === 'dark' ? ' brightness(0) invert(1)' : '');
  const placeholder = document.createElement('span');
  placeholder.style.cssText = 'display:block;width:' + origin.width + 'px;height:' + origin.height + 'px';
  coverLogo.replaceWith(placeholder);
  layer.append(coverLogo, arrival);
  document.body.append(layer);
  pageRoot.classList.add('title-travelling');

  const start = performance.now();
  const dip = Math.min(84, innerHeight * 0.10);
  const ease = t => t * t * (3 - 2 * t);
  function frame(now) {
    const elapsed = Math.min(1, Math.max(0, (now - start) / 1100));
    const t = forward ? elapsed : 1 - elapsed;
    const progress = ease(Math.max(0, (t - 0.24) / 0.76));
    const target = forward ? paperLogo.getBoundingClientRect() : paperStart;
    const down = dip * ease(Math.min(t / 0.32, 1)) * (1 - progress);
    const left = x + (target.left - x) * progress;
    const top = y + down + (target.top - y) * progress;
    const scaleX = 1 + (target.width / width - 1) * progress;
    const scaleY = 1 + (target.height / height - 1) * progress;
    layer.style.transform = 'translate(' + left + 'px,' + top + 'px) scale(' + scaleX + ',' + scaleY + ')';
    const color = ease(Math.min(1, Math.max(0, (t - 0.30) / 0.38)));
    coverLogo.style.opacity = 1 - color;
    arrival.style.opacity = color;
    if (elapsed < 1) { requestAnimationFrame(frame); return; }
    placeholder.replaceWith(coverLogo);
    coverLogo.style.removeProperty('opacity');
    pageRoot.classList.remove('title-travelling');
    layer.remove();
  }
  frame(start);
}

function navigate(event, forward) {
  if (pageRoot.classList.contains('landing-locked') ||
      pageRoot.classList.contains('paper-open') === forward) return;
  if (forward ? cover.getBoundingClientRect().bottom <= 0 : window.scrollY > 1) return;
  if (event.cancelable) event.preventDefault();
  turnCover(forward);
}

// A wheel burst that started in the article is ordinary scrolling through its last delta.
let lastWheel = -Infinity;
let beganAtTop = false;
window.addEventListener('wheel', event => {
  if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
  const now = performance.now();
  if (now - lastWheel > 180) beganAtTop = window.scrollY <= 1;
  lastWheel = now;
  if (event.deltaY > 0 || beganAtTop) navigate(event, event.deltaY > 0);
}, {passive:false});

let touchStart = null;
window.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 && window.scrollY <= 1 ? event.touches[0] : null;
}, {passive:true});
window.addEventListener('touchmove', event => {
  if (!touchStart || event.touches.length !== 1) return;
  const dy = touchStart.clientY - event.touches[0].clientY;
  const dx = touchStart.clientX - event.touches[0].clientX;
  if (Math.abs(dy) > 24 && Math.abs(dy) > Math.abs(dx)) {
    touchStart = null;
    navigate(event, dy > 0);
  }
}, {passive:false});
window.addEventListener('keydown', event => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey ||
      event.target.closest('input,textarea,select,button,[contenteditable="true"]')) return;
  if (['PageUp','ArrowUp'].includes(event.key) || (event.key === ' ' && event.shiftKey)) navigate(event,false);
  else if (['PageDown','ArrowDown',' '].includes(event.key)) navigate(event,true);
});
enter.addEventListener('click', event => navigate(event, !pageRoot.classList.contains('paper-open')));
