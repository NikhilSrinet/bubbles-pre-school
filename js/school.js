const controls = document.querySelector('.slides');
if (controls) {
  const scenes = [...document.querySelectorAll('.scene')];
  const [previous, next] = controls.querySelectorAll('button');
  const counter = controls.querySelector('output');
  let current = 0;
  function move(direction) {
    scenes[current].hidden = true;
    current = (current + direction + scenes.length) % scenes.length;
    scenes[current].hidden = false;
    counter.textContent = [current + 1, scenes.length].map(n => String(n).padStart(2, '0')).join(' / ');
    counter.setAttribute('aria-label', counter.textContent + ' ' + scenes[current].alt);
  }
  previous.onclick = () => move(-1);
  next.onclick = () => move(1);
  controls.hidden = false;
}

const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

const viewer = document.querySelector('dialog');
if (viewer) {
  const photos = [...document.querySelectorAll('.gallery a')];
  const filters = document.querySelectorAll('.filters button');
  const image = viewer.querySelector('img');
  const [previous, close, next] = viewer.querySelectorAll('button');
  let selected;
  for (const filter of filters) {
    filter.onclick = () => {
      for (const option of filters) option.setAttribute('aria-pressed', option === filter);
      for (const photo of photos) {
        photo.hidden = filter.textContent !== 'All' && photo.dataset.group !== filter.textContent;
      }
    };
  }
  function show(photo) {
    selected = photo;
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
  }
  function step(delta) {
    const visible = photos.filter(photo => !photo.hidden);
    show(visible[(visible.indexOf(selected) + delta + visible.length) % visible.length]);
  }
  for (const photo of photos) {
    photo.onclick = event => {
      event.preventDefault();
      show(photo);
      viewer.showModal();
    };
  }
  previous.onclick = () => step(-1);
  next.onclick = () => step(1);
  close.onclick = () => viewer.close();
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };
}
