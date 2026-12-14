(() => {
  const slider = document.getElementById('compare');
  function compare() {
    const before = slider.valueAsNumber;
    slider.parentElement.style.setProperty('--split', before + '%');
    slider.setAttribute('aria-valuetext', 'До монтажа ' + before + '%, после монтажа ' + (100 - before) + '%');
  }
  slider.addEventListener('input', compare);
  window.addEventListener('pageshow', compare);
  compare();

  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;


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
