/* Shared page behaviour (index.html and leaderboard.html): theme toggle, navigation (frosted bar,
   reading progress, current section, phone menu), lazy videos and posters, reveal on scroll,
   number count-up, and the right-edge fade on leaderboard tables that scroll sideways. */
(function () {
  "use strict";
  const root = document.documentElement;
  const hasIO = "IntersectionObserver" in window;
  const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));

  if (root.dataset.playbackRate) {
    const rate = Number(root.dataset.playbackRate);
    for (const video of document.querySelectorAll('video')) {
      video.defaultPlaybackRate = rate;
      video.playbackRate = rate;
    }
  }

  /* Theme: light by default, saved per viewer. The head script applies it before first paint. */
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  $$(".theme-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      if (themeMeta) themeMeta.content = next === "dark" ? "#0C1318" : "#FFFFFF";
      try { localStorage.setItem("hw-theme-v2", next); } catch (e) { /* storage blocked */ }
    });
  });

  /* Navigation */
  const nav = document.getElementById("nav");
  if (nav) {
    const bar = nav.querySelector(".progress span");
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY || 0;
      nav.classList.toggle("scrolled", y > 8);
      const h = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, Math.max(0, y / h)) : 0) + ")";
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    // Current section: only for in-page links; Overview counts as part of Video in the menu.
    const links = $$(".nav-links a[href^='#']", nav);
    if (hasIO && links.length) {
      const byId = {};
      links.forEach((a) => (byId[a.getAttribute("href").slice(1)] = a));
      const alias = { overview: "video" };
      const watched = Object.keys(byId).concat(Object.keys(alias)).map((id) => document.getElementById(id)).filter(Boolean);
      const spy = new IntersectionObserver((es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = alias[e.target.id] || e.target.id;
          links.forEach((a) => a.classList.toggle("is-active", a === byId[id]));
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      watched.forEach((s) => spy.observe(s));
      const top = document.getElementById("top");
      if (top) {
        new IntersectionObserver((es) => {
          es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.remove("is-active")); });
        }, { rootMargin: "-45% 0px -50% 0px" }).observe(top);
      }
    }

    const menuBtn = nav.querySelector(".menu-btn");
    if (menuBtn) {
      const setMenu = (open) => {
        nav.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.setAttribute("aria-label", open ? "Close the menu" : "Open the menu");
      };
      menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
      $$(".nav-links a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
      document.addEventListener("click", (e) => { if (nav.classList.contains("open") && !nav.contains(e.target)) setMenu(false); });
    }
  }

  /* "Top" and skip links scroll without touching the URL hash (the leaderboard keeps its state there). */
  $$(".to-top, .skip").forEach((a) => a.addEventListener("click", (e) => {
    const id = (a.getAttribute("href") || "").slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (a.classList.contains("to-top")) window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }));

  /* Videos: `data-src` and `data-poster` load near the viewport; loops play only while on screen. */
  const vids = $$("video[data-src], video[data-poster], video.loop, video[autoplay]");
  const playSafe = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  const wake = (v) => {
    if (v.dataset.poster && !v.getAttribute("poster")) v.setAttribute("poster", v.dataset.poster);
    if (v.dataset.src && !v.getAttribute("src")) { v.src = v.dataset.src; v.load(); }
  };
  if (!hasIO) {
    vids.forEach((v) => { wake(v); if (v.classList.contains("loop")) { v.autoplay = true; playSafe(v); } });
  } else {
    const vo = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) wake(e.target); });
    }, { rootMargin: "320px 0px", threshold: 0.01 });
    const po = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) {
          wake(v);
          if ((v.classList.contains("loop") && !reduced) || v.autoplay) playSafe(v);
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.15 });
    vids.forEach((v) => { vo.observe(v); po.observe(v); });
  }

  /* Reveal once on entering the viewport. */
  const reveals = $$(".reveal");
  if (!hasIO || reduced) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const ro = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        ro.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    reveals.forEach((el) => ro.observe(el));
  }

  /* Count-up for numbers marked with data-count (the markup already holds the final value). */
  function countUp(el) {
    const to = parseFloat(el.dataset.count);
    if (reduced || !(to > 2)) return;
    const dur = 1100;
    let t0 = null;
    const step = (t) => {
      if (t0 === null) t0 = t;
      const p = Math.min(Math.max((t - t0) / dur, 0), 1);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = "0";
    requestAnimationFrame(step);
  }
  if (hasIO) {
    const co = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((el) => co.observe(el));
  }

  /* Leaderboard tables: fade the right edge while more columns sit off-screen.
     Tables are re-rendered on every sort or filter, so the state is read from whatever exists. */
  const edge = (sc) => {
    if (!sc || !sc.classList || !sc.classList.contains("table-scroll")) return;
    sc.classList.toggle("has-more", sc.scrollWidth - sc.clientWidth - sc.scrollLeft > 4);
  };
  const edgeAll = () => $$(".table-scroll").forEach(edge);
  document.addEventListener("scroll", (e) => edge(e.target), true);
  window.addEventListener("resize", edgeAll);
  if ("MutationObserver" in window) {
    $$("#board").forEach((host) => new MutationObserver(edgeAll).observe(host, { childList: true, subtree: true }));
  }
})();
