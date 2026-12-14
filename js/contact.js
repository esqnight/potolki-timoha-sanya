document.querySelectorAll('.lead').forEach(form => {
  const phone = form.elements.phone;
  const status = form.querySelector('[role=status]');
  const draft = status.querySelector('textarea');
  const link = status.querySelector('a');
  link.target = '_blank';
  link.rel = 'noopener';
  draft.onclick = () => draft.select();
  form.addEventListener('input', () => {
    phone.setCustomValidity('');
    status.hidden = true;
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const digits = phone.value.replace(/\D/g, '');
    if (!/^[+\d\s()\-]+$/.test(phone.value) || !/^(?:7|8)?[3489]\d{9}$/.test(digits)) {
      phone.setCustomValidity('Укажите телефон с кодом города или оператора, например +7 950 123-45-67');
      phone.reportValidity();
      return;
    }
    const district = form.elements.district?.value.trim();
    draft.value = [
      'Замер. Здравствуйте, Тимоха и Саня! Хочу договориться о бесплатном замере.',
      district && 'Район или город: ' + district,
      form.closest('dialog')?.querySelector('#summary').textContent,
      'Телефон: +7' + digits.slice(-10)
    ].filter(Boolean).join('\n');
    status.hidden = false;
    const hint = status.querySelector('p');
    try {
      await navigator.clipboard.writeText(draft.value);
      hint.textContent = 'Текст скопирован. Вставьте его в чат и отправьте. Если чат не открылся, перейдите по ссылке ниже.';
      link.click();
    } catch {
      hint.textContent = 'Скопируйте выделенный текст вручную и отправьте его в диалог по ссылке ниже.';
      draft.focus();
      draft.select();
    }
  });
});
