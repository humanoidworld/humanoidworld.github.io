const engineMap = document.querySelector('.engine-map');
if (engineMap) {
  const tracer = engineMap.querySelector('.route-tracer');
  const note = engineMap.querySelector('.route-note');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const routes = {
    repair: [['plan', 'verify'], ['fail', 'repair'], ['retry', 'verify']],
    collect: [['plan', 'verify'], ['pass', 'collect']]
  };
  const evidence = engineMap.querySelector('.stage-evidence');
  const frames = {
    plan: ['route_map', 'Task route', 'Carry the bottle from the bathroom to the dining table.'],
    verify: ['02_reach_bottle', 'Reach for the bottle', 'Example stage to check in the simulator.'],
    repair: ['02_reach_bottle', 'Stage under review', 'Illustrative retry: refine the reach and check it again.'],
    pass: ['05_cross_room', 'Carry the bottle', 'The demonstration continues across the room.'],
    collect: ['07_release', 'Release at the table', 'Final stage of the example demonstration.']
  };
  function showEvidence(key) {
    const [file, title, caption] = frames[key];
    const image = evidence.querySelector('img');
    image.src = 'assets/figs/engine/' + file + '.webp';
    image.alt = title + ' — simulated cross-room bottle task';
    evidence.querySelector('strong').textContent = title;
    evidence.querySelector('figcaption span').textContent = caption;
  }
  let frame;
  function trace(outcome, animate) {
    cancelAnimationFrame(frame);
    engineMap.dataset.outcome = outcome;
    for (const button of engineMap.querySelectorAll('[data-route]')) {
      button.setAttribute('aria-pressed', String(button.dataset.route === outcome));
    }
    engineMap.querySelectorAll('.visited,.current').forEach(el => el.classList.remove('visited','current'));
    tracer.setAttribute('visibility','hidden');
    const node = key => engineMap.querySelector('[data-node="' + key + '"]');
    const edge = key => engineMap.querySelector('[data-edge="' + key + '"]');
    const steps = routes[outcome];
    note.textContent = outcome === 'repair' ? 'Failed → repair the stage → verify again.' : 'Verified → collect randomized parallel rollouts.';
    node('plan').classList.add('visited');
    showEvidence('plan');
    if (!animate || reducedMotion.matches) {
      for (const [line, destination] of steps) {
        edge(line).classList.add('visited');
        node(destination).classList.add('visited');
      }
      node(steps[steps.length - 1][1]).classList.add('current');
      if (animate) showEvidence(outcome === 'repair' ? 'repair' : 'collect');
      return;
    }
    function run(index) {
      const [line, destination] = steps[index];
      const path = edge(line);
      if (line === 'pass') showEvidence('pass');
      const duration = (line === 'retry' ? 1450 : 850) / Number(document.documentElement.dataset.playbackRate || 1);
      const start = performance.now();
      const length = path.getTotalLength();
      path.classList.add('visited');
      function tick(time) {
        const fraction = Math.min(1, (time - start) / duration);
        const point = path.getPointAtLength(length * fraction);
        tracer.setAttribute('cx',point.x);
        tracer.setAttribute('cy',point.y);
        tracer.setAttribute('visibility','visible');
        if (fraction < 1) { frame = requestAnimationFrame(tick); return; }
        engineMap.querySelector('.current')?.classList.remove('current');
        node(destination).classList.add('visited','current');
        showEvidence(destination);
        if (index + 1 < steps.length) run(index + 1);
        else tracer.setAttribute('visibility','hidden');
      }
      frame = requestAnimationFrame(tick);
    }
    run(0);
  }
  for (const button of engineMap.querySelectorAll('[data-route]')) {
    button.addEventListener('click', () => trace(button.dataset.route, true));
  }
  trace('repair', false);
}
