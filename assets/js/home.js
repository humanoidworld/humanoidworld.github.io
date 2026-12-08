/* index.html only: real/sim slider, film player, Figure 1 lightbox. */
(function () {
  "use strict";
  const hasIO = "IntersectionObserver" in window;
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const playSafe = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };

  /* ---------- Real robot and its simulated counterpart: drag the divider ---------- */
  const cmp = $("#cmp");
  if (cmp) {
    const real = $(".cmp-real", cmp), sim = $(".cmp-sim", cmp), range = $(".cmp-range", cmp);
    const tabs = $$("#r2s .seg button");
    // Each room opens with the divider running through the robot (data-pos on its tab).
    const startOf = (btn) => parseFloat(btn && btn.dataset.pos) || 50;
    let base = startOf(tabs[0]);
    let pos = base, anim = null, touched = false, dragging = false, armed = false, sx = 0, sy = 0;
    const setPos = (p) => {
      pos = Math.min(100, Math.max(0, p));
      cmp.style.setProperty("--pos", pos + "%");
      range.value = String(pos);
      cmp.classList.toggle("edge-l", pos < 14);
      cmp.classList.toggle("edge-r", pos > 86);
    };
    const split = () => cmp.classList.contains("is-split");
    const stopAnim = () => { if (anim) { cancelAnimationFrame(anim); anim = null; } };
    const fromEvent = (e) => { const r = cmp.getBoundingClientRect(); return ((e.clientX - r.left) / r.width) * 100; };
    const startDrag = (e) => {
      touched = true; stopAnim(); dragging = true;
      cmp.classList.add("dragging");
      try { cmp.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      setPos(fromEvent(e));
    };
    cmp.addEventListener("pointerdown", (e) => {
      if (split() || e.target.closest("button") || e.button !== 0) return;
      sx = e.clientX; sy = e.clientY; touched = true; stopAnim();
      const bounds = cmp.getBoundingClientRect();
      if (Math.abs(sx - bounds.left - bounds.width * pos / 100) < 32) startDrag(e);
      else { armed = true; cmp.setPointerCapture(e.pointerId); }
    });
    cmp.addEventListener("pointermove", (e) => {
      if (dragging) setPos(fromEvent(e));
    });
    cmp.addEventListener("pointerup", (e) => {
      if (armed) {
        const dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) advance(dx < 0 ? 1 : -1);
        else if (Math.abs(dx) < 8 && Math.abs(dy) < 8) setPos(fromEvent(e));
      }
      armed = dragging = false; cmp.classList.remove("dragging");
    });
    cmp.addEventListener("pointercancel", () => { armed = false; dragging = false; cmp.classList.remove("dragging"); });
    // Keyboard and assistive technology use the native range input layered on top.
    range.addEventListener("input", () => { touched = true; stopAnim(); setPos(parseFloat(range.value)); });

    // One gentle sweep the first time the slider comes into view, so the divider reads as draggable.
    const sweep = () => {
      if (reduced || touched || split()) return;
      const keys = [[0, base], [900, base - 26], [2100, base + 26], [3100, base]];
      const ease = (x) => 0.5 - Math.cos(Math.PI * x) / 2;
      let t0 = null;
      const step = (t) => {
        if (touched) return;
        if (t0 === null) t0 = t;
        const dt = t - t0;
        let i = 0;
        while (i < keys.length - 1 && dt > keys[i + 1][0]) i++;
        if (i >= keys.length - 1) { setPos(base); anim = null; return; }
        const [ta, pa] = keys[i], [tb, pb] = keys[i + 1];
        setPos(pa + (pb - pa) * ease((dt - ta) / (tb - ta)));
        anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };

    const srcOf = (btn, side) => btn.dataset[side];
    function show(btn) {
      tabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      const isSplit = btn.hasAttribute("data-split");
      const srcs = [srcOf(btn, "real"), srcOf(btn, "sim")];
      touched = true;
      stopAnim();
      real.src = srcs[0]; sim.src = srcs[1];
      real.alt = "Real — " + btn.textContent; sim.alt = "Simulation — " + btn.textContent;
      cmp.classList.toggle("is-split", isSplit); range.disabled = isSplit;
      base = startOf(btn); setPos(base);
    }
    function advance(step) {
      const current = tabs.findIndex(btn => btn.getAttribute("aria-selected") === "true");
      show(tabs[(current + step + tabs.length) % tabs.length]);
    }
    $(".room-arrow.prev", cmp)?.addEventListener("click", () => advance(-1));
    $(".room-arrow.next", cmp)?.addEventListener("click", () => advance(1));
    tabs.forEach((b) => b.addEventListener("click", () => show(b)));
    tabs.forEach((b, i) => b.addEventListener("keydown", (e) => {
      const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      const nb = tabs[(i + k + tabs.length) % tabs.length];
      nb.focus(); show(nb);
    }));

    if (hasIO) {
      // Warm the cache for the other rooms only once the slider is close.
      const po = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        tabs.slice(1).forEach((b) => ["real", "sim"].forEach((s) => { const im = new Image(); im.src = srcOf(b, s); }));
        po.disconnect();
      }), { rootMargin: "500px 0px" });
      po.observe(cmp);
      const so = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { setTimeout(sweep, 350); so.disconnect(); }
      }), { threshold: 0.55 });
      so.observe(cmp);
    }
    setPos(base);
  }

  /* ---------- Film: loads on first play, pauses when scrolled away ---------- */
  const frame = $("#film");
  if (frame) {
    const v = $("video", frame);
    const btn = $(".film-play", frame);
    const ensure = () => {
      if (!v.getAttribute("src")) { v.src = v.dataset.film; v.load(); }
      v.controls = true;
      frame.classList.add("playing");
    };
    btn.addEventListener("click", () => { ensure(); playSafe(v); });
    if (hasIO) {
      new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting && !v.paused) v.pause(); }), { threshold: 0.15 }).observe(frame);
    }
  }

  /* ---------- Lightbox for Figure 1 (on portrait phones the figure opens wide and scrolls) ---------- */
  const zoom = $("#zoom");
  if (zoom) {
    const zimg = document.createElement("img");
    zimg.alt = "Figure 1, enlarged";
    let opener = null;
    const close = () => { zoom.hidden = true; document.body.style.overflow = ""; if (opener) opener.focus(); };
    $$("[data-zoom]").forEach((b) => b.addEventListener("click", () => {
      opener = b;
      zimg.src = b.dataset.zoom;
      if (!zimg.parentNode) zoom.appendChild(zimg);
      zoom.hidden = false;
      document.body.style.overflow = "hidden";
      const centre = () => { zoom.scrollLeft = (zoom.scrollWidth - zoom.clientWidth) / 2; };
      centre();
      if (!zimg.complete) zimg.addEventListener("load", centre, { once: true });
      $(".zoom-close", zoom).focus();
    }));
    zoom.addEventListener("click", (e) => {
      // On a phone the enlarged figure pans; a tap on it should not close the view.
      if (e.target === zimg && zoom.scrollWidth > zoom.clientWidth) return;
      close();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !zoom.hidden) close(); });
  }

  /* Copy the BibTeX entry; without clipboard access, select it so the viewer can copy by hand. */
  const copyBtn = $(".bib-copy");
  const bib = document.getElementById("bibtex");
  if (copyBtn && bib) {
    let back = 0;
    copyBtn.addEventListener("click", () => {
      const show = (text, ok) => {
        copyBtn.textContent = text;
        copyBtn.classList.toggle("done", ok);
        clearTimeout(back);
        back = setTimeout(() => { copyBtn.textContent = "Copy"; copyBtn.classList.remove("done"); }, 1800);
      };
      const select = () => { window.getSelection().selectAllChildren(bib); show("Selected", false); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(bib.textContent.trim()).then(() => show("Copied", true), select);
      } else select();
    });
  }
})();
