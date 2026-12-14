// Ориентировочная стоимость монтажа, без самих светильников.
const rates = { light: 500, line: 2500 };

function calculate(area, profile, lights, lines) {
  const ceiling = area * profile;
  const fixtures = lights * rates.light;
  const tracks = lines * rates.line;
  return { ceiling, fixtures, tracks, total: ceiling + fixtures + tracks };
}

function setupEstimate() {
  const form = document.querySelector('#options');
  const dialog = document.querySelector('dialog');
  const rub = amount => amount.toLocaleString('ru-RU') + ' ₽';
  const ranges = [...form.querySelectorAll('input[type=range]')];

  function update() {
    for (const field of ranges) {
      const percent = (field.value - field.min) / (field.max - field.min) * 100;
      field.style.setProperty('--fill', percent + '%');
      field.previousElementSibling.value = field.value + ' ' + field.dataset.unit;
    }
    const [area, lights, lines] = ranges.map(field => field.valueAsNumber);
    const selected = form.querySelector(':checked');
    const rate = Number(selected.value);
    const name = selected.nextElementSibling.textContent;
    const cost = calculate(area, rate, lights, lines);
    const rows = [
      ['Потолок · ' + area + ' м² × ' + rub(rate), cost.ceiling],
      ['Светильники · ' + lights + ' × ' + rub(rates.light), cost.fixtures],
      ['Линии / треки · ' + lines + ' м × ' + rub(rates.line), cost.tracks]
    ];
    document.querySelector('#items').replaceChildren(...rows.map(([label, amount]) => {
      const row = document.createElement('div');
      const value = document.createElement('span');
      value.className = 'amount';
      value.textContent = rub(amount);
      row.append(label, value);
      return row;
    }));
    const total = 'от ' + rub(cost.total);
    document.querySelector('#total').textContent = total;
    document.querySelector('#summary').textContent = [
      name, ...rows.map(([label, sum]) => label + ' = ' + rub(sum)), 'Итого ' + total
    ].join('\n');
  }

  form.addEventListener('input', update);
  document.querySelector('#review').addEventListener('click', () => {
    update();
    dialog.querySelector('[role=status]').hidden = true;
    dialog.showModal();
  });
  dialog.querySelector('.close').onclick = () => dialog.close();
  window.addEventListener('pageshow', update);
  update();
}

if (typeof document !== 'undefined') setupEstimate();
else module.exports = calculate;
