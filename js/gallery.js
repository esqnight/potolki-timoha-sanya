(() => {
  const hero = document.querySelector('.hero');
  const controls = [...hero.querySelectorAll('button[data-scene]')];
  const modes = {
    day: ['01', 'Световые линии', 'от 2 500 ₽/п.м.'],
    evening: ['02', 'Парящий потолок', 'от 1 350 ₽/м²'],
    off: ['03', 'Матовое полотно', 'от 550 ₽/м²']
  };

  function selectScene(mode) {
    const [number, label, price] = modes[mode];
    hero.dataset.mode = mode;
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.dataset.scene === mode));
    }
    hero.querySelector('.mode-number').textContent = number + ' / 03';
    hero.querySelector('figcaption strong').textContent = label;
    hero.querySelector('.mode-price').textContent = price;
  }

  for (const button of controls) {
    button.addEventListener('click', () => selectScene(button.dataset.scene));
  }

  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const canvas = hero.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = canvas.height = 600;
  function glow(x, y) {
    ctx.clearRect(0, 0, 600, 600);
    const light = ctx.createRadialGradient(x, y, 0, x, y, 205);
    light.addColorStop(0, 'rgba(255,235,199,.18)');
    light.addColorStop(1, 'rgba(255,235,199,0)');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 600, 600);
  }
  const frame = hero.querySelector('.frame');
  frame.addEventListener('pointermove', event => {
    const box = frame.getBoundingClientRect();
    glow((event.clientX - box.left) / box.width * 600, (event.clientY - box.top) / box.height * 600);
  });
  frame.onpointerleave = () => glow(450, 160);
  glow(450, 160);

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
