/* Humanoid World leaderboard. Every number comes from data/leaderboard.json, which holds the paper's tables.
 * Each tab shows one or two plain tables. Means are unweighted over tasks.
 */
(function () {
  "use strict";

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const isNum = (v) => typeof v === "number" && isFinite(v);
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const one = (v) => v.toFixed(1);
  // Paper style: whole numbers as they are, otherwise one decimal.
  const num = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1));
  const root = $("#board"), tabs = $$(".lb-tabs button");
  const view = { board: "simulation", task: "all", sort: {} };
  let data = null;

  const taskOf = (id) => data.tasks.find((t) => t.id === id);

  /* A ranking: { id, title, info, control, columns: [{ key, label, sub, total }], rows: [{ p, v, second }], format(key, value) }.
     `second` holds the simulated value behind a real one. */
  function ranking(t) {
    const s = view.sort[t.id] || (view.sort[t.id] = { key: t.sort, dir: -1 });
    if (!t.columns.some((c) => c.key === s.key)) Object.assign(s, { key: t.sort, dir: -1 });
    const rows = t.rows.slice().sort((a, b) => s.dir * (a.v[s.key] - b.v[s.key]));
    const vals = rows.map((r) => r.v[s.key]);
    const best = {};
    t.columns.forEach((c) => (best[c.key] = Math.max(...rows.map((r) => r.v[c.key]))));
    return card(t, '<table class="rank-table"><thead><tr><th scope="col" class="c-rank">Rank</th><th scope="col" class="c-name">Policy</th><th scope="col">Type</th>' +
      t.columns.map((c) => '<th scope="col"' + (c.total ? ' class="total"' : "") + ' aria-sort="' + (c.key === s.key ? (s.dir < 0 ? "descending" : "ascending") : "none") + '"><button type="button" data-table="' + t.id + '" data-sort="' + c.key + '">' + c.label + (c.sub ? "<small>" + c.sub + "</small>" : "") + "</button></th>").join("") +
      "</tr></thead><tbody>" +
      rows.map((r) => {
        const v = r.v[s.key], k = 1 + vals.filter((x) => x > v).length;
        return '<tr><td class="c-rank"><span class="medal' + (k <= 3 && v > 0 ? " m" + k : "") + '">' + k + '</span></td><th scope="row" class="c-name">' + r.p.html + '</th><td><span class="type ' + r.p.family + '" title="' + data.families[r.p.family] + '">' + r.p.family + "</span></td>" +
          t.columns.map((c) => '<td class="' + (c.total ? "total" : "") + (r.v[c.key] > 0 && r.v[c.key] === best[c.key] ? " best" : "") + '">' + (c.mean ? one : num)(r.v[c.key]) + (r.second ? "<i>" + (c.mean ? one : num)(r.second[c.key]) + "</i>" : "") + "</td>").join("") + "</tr>";
      }).join("") + "</tbody></table>");
  }

  /* Tasks in rows, policies in columns. */
  function perTask(t) {
    return card(t, '<table class="task-table"><thead><tr><th scope="col" class="c-name">Task</th><th scope="col">Robot</th>' + t.policies.map((p) => '<th scope="col">' + p.html + "</th>").join("") + "</tr></thead><tbody>" +
      t.rows.map((r) => {
        const vals = t.policies.map((p) => r.v[p.id]), top = Math.max(...vals);
        return '<tr><th scope="row" class="c-name">' + r.name + "</th><td>" + r.robot + "</td>" + vals.map((v) => "<td" + (v === top && v > 0 ? ' class="best"' : "") + ">" + num(v) + "</td>").join("") + "</tr>";
      }).join("") + "</tbody></table>");
  }

  function card(t, table) {
    return '<section class="lb-card"><header><h2>' + t.title + "</h2><p>" + t.info + "</p>" + (t.control || "") + '</header><div class="lb-scroll" tabindex="0" role="region" aria-label="' + t.title.replace(/<[^>]*>/g, "") + '">' + table + "</div></section>";
  }

  const boards = {
    simulation() {
      const R = data.simulation.results, N = data.simulation.trials;
      const rows = data.policies.map((p) => {
        const v = { mean: mean(data.tasks.map((t) => R[p.id][t.id])) };
        data.groups.forEach((g) => (v[g.id] = mean(data.tasks.filter((t) => t.group === g.id).map((t) => R[p.id][t.id]))));
        return { p, v };
      });
      const count = (g) => data.tasks.filter((t) => t.group === g.id).length;
      return ranking({
        id: "sim", title: "Simulation", info: "Success rate (%), " + N + " trials per task", sort: "mean", rows,
        columns: [{ key: "mean", label: "Average", sub: data.tasks.length + " tasks", total: true, mean: true }].concat(
          data.groups.map((g) => ({ key: g.id, label: g.short, sub: count(g) + (count(g) > 1 ? " tasks" : " task"), mean: true }))),
      }) + perTask({
        title: "Per-task results", info: "Success rate (%)", policies: rows.slice().sort((a, b) => b.v.mean - a.v.mean).map((r) => r.p),
        rows: data.tasks.map((t) => ({ name: t.name, robot: t.robot, v: Object.fromEntries(data.policies.map((p) => [p.id, R[p.id][t.id]])) })),
      });
    },

    generalization() {
      const G = data.generalization, vars = G.variations, all = view.task === "all";
      const W = vars.reduce((a, v) => a + v.trials, 0);
      const pooled = (c) => vars.reduce((a, v) => a + c[v.id] * v.trials, 0) / W;
      const short = { G: "Geometry", I: "Initial state" };
      const rows = data.policies.map((p) => {
        const r = G.results[p.id], ids = all ? G.tasks : [view.task];
        const v = { mean: mean(ids.map((id) => pooled(r[id]))) };
        vars.forEach((x) => (v[x.id] = mean(ids.map((id) => r[id][x.id]))));
        return { p, v };
      });
      const options = [["all", "All tasks"]].concat(G.tasks.map((id) => [id, taskOf(id).name]));
      return ranking({
        id: "gen", title: "Generalization", info: "Success rate (%), " + W + " trials per task", sort: "mean", rows,
        control: '<label class="lb-select"><span>Task</span><select>' + options.map(([id, n]) => '<option value="' + id + '"' + (id === view.task ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label>",
        columns: [{ key: "mean", label: "Average", total: true, mean: true }].concat(vars.map((x) => ({ key: x.id, label: short[x.id] || x.name, mean: all }))),
      }) + perTask({
        title: "Per-task results", info: "Success rate (%), all variations", policies: data.policies.slice().sort((a, b) => avg(b) - avg(a)),
        rows: G.tasks.map((id) => ({ name: taskOf(id).name, robot: taskOf(id).robot, v: Object.fromEntries(data.policies.map((p) => [p.id, pooled(G.results[p.id][id])])) })),
      });
      function avg(p) { return mean(G.tasks.map((id) => pooled(G.results[p.id][id]))); }
    },

    sim2real() {
      const S = data.sim2real, Z = S.zero_shot, F = S.few_shot, m = S.metrics;
      const has = (R) => data.policies.filter((p) => R[p.id]);
      const pick = (r, k) => Object.assign({ mean: mean(Z.tasks.map((id) => r[id][k])) }, Object.fromEntries(Z.tasks.map((id) => [id, r[id][k]])));
      return ranking({
        id: "zero", title: "Zero-shot", info: "Success rate (%) on the real G1, simulation in grey", sort: "mean",
        columns: [{ key: "mean", label: "Average", total: true, mean: true }].concat(Z.tasks.map((id) => ({ key: id, label: taskOf(id).name }))),
        rows: has(Z.results).map((p) => ({ p, v: pick(Z.results[p.id], "real"), second: pick(Z.results[p.id], "sim") })),
      }) + '<dl class="lb-facts"><div><dt>Pearson r</dt><dd>' + m.pearson.toFixed(3) + "</dd></div><div><dt>MMRV</dt><dd>" + m.mmrv.toFixed(3) + "</dd></div><div><dt>Sim-to-real gap</dt><dd>" + m.gap.toFixed(1) + "</dd></div></dl>" + ranking({
        id: "few", title: "Few-shot", info: "Success rate (%), " + taskOf(F.task).name, sort: "sim_real10",
        columns: F.settings.map((s) => ({ key: s.id, label: s.name, total: s.id === "sim_real10" })),
        rows: has(F.results).map((p) => ({ p, v: F.results[p.id] })),
      });
    },
  };

  function draw() {
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.board === view.board)));
    root.innerHTML = boards[view.board]() + '<p class="lb-updated">Updated ' + data.updated.replace(/-/g, ".") + "</p>";
  }

  function readHash() {
    const [b, t] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (!boards[b]) return;
    view.board = b;
    view.task = b === "generalization" && data.generalization.tasks.includes(t) ? t : "all";
  }
  function setHash() { history.replaceState(null, "", "#" + view.board + (view.task === "all" ? "" : "/" + view.task)); }

  tabs.forEach((t) => t.addEventListener("click", () => { view.board = t.dataset.board; view.task = "all"; setHash(); draw(); }));
  root.addEventListener("change", (e) => {
    if (!e.target.matches("select")) return;
    view.task = e.target.value; setHash(); draw(); $("select", root).focus({ preventScroll: true });
  });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sort]");
    if (!b) return;
    const s = view.sort[b.dataset.table];
    Object.assign(s, s.key === b.dataset.sort ? { dir: -s.dir } : { key: b.dataset.sort, dir: -1 });
    draw();
    $('[data-table="' + b.dataset.table + '"][data-sort="' + b.dataset.sort + '"]', root).focus({ preventScroll: true });
  });
  window.addEventListener("hashchange", () => { if (data) { readHash(); draw(); } });

  fetch("data/leaderboard.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then((d) => { data = d; readHash(); draw(); })
    .catch(() => { root.innerHTML = '<p class="lb-updated">The leaderboard could not load its data. Open the site through a web server, for example <code>python3 -m http.server</code>.</p>'; });
})();
