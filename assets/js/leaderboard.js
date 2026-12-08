/* Humanoid World leaderboard: data model, ranking, and rendering.
 * All numbers come from data/leaderboard.json. Means are unweighted means of the shown cells.
 */
(function () {
  "use strict";
  const HW = (window.HW = window.HW || {});

  HW.load = async function (url) {
    const res = await fetch(url || "data/leaderboard.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  };

  /* ---------- helpers ---------- */

  const isNum = (v) => typeof v === "number" && isFinite(v);
  const mean = (xs) => (xs.length && xs.every(isNum) ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  // Paper style: whole numbers as is, otherwise one decimal (18.3, 26.7).
  const fmtCell = (v) => (!isNum(v) ? "—" : Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1));
  const nTasks = (n) => n + (n === 1 ? " task" : " tasks");
  const fmtMean = (v) => (!isNum(v) ? "—" : v.toFixed(1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  HW.fmtCell = fmtCell;
  HW.fmtMean = fmtMean;

  function index(d) {
    const pol = {}, task = {}, group = {};
    d.policies.forEach((p) => (pol[p.id] = p));
    d.tasks.forEach((t) => (task[t.id] = t));
    d.groups.forEach((g) => (group[g.id] = g));
    return { pol, task, group };
  }

  // Standard competition ranking on one column, higher is better; missing values rank last.
  function ranks(rows, key) {
    const vals = rows.map((r) => r.values[key]).filter(isNum).sort((a, b) => b - a);
    const out = {};
    rows.forEach((r) => {
      const v = r.values[key];
      out[r.pid] = isNum(v) ? vals.indexOf(v) + 1 : null;
    });
    return out;
  }

  /* ---------- boards ---------- */

  function simulationBoard(d, filter) {
    const ix = index(d);
    const R = d.simulation.results;
    const N = d.simulation.trials;
    const pols = d.policies.filter((p) => R[p.id]);
    const tasksOf = (gid) => d.tasks.filter((t) => t.group === gid);
    let columns, filterLabel;

    if (filter === "all") {
      columns = [{ key: "mean", label: "Mean", sub: d.tasks.length + " tasks", fmt: "mean" }].concat(
        d.groups.map((g) => ({ key: g.id, label: g.short, sub: nTasks(tasksOf(g.id).length) + " · " + g.robot, fmt: "mean" }))
      );
      filterLabel = "all tasks";
    } else {
      const g = ix.group[filter];
      columns = [{ key: "mean", label: "Mean", sub: nTasks(tasksOf(g.id).length), fmt: "mean" }].concat(
        tasksOf(g.id).map((t) => ({ key: t.id, label: t.name, sub: t.robot, fmt: "cell", wrap: true, trials: N }))
      );
      filterLabel = g.name.toLowerCase() + " tasks";
    }

    const rows = pols.map((p) => {
      const r = R[p.id];
      const values = {};
      if (filter === "all") {
        values.mean = mean(d.tasks.map((t) => r[t.id]));
        d.groups.forEach((g) => (values[g.id] = mean(tasksOf(g.id).map((t) => r[t.id]))));
      } else {
        const ts = tasksOf(filter);
        values.mean = mean(ts.map((t) => r[t.id]));
        ts.forEach((t) => (values[t.id] = isNum(r[t.id]) ? r[t.id] : null));
      }
      return { pid: p.id, values, sims: {} };
    });

    const groups = d.groups.map((g) => ({ id: g.id, label: g.short }));
    const robotsShown = filter === "all" ? d.groups.map((g) => g.robot) : [ix.group[filter].robot];
    const robots = [...new Set(robotsShown)].map((k) => k + " is " + d.robots[k]);

    return {
      id: "simulation",
      title: "Simulation",
      meta: pols.length + " policies · " + nTasks(filter === "all" ? d.tasks.length : tasksOf(filter).length) + " · " + N + " trials per policy–task pair · success rate (%)",
      identity: ["rank", "policy", "family"],
      filter: { label: "Task group", value: filter, options: [{ id: "all", label: "All" }].concat(groups) },
      columns,
      rows,
      defaultSort: "mean",
      barsTitle: (c) => (c.key === "mean" ? "Mean success, " + filterLabel : c.label + (c.fmt === "mean" ? " mean" : "") + " success"),
      notes: [
        "<b>Mean</b>: unweighted over tasks. " + robots.join(", ") + ".",
        "100 simulated demonstrations per task.",
      ],
    };
  }

  function generalizationBoard(d, filter) {
    const ix = index(d);
    const G = d.generalization;
    const vars = G.variations;
    const W = vars.reduce((a, v) => a + v.trials, 0);
    const pols = d.policies.filter((p) => G.results[p.id]);
    const pooled = (cell) => (cell && vars.every((v) => isNum(cell[v.id])) ? vars.reduce((a, v) => a + cell[v.id] * v.trials, 0) / W : null);
    const succ = (cell) => (cell ? vars.reduce((a, v) => a + Math.round((cell[v.id] * v.trials) / 100), 0) : null);
    let columns, rows, defaultSort, filterLabel;

    if (filter === "all") {
      columns = [{ key: "mean", label: "Mean", sub: G.tasks.length + " tasks", fmt: "mean" }]
        .concat(vars.map((v, i) => ({ key: "v_" + v.id, label: v.id, tip: v.name, fmt: "mean", group: "Variation · mean over " + G.tasks.length + " tasks", sep: i === 0 })))
        .concat(G.tasks.map((tid, i) => ({ key: tid, label: ix.task[tid].short, sub: ix.task[tid].robot, fmt: "cell", group: "Task · all " + W + " rollouts", sep: i === 0, pooled: true })));
      rows = pols.map((p) => {
        const r = G.results[p.id];
        const values = {};
        values.mean = mean(G.tasks.map((tid) => pooled(r[tid])));
        vars.forEach((v) => (values["v_" + v.id] = mean(G.tasks.map((tid) => (r[tid] ? r[tid][v.id] : null)))));
        const counts = {};
        G.tasks.forEach((tid) => {
          values[tid] = pooled(r[tid]);
          counts[tid] = succ(r[tid]) + " / " + W + " rollouts";
        });
        return { pid: p.id, values, sims: {}, counts };
      });
      defaultSort = "mean";
      filterLabel = "all " + G.tasks.length + " tasks";
    } else {
      const t = ix.task[filter];
      columns = vars
        .map((v) => ({ key: v.id, label: v.id, sub: v.name, fmt: "cell", trials: v.trials }))
        .concat([{ key: "all", label: "All", sub: W + " rollouts", fmt: "cell", sep: true }]);
      rows = pols.map((p) => {
        const cell = G.results[p.id][filter];
        const values = {};
        vars.forEach((v) => (values[v.id] = cell && isNum(cell[v.id]) ? cell[v.id] : null));
        values.all = pooled(cell);
        return { pid: p.id, values, sims: {}, counts: { all: succ(cell) + " / " + W + " rollouts" } };
      });
      defaultSort = "all";
      filterLabel = t.name + " (" + t.robot + ")";
    }

    return {
      id: "generalization",
      title: "Generalization",
      meta: pols.length + " policies · " + (filter === "all" ? G.tasks.length + " tasks" : ix.task[filter].name) + " · " + W + " rollouts per policy–task pair · success rate (%)",
      identity: ["rank", "policy", "family"],
      filter: {
        label: "Task",
        value: filter,
        options: [{ id: "all", label: "All" }].concat(G.tasks.map((tid) => ({ id: tid, label: ix.task[tid].name }))),
      },
      columns,
      rows,
      defaultSort,
      barsTitle: (c) =>
        c.key === "mean" ? "Mean success over " + filterLabel
        : c.key === "all" ? "Success over all " + W + " rollouts, " + filterLabel
        : c.key.startsWith("v_") ? c.tip + " (" + c.label + ") success, mean over " + G.tasks.length + " tasks"
        : c.pooled ? ix.task[c.key].name + ", all " + W + " rollouts"
        : c.sub + " (" + c.label + ") success, " + filterLabel,
      notes: [
        vars.map((v) => "<b>" + v.id + "</b> " + v.name.toLowerCase() + " (" + v.trials + " trials)").join(", ") +
          ". C is an unseen scene; checkpoints stay frozen.",
        "<b>All</b>: " + W + " pooled rollouts. <b>Mean</b>: unweighted over tasks.",
      ],
    };
  }

  function sim2realBoard(d, filter) {
    const ix = index(d);
    const S = d.sim2real;
    const N = S.trials;
    let columns, rows, defaultSort, pols, legend = null;

    if (filter === "zero_shot") {
      const Z = S.zero_shot;
      pols = d.policies.filter((p) => Z.results[p.id]);
      columns = [{ key: "mean", label: "Mean", sub: Z.tasks.length + " tasks · real", fmt: "mean" }].concat(
        Z.tasks.map((tid) => ({ key: tid, label: ix.task[tid].name, sub: "real", fmt: "cell", wrap: true, trials: N, showSim: true }))
      );
      rows = pols.map((p) => {
        const r = Z.results[p.id];
        const values = { mean: mean(Z.tasks.map((tid) => r[tid] && r[tid].real)) };
        const sims = { mean: mean(Z.tasks.map((tid) => r[tid] && r[tid].sim)) };
        Z.tasks.forEach((tid) => {
          values[tid] = r[tid] ? r[tid].real : null;
          sims[tid] = r[tid] ? r[tid].sim : null;
        });
        return { pid: p.id, values, sims };
      });
      defaultSort = "mean";
      legend = [["fill", "Real"], ["ghost", "Simulation, same checkpoint"]];
    } else {
      const F = S.few_shot;
      pols = d.policies.filter((p) => F.results[p.id]);
      columns = F.settings.map((s, i) => ({
        key: s.id,
        label: s.name,
        sub: s.id === "sim" ? "simulation" : "real",
        tip: s.detail,
        fmt: "cell",
        trials: N,
        group: s.id === "sim" ? "Simulation" : "Real robot",
        sep: i === 1,
      }));
      rows = pols.map((p) => ({ pid: p.id, values: Object.assign({}, F.results[p.id]), sims: {} }));
      defaultSort = "sim_real10";
    }

    const m = S.metrics;
    return {
      id: "sim2real",
      title: "Sim-to-Real",
      meta: pols.length + " policies · " + d.robots[S.robot] + " · " + N + " real trials per policy–task pair · success rate (%)",
      identity: ["rank", "policy", "family"],
      filter: {
        label: "Setting",
        value: filter,
        options: [
          { id: "zero_shot", label: "Zero-shot" },
          { id: "few_shot", label: "Few-shot · " + ix.task[S.few_shot.task].name },
        ],
      },
      metrics:
        filter === "zero_shot"
          ? [
              ["Pearson r", m.pearson.toFixed(3), "sim vs. real, " + m.pairs + " pairs"],
              ["MMRV", m.mmrv.toFixed(3), "mean maximum rank violation"],
              ["Gap", m.gap.toFixed(1), "points lower on the real robot"],
            ]
          : null,
      columns,
      rows,
      defaultSort,
      legend,
      barsTitle: (c) =>
        filter === "zero_shot"
          ? (c.key === "mean" ? "Mean real success, zero-shot" : ix.task[c.key].name + ", real success, zero-shot")
          : ix.task[S.few_shot.task].name + ", " + (c.tip || c.label),
      notes:
        filter === "zero_shot"
          ? [
              "Trained on 100 simulated demonstrations per task, no real data. Small numbers: simulated success, same checkpoint.",
            ]
          : [
              S.few_shot.settings.map((s) => "<b>" + s.name + "</b> " + s.detail.charAt(0).toLowerCase() + s.detail.slice(1)).join(". ") + ".",
            ],
    };
  }

  HW.boards = { simulation: simulationBoard, generalization: generalizationBoard, sim2real: sim2realBoard };
  HW.defaultFilter = { simulation: "all", generalization: "all", sim2real: "zero_shot" };

  /* ---------- rendering ---------- */

  function policyCell(p) {
    return '<td class="left policy stick-2">' + p.html + "</td>";
  }

  // Renders the bar card. Reuses rows keyed by policy so widths animate between states.
  function renderBars(el, board, col, order, ix, reveal) {
    if (!el.dataset.ready) {
      el.innerHTML = '<div class="bars-title"><h3></h3><div class="legend"></div></div><div class="bars"></div>';
      el.dataset.ready = "1";
    }
    el.querySelector("h3").textContent = board.barsTitle(col);
    el.querySelector(".legend").innerHTML = board.legend
      ? board.legend
          .map(([k, label]) =>
            '<span><i style="background:' + (k === "fill" ? "linear-gradient(90deg,var(--blue),var(--teal))" : "var(--bar-ghost)") + '"></i>' + label + "</span>"
          )
          .join("")
      : "";
    const box = el.querySelector(".bars");
    const keep = {};
    box.querySelectorAll(".bar-row").forEach((r) => (keep[r.dataset.pid] = r));
    Object.keys(keep).forEach((pid) => { if (!order.some((r) => r.pid === pid)) keep[pid].remove(); });
    const vals = order.map((r) => r.values[col.key]).filter(isNum);
    const top = vals.length ? Math.max(...vals) : null;
    order.forEach((r) => {
      let row = keep[r.pid];
      const isNew = !row;
      if (!row) {
        row = document.createElement("div");
        row.className = "bar-row";
        row.dataset.pid = r.pid;
        row.innerHTML = '<div class="bar-name">' + ix.pol[r.pid].html + '</div><div class="bar-track"><div class="bar-ghost" style="width:0"></div><div class="bar-fill" style="width:0"></div></div><div class="bar-val"></div>';
      }
      box.appendChild(row);
      const v = r.values[col.key];
      const g = r.sims ? r.sims[col.key] : null;
      row.classList.toggle("top", isNum(v) && top > 0 && v === top);
      row.querySelector(".bar-val").textContent = col.fmt === "mean" ? fmtMean(v) : fmtCell(v);
      const fill = row.querySelector(".bar-fill");
      const ghost = row.querySelector(".bar-ghost");
      const set = () => {
        fill.style.width = (isNum(v) ? Math.max(v, 0) : 0) + "%";
        ghost.style.width = (board.legend && isNum(g) ? g : 0) + "%";
      };
      // New rows start at zero width; wait two frames so the growth is animated.
      const go = isNew ? () => requestAnimationFrame(() => requestAnimationFrame(set)) : set;
      if (reveal) reveal(go);
      else go();
    });
  }

  /**
   * Render a board into `root`.
   * opts: { state: {sortKey, sortDir}, onFilter(id), onSort(key), bars: bool, controls: bool, notes: bool, limit: n, updated: str }
   */
  HW.render = function (root, d, board, opts) {
    const ix = index(d);
    const state = opts.state;
    if (!board.columns.some((c) => c.key === state.sortKey)) state.sortKey = board.defaultSort;
    const col = board.columns.find((c) => c.key === state.sortKey);
    const rk = ranks(board.rows, state.sortKey);
    const order = board.rows.slice().sort((a, b) => {
      const va = a.values[state.sortKey], vb = b.values[state.sortKey];
      if (!isNum(va) && !isNum(vb)) return 0;
      if (!isNum(va)) return 1;
      if (!isNum(vb)) return -1;
      return state.sortDir === "asc" ? va - vb : vb - va;
    });
    const shown = opts.limit ? order.slice(0, opts.limit) : order;

    // Best value per column (ties all marked; nothing marked when every value is 0).
    const best = {};
    board.columns.forEach((c) => {
      const vals = board.rows.map((r) => r.values[c.key]).filter(isNum);
      const mx = vals.length ? Math.max(...vals) : null;
      best[c.key] = mx > 0 ? mx : null;
    });

    if (opts.bars) {
      let bars = root.querySelector(".bars-card");
      if (!bars) {
        bars = document.createElement("div");
        bars.className = "card bars-card";
        root.prepend(bars);
      }
      renderBars(bars, board, col, order, ix, opts.reveal);
    }

    let card = root.querySelector(".lb-card");
    if (!card) {
      card = document.createElement("div");
      card.className = "card lb-card";
      root.appendChild(card);
    }

    let html = "";
    if (opts.controls) {
      html +=
        '<div class="lb-top"><h3>' + board.title + ' leaderboard</h3><span class="hint">Sorted by ' + esc(col.label) +
        (col.sub ? " (" + esc(col.sub) + ")" : "") + " · click a column to sort</span></div>";
      html += '<div class="controls"><div class="ctl"><span class="ctl-label">' + board.filter.label + '</span><div class="seg">';
      board.filter.options.forEach((o) => {
        html += '<button type="button" data-filter="' + o.id + '" aria-pressed="' + (o.id === board.filter.value) + '">' + esc(o.label) + "</button>";
      });
      html += "</div></div>";
      if (opts.updated) html += '<span class="updated">Updated ' + opts.updated + "</span>";
      html += "</div>";
      if (board.metrics) {
        html += '<div class="s2r-metrics">' + board.metrics.map(([k, v, t]) => '<div title="' + esc(k) + '"><b>' + v + "</b>" + esc(k === "Gap" ? t : k + ", " + t) + "</div>").join("") + "</div>";
      }
    }

    const id = board.identity;
    const idHead = {
      rank: '<th class="stick-1">Rank</th>',
      policy: '<th class="left stick-2">Policy</th>',
      family: '<th class="c-fam">Type</th>',
      training: '<th class="left c-train">Training</th>',
    };

    html += '<div class="table-scroll"><table class="lb"><thead>';
    if (board.columns.some((c) => c.group)) {
      // One empty cell per identity column, so columns hidden on phones keep the header aligned.
      const idCls = { rank: "stick-1", policy: "stick-2", family: "c-fam", training: "c-train" };
      html += '<tr class="grp">' + id.map((k) => '<th class="' + idCls[k] + '"></th>').join("");
      let i = 0;
      while (i < board.columns.length) {
        const g = board.columns[i].group || "";
        let span = 1;
        while (i + span < board.columns.length && (board.columns[i + span].group || "") === g) span++;
        html += '<th colspan="' + span + '" class="' + (g ? "span" : "") + (board.columns[i].sep ? " sep-l" : "") + '">' + esc(g) + "</th>";
        i += span;
      }
      html += "</tr>";
    }
    html += "<tr>" + id.map((k) => idHead[k]).join("");
    board.columns.forEach((c) => {
      const active = c.key === state.sortKey;
      const arrow = active ? (state.sortDir === "asc" ? "↑" : "↓") : "";
      const cls = ["sortable", active ? "active" : "", c.sep ? "sep-l" : ""].join(" ");
      const style = c.wrap ? ' style="white-space:normal;min-width:96px;max-width:132px"' : "";
      html +=
        '<th class="' + cls + '" data-sort="' + c.key + '" title="' + esc(c.tip || c.label) + '"' + style + ' aria-sort="' +
        (active ? (state.sortDir === "asc" ? "ascending" : "descending") : "none") + '">' + esc(c.label) +
        '<span class="arrow">' + arrow + "</span>" + (c.sub ? '<span class="sub">' + esc(c.sub) + "</span>" : "") + "</th>";
    });
    html += "</tr></thead><tbody>";

    shown.forEach((r) => {
      const p = ix.pol[r.pid];
      const rank = rk[r.pid];
      html += '<tr data-pid="' + r.pid + '">';
      id.forEach((k) => {
        if (k === "rank") html += '<td class="stick-1"><span class="rank' + (rank && rank <= 3 ? " r" + rank : "") + '">' + (rank || "—") + "</span></td>";
        if (k === "policy") html += policyCell(p);
        if (k === "family") html += '<td class="c-fam"><span class="fam ' + p.family + '" title="' + esc(d.families[p.family] || "") + '">' + p.family + "</span></td>";
        if (k === "training") html += '<td class="left train c-train">' + esc(p.training || "") + "</td>";
      });
      board.columns.forEach((c) => {
        const v = r.values[c.key];
        const isBest = isNum(v) && best[c.key] !== null && v === best[c.key];
        let tip = "";
        if (r.counts && r.counts[c.key]) tip = r.counts[c.key];
        else if (c.trials && isNum(v)) tip = Math.round((v * c.trials) / 100) + " / " + c.trials + " trials";
        const cls = [c.key === state.sortKey ? "active" : "", c.sep ? "sep-l" : "", isNum(v) ? "" : "na"].join(" ");
        html +=
          '<td class="' + cls + '"' + (tip ? ' title="' + tip + '"' : "") + '><span class="val' + (isBest ? " best" : "") + '">' +
          (c.fmt === "mean" ? fmtMean(v) : fmtCell(v)) + "</span>" +
          (c.showSim && r.sims && isNum(r.sims[c.key]) ? '<span class="simv">sim ' + fmtCell(r.sims[c.key]) + "</span>" : "") +
          (c.key === "mean" && r.sims && isNum(r.sims.mean) ? '<span class="simv">sim ' + fmtMean(r.sims.mean) + "</span>" : "") +
          "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    if (opts.notes && board.notes && board.notes.length) {
      html += '<div class="notes">' + board.notes.map((n) => "<p>" + n + "</p>").join("") + "</div>";
    }

    card.innerHTML = html;

    card.querySelectorAll("th.sortable").forEach((th) =>
      th.addEventListener("click", () => {
        const k = th.dataset.sort;
        if (state.sortKey === k) state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
        else { state.sortKey = k; state.sortDir = "desc"; }
        opts.onSort && opts.onSort(k);
      })
    );
    card.querySelectorAll("[data-filter]").forEach((b) =>
      b.addEventListener("click", () => opts.onFilter && opts.onFilter(b.dataset.filter))
    );
  };
})();
