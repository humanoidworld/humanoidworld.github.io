(() => {
const host = document.querySelector('hw-task-gallery');
const root = host.attachShadow({mode:'open'});
root.innerHTML = "<style>:host{display:block}*{box-sizing:border-box}h2{font-size:clamp(15px,1.5vw,21px);letter-spacing:-.025em;margin:14px 0 7px}\nh2 span{color:#30788b;font-variant-numeric:tabular-nums;margin-right:9px}\n.lane{--gap:clamp(7px,1vw,18px);overflow:hidden;mask-image:linear-gradient(to right,transparent,#000 2%,#000 98%,transparent)}\n.track,.sequence{display:flex;width:max-content}.sequence{gap:var(--gap);padding-right:var(--gap)}\n.track{animation:slide var(--duration) linear infinite}.reverse .track{animation-direction:reverse}\n@keyframes slide{to{transform:translateX(-50%)}}\n.lane:hover .track,.lane:focus-within .track{animation-play-state:paused}\n@media(prefers-reduced-motion:reduce){.track{animation:none}.lane{overflow-x:auto}.copy{display:none}}\n\n.card{position:relative;display:block;width:clamp(150px,15vw,235px);aspect-ratio:4/3;overflow:hidden;border:0;border-radius:12px;padding:0;background:#dbe5e7;color:white;cursor:pointer;text-align:left}.card img,.card video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.card span{position:absolute;bottom:0;width:100%;padding:30px 10px 8px;background:linear-gradient(transparent,#081723bf);font:600 13px system-ui}.card:focus-visible{outline:3px solid #348da4;outline-offset:-4px}.lane:focus-within .track{animation-play-state:running}.lane:hover .track,.lane:has(:focus-visible) .track,:host([playing]) .track{animation-play-state:paused}\ndialog{width:min(900px,94vw);border:0;border-radius:16px;padding:16px;background:#15272d;color:white}dialog::backdrop{background:#0b171dd9}dialog header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}dialog video{display:block;width:100%;max-height:76vh}dialog button{background:white;border:0;border-radius:20px;padding:8px 16px;cursor:pointer}\n@media(prefers-reduced-motion:reduce){.extra{display:none}}\n</style><dialog aria-label=\"Task video\"><header><strong></strong><button>Close</button></header><video controls muted playsinline></video></dialog>";
const groups = [
  {
    "name": "Foundational Interaction",
    "tasks": [
      {
        "name": "Ground Object Pickup",
        "src": "assets/task-gallery/01_a1_ground_pickup_ep000000.mp4",
        "poster": "assets/task-gallery/01_foundational_01_a1_ground_pickup_ep000000_primary_poster.jpg"
      },
      {
        "name": "Fridge Opening",
        "src": "assets/task-gallery/03_a3_fridge_open_ep000000.mp4",
        "poster": "assets/task-gallery/01_foundational_03_a3_fridge_open_ep000000_primary_poster.jpg"
      },
      {
        "name": "Cabinet Closing",
        "src": "assets/task-gallery/05_a7_cabinet_close_ep000001.mp4",
        "poster": "assets/task-gallery/01_foundational_05_a7_cabinet_close_ep000001_primary_poster.jpg"
      },
      {
        "name": "Trolley Pushing",
        "src": "assets/task-gallery/07_a10_trolley_push_ep000009.mp4",
        "poster": "assets/task-gallery/01_foundational_07_a10_trolley_push_ep000009_primary_poster.jpg"
      },
      {
        "name": "Basket Transport",
        "src": "assets/task-gallery/09_a20_basket_transfer_ep000000.mp4",
        "poster": "assets/task-gallery/01_foundational_09_a20_basket_transfer_ep000000_primary_poster.jpg"
      }
    ]
  },
  {
    "name": "Long-Horizon Compositional",
    "tasks": [
      {
        "name": "Microwave Loading",
        "src": "assets/task-gallery/01_b1_microwave_ep000000.mp4",
        "poster": "assets/task-gallery/02_long_horizon_01_b1_microwave_ep000000_primary_poster.jpg"
      },
      {
        "name": "Cushion Transfer",
        "src": "assets/task-gallery/03_b4_cushion_bed_to_sofa_ep000000.mp4",
        "poster": "assets/task-gallery/02_long_horizon_03_b4_cushion_bed_to_sofa_ep000000_primary_poster.jpg"
      },
      {
        "name": "Pedal-Bin Disposal",
        "src": "assets/task-gallery/05_b6_pedal_bin_ep000000.mp4",
        "poster": "assets/task-gallery/02_long_horizon_05_b6_pedal_bin_ep000000_primary_poster.jpg"
      },
      {
        "name": "Garment Collection",
        "src": "assets/task-gallery/07_b7_clothes_to_hamper_ep000008.mp4",
        "poster": "assets/task-gallery/02_long_horizon_07_b7_clothes_to_hamper_ep000008_primary_poster.jpg"
      },
      {
        "name": "Cross-Room Bottle Retrieval",
        "src": "assets/task-gallery/09_c6_crossroom_fetch_ep000000.mp4",
        "poster": "assets/task-gallery/02_long_horizon_09_c6_crossroom_fetch_ep000000_primary_poster.jpg"
      }
    ]
  },
  {
    "name": "Dexterous Manipulation",
    "tasks": [
      {
        "name": "Light Bulb Installation",
        "src": "assets/task-gallery/01_a14_screw_bulb_ep000002.mp4",
        "poster": "assets/task-gallery/03_dexterous_01_a14_screw_bulb_ep000002_primary_poster.jpg"
      },
      {
        "name": "Bottle Opening",
        "src": "assets/task-gallery/05_a17_unscrew_bottle_ep000000.mp4",
        "poster": "assets/task-gallery/03_dexterous_05_a17_unscrew_bottle_ep000000_primary_poster.jpg"
      },
      {
        "name": "Water Pouring",
        "src": "assets/task-gallery/08_a18_pour_water_ep000000.mp4",
        "poster": "assets/task-gallery/03_dexterous_08_a18_pour_water_ep000000_primary_poster.jpg"
      }
    ]
  }
];
const dialog = root.querySelector('dialog');
const player = dialog.querySelector('video');
let preview;
function stopPreview() {
  if (!preview) return;
  preview.pause();
  preview.remove();
  preview = null;
}
function showTask(task) {
  stopPreview();
  dialog.querySelector('strong').textContent = task.name;
  player.src = task.src;
  player.poster = task.poster;
  host.setAttribute('playing', '');
  dialog.showModal();
  player.play().catch(() => {});
}
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclose = () => {if (dialog.open) return; host.removeAttribute('playing'); player.pause(); player.removeAttribute('src'); player.load()};
function card(task, extra) {
  const button = document.createElement('button');
  button.className = extra ? 'card extra' : 'card';
  if (extra) button.tabIndex = -1;
  button.innerHTML = '<img alt=""><span></span>';
  button.firstChild.src = task.poster;
  button.lastChild.textContent = task.name;
  button.onpointerenter = e => {
    if (e.pointerType === 'touch' || dialog.open) return;
    stopPreview();
    preview = document.createElement('video');
    preview.src = task.src;
    preview.muted = preview.loop = preview.playsInline = true;
    preview.poster = task.poster;
    button.insertBefore(preview, button.lastChild);
    preview.play().catch(() => {});
  };
  button.onpointerleave = () => {if(button.contains(preview)) stopPreview()};
  button.onclick = () => showTask(task);
  return button;
}
groups.forEach((group,index) => {
  const section = document.createElement('section');
  section.innerHTML = '<h2><span></span></h2><div class="lane"><div class="track"></div></div>';
  const title = section.querySelector('h2');
  title.firstChild.textContent = [40,40,20][index];
  title.append(group.name);
  const track = section.querySelector('.track');
  const rounds = Math.ceil(10 / group.tasks.length);
  track.style.setProperty('--duration', (rounds * group.tasks.length * 6) + 's');
  track.parentNode.classList.toggle('reverse', index === 1);
  for (let half = 0; half < 2; half++) {
    const sequence = document.createElement('div');
    sequence.className = 'sequence' + (half ? ' copy' : '');
    for (let round = 0; round < rounds; round++)
      for (const task of group.tasks) sequence.append(card(task, Boolean(half || round)));
    track.append(sequence);
  }
  root.append(section);
});

})();
