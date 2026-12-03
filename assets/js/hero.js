/* Paper header: video carousel. The active slide plays once and hands over to the next one
   (the title slide plays twice); neighbours peek in at the sides. Arrows, dots, swipe and the
   keyboard move it by hand. With reduced motion the slides hold their posters. */
(function () {
  "use strict";
  const stage = document.getElementById("stage");
  if (!stage) return;
  const slides = Array.prototype.slice.call(stage.querySelectorAll(".slide"));
  const dots = Array.prototype.slice.call(document.querySelectorAll(".stage-dots button"));
  const n = slides.length;
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const SIDE = Number(stage.dataset.sideScale) || 0.93; // scale of the neighbouring slides
  const rate = slides[0].querySelector("video").defaultPlaybackRate;
  const HOLD = 6500 / rate; // used when a video cannot play
  const TITLE_HOLD = 10000 / rate; // the title slide stays about two clip lengths
  let active = 0, timer = null, visible = true, onScreen = true;

  const gap = () => parseFloat(getComputedStyle(stage).getPropertyValue("--gap")) || 20;
  const videoOf = (i) => slides[i].querySelector("video");
  const load = (i) => {
    const v = videoOf(i);
    if (!v.getAttribute("src")) { v.src = v.dataset.slideSrc; v.preload = "auto"; v.load(); }
    return v;
  };

  function layout(animate) {
    const w = slides[0].offsetWidth;
    // Side slides sit one gap away from the active slide's edge, measured after scaling.
    const off = (w * (1 + SIDE)) / 2 + gap();
    slides.forEach((s, i) => {
      let k = (((i - active) % n) + n) % n;
      if (k > n / 2) k -= n;
      const prev = s.dataset.k === undefined ? k : +s.dataset.k;
      s.style.transition = !animate || Math.abs(k - prev) > 1 ? "none" : "";
      s.style.transform = "translateX(calc(-50% + " + k * off + "px)) scale(" + (k === 0 ? 1 : SIDE) + ")";
      s.style.opacity = Math.abs(k) > 1 ? "0" : "1";
      s.style.zIndex = k === 0 ? "2" : "1";
      s.classList.toggle("is-active", k === 0);
      s.classList.toggle("is-side", Math.abs(k) === 1);
      // Hide only the off-screen video from assistive technology, so the title in slide 1 stays readable.
      videoOf(i).setAttribute("aria-hidden", k === 0 ? "false" : "true");
      s.dataset.k = String(k);
    });
    dots.forEach((d, i) => d.setAttribute("aria-selected", i === active ? "true" : "false"));
  }

  function play() {
    clearTimeout(timer);
    slides.forEach((s, i) => {
      const v = videoOf(i);
      if (i !== active && !v.paused) v.pause();
      if (i !== active && v.getAttribute("src")) { try { v.currentTime = 0; } catch (e) { /* not seekable yet */ } }
    });
    if (!visible) return;
    if (reduced) { load(active); return; } // posters only; arrows and dots still switch slides
    const v = load(active);
    v.loop = active === 0;
    if (active === 0) timer = setTimeout(() => go(1), TITLE_HOLD);
    const p = v.play();
    if (p && p.catch) p.catch(() => { clearTimeout(timer); timer = setTimeout(() => go(active + 1), HOLD); });
    load((active + 1) % n); // warm up the next slide
  }

  function go(i) {
    active = ((i % n) + n) % n;
    layout(true);
    play();
  }

  // A mouse drag ends with a click on the slide under the pointer; it must not undo the swipe.
  let swiped = false;
  slides.forEach((s, i) => {
    videoOf(i).addEventListener("ended", () => { if (i === active && !reduced) go(active + 1); });
    s.addEventListener("click", () => {
      if (swiped) { swiped = false; return; }
      if (i !== active) go(i);
    });
  });
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  document.querySelectorAll(".stage-btn").forEach((b) => b.addEventListener("click", () => go(active + +b.dataset.dir)));

  stage.tabIndex = 0;
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
  });

  // Swipe (touch) and drag (mouse)
  let x0 = null, y0 = null;
  stage.addEventListener("pointerdown", (e) => { x0 = e.clientX; y0 = e.clientY; swiped = false; });
  stage.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      setTimeout(() => { swiped = false; }, 400);
      go(active + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => { x0 = null; });

  // Play only while the header is on screen and the tab is visible.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((es) => {
      es.forEach((e) => {
        onScreen = e.isIntersecting;
        visible = onScreen && !document.hidden;
        if (visible) play(); else { clearTimeout(timer); const v = videoOf(active); if (!v.paused) v.pause(); }
      });
    }, { threshold: 0.2 }).observe(stage);
  }
  document.addEventListener("visibilitychange", () => {
    visible = onScreen && !document.hidden;
    if (visible) play(); else { clearTimeout(timer); videoOf(active).pause(); }
  });

  window.addEventListener("resize", () => layout(false));
  layout(false);
  play();
})();
