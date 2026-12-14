(() => {
  const hero = document.querySelector('.hero');
  const photos = [...hero.querySelectorAll('.scene img')];
  const counter = hero.querySelector('.counter');
  let index = 0;
  function show(step) {
    index = (index + photos.length + step) % photos.length;
    photos.forEach((photo, i) => {
      photo.classList.toggle('active', i === index);
      photo.setAttribute('aria-hidden', i !== index);
    });
    counter.querySelector('span').textContent = String(index + 1).padStart(2, '0');
    counter.style.setProperty('--progress', (index + 1) / photos.length * 100 + '%');
    counter.setAttribute('aria-label', photos[index].alt);
  }
  hero.querySelector('.prev').onclick = () => show(-1);
  hero.querySelector('.next').onclick = () => show(1);
  show(0);

  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const canvas = hero.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = 700;
  canvas.height = 420;
  function glow(x, y) {
    ctx.clearRect(0, 0, 700, 420);
    const light = ctx.createRadialGradient(x, y, 0, x, y, 158);
    light.addColorStop(0, 'rgba(255,185,77,.14)');
    light.addColorStop(1, 'rgba(255,175,65,0)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 700, 420);
  }
  hero.addEventListener('pointermove', e => {
    const box = hero.getBoundingClientRect();
    glow(450 + e.clientX / box.width * 170, 80 + (e.clientY - box.top) / box.height * 75);
  });
  hero.onpointerleave = () => glow(540, 110);
  glow(540, 110);

  document.querySelectorAll('.tile').forEach(tile => {
    tile.onpointermove = event => {
      const rect = tile.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      tile.style.transform = 'perspective(1000px) rotateX(' + (-5*y) + 'deg) rotateY(' + (5*x) + 'deg)';
    };
    tile.onpointerleave = () => tile.style.transform = '';
  });
})();
