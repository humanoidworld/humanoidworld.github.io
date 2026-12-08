const gallery = document.querySelector('.dojo-gallery');
const taskDialog = document.querySelector('.task-dialog');

gallery.addEventListener('click', event => {
  const tile = event.target.closest('.task-tile');
  if (!tile) return;
  const name = tile.querySelector('span').textContent;
  const image = taskDialog.querySelector('img');
  image.src = tile.querySelector('img').src;
  image.alt = name + ' in simulation';
  taskDialog.querySelector('h3').textContent = name;
  taskDialog.querySelector('p').textContent = tile.dataset.platform + ' · ' + tile.dataset.family;
  taskDialog.showModal();
});
taskDialog.querySelector('.task-close').addEventListener('click', () => taskDialog.close());
taskDialog.addEventListener('click', event => {
  if (event.target !== taskDialog) return;
  const box = taskDialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) taskDialog.close();
});
