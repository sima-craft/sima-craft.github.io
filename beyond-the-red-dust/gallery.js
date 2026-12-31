const viewer = document.querySelector('.viewer');
const shots = Array.from(document.querySelectorAll('.shots a'));
const image = viewer.querySelector('img');
const caption = viewer.querySelector('span');
let current = 0;

function showShot(index) {
  current = (index + shots.length) % shots.length;
  const shot = shots[current];
  image.src = shot.href;
  image.alt = shot.querySelector('img').alt;
  caption.textContent = image.alt + ' · ' + (current + 1) + ' / ' + shots.length;
}

if (typeof viewer.showModal === 'function') {
  shots.forEach((shot, index) => {
    shot.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showShot(index);
      viewer.showModal();
    });
  });
  viewer.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => showShot(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showShot(current - 1);
    if (event.key === 'ArrowRight') showShot(current + 1);
  });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}
