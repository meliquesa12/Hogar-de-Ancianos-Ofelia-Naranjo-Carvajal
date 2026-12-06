function normalized(text) {
  return text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

document.querySelectorAll('[data-filter]').forEach((block) => {
  const query = block.querySelector('[data-query]');
  const status = block.querySelector('[data-state-filter]');
  const rows = [...block.querySelectorAll('[data-row]')];
  const empty = block.querySelector('.empty');
  const count = block.querySelector('[data-count]');
  function update() {
    const term = normalized(query.value);
    let visible = 0;
    for (const row of rows) {
      const matchesStatus = !status?.value || row.dataset.state === status.value;
      row.hidden = !matchesStatus || !normalized(row.textContent).includes(term);
      if (!row.hidden) visible += 1;
    }
    if (empty) empty.hidden = visible !== 0;
    count.textContent = visible === 1 ? '1 resultado' : visible + ' resultados';
  }
  block.addEventListener('input', update);
  block.addEventListener('change', update);
});

document.querySelectorAll('.table-scroll').forEach((region, index) => {
  const table = region.querySelector('table');
  if (!table) return;

  const hint = document.createElement('p');
  hint.id = 'ayuda-tabla-' + (index + 1);
  hint.className = 'table-hint';
  hint.textContent = 'Desplace la tabla hacia los lados para ver todas las columnas.';
  region.before(hint);

  const descriptions = region.getAttribute('aria-describedby');
  const describeScroll = () => {
    const scrolls = region.scrollWidth > region.clientWidth + 1;
    hint.hidden = !scrolls;
    const description = [descriptions, scrolls ? hint.id : null].filter(Boolean).join(' ');
    if (description) region.setAttribute('aria-describedby', description);
    else region.removeAttribute('aria-describedby');
  };

  const resize = new ResizeObserver(describeScroll);
  resize.observe(region);
  resize.observe(table);
  describeScroll();
});

document.querySelectorAll('form[data-demo-message]').forEach((form) => {
  if (form.closest('[data-demo-only][hidden]')) return;
  const feedback = form.querySelector('.feedback');
  form.querySelector('[data-demo-submit]').disabled = false;
  const confirmation = form.elements.namedItem('confirmacion');
  if (confirmation) {
    form.addEventListener('input', () => confirmation.setCustomValidity(''));
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (confirmation && confirmation.value !== form.elements.namedItem('contrasena').value) {
      confirmation.setCustomValidity('Las contraseñas deben coincidir.');
      confirmation.reportValidity();
      return;
    }
    const wasHidden = feedback.hidden;
    feedback.hidden = false;
    feedback.textContent = form.dataset.demoMessage;
    if (wasHidden) feedback.focus();
  });
});

document.querySelectorAll('[data-read]').forEach((button) => {
  button.addEventListener('click', () => {
    const notification = button.closest('li');
    const state = notification.querySelector('.state');
    state.textContent = 'Leída en esta vista';
    state.dataset.tone = 'success';
    state.setAttribute('role', 'status');
    state.tabIndex = -1;
    state.focus();
    button.hidden = true;
  });
});

document.querySelectorAll('[data-password-toggle]').forEach((button) => {
  const input = document.getElementById(button.getAttribute('aria-controls'));
  if (!input) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    const isVisible = input.type === 'password';
    input.type = isVisible ? 'text' : 'password';
    button.setAttribute('aria-label', isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña');
  });
});
const accountType = document.querySelector('#campo-tipo[name="tipo"]');
if (accountType) {
  const profile = new URLSearchParams(location.search).get('perfil');
  const match = Array.from(accountType.options).find((option) => normalized(option.value) === profile);
  if (match) accountType.value = match.value;
}

document.querySelectorAll('input[type="file"]').forEach((input) => {
  input.addEventListener('change', () => {
    const files = Array.from(input.files);
    const tooLarge = files.some((file) => file.size > 5 * 1024 * 1024);
    const unsupported = files.some((file) => !/\.(jpe?g|png|pdf)$/i.test(file.name));
    let message = '';
    if (files.length > 5) message = 'Adjunte hasta cinco archivos.';
    else if (tooLarge) message = 'Cada archivo debe pesar como máximo 5 MB.';
    else if (unsupported) message = 'Adjunte archivos JPG, PNG o PDF.';
    input.setCustomValidity(message);
    if (message) input.reportValidity();
  });
});

document.querySelectorAll('form').forEach((form) => {
  const start = form.elements.namedItem('hora-de-inicio');
  const end = form.elements.namedItem('hora-de-fin');
  if (start && end) {
    form.addEventListener('input', () => {
      const reversed = start.value && end.value && end.value <= start.value;
      end.setCustomValidity(reversed ? 'La hora de fin debe ser posterior a la de inicio.' : '');
    });
  }
  const capacity = form.elements.namedItem('capacidad-total-de-personas');
  const maxVisitors = form.elements.namedItem('maximo-de-visitantes-por-visita');
  if (capacity && maxVisitors) {
    form.addEventListener('input', () => {
      const exceedsCapacity = capacity.value && maxVisitors.valueAsNumber > capacity.valueAsNumber;
      maxVisitors.setCustomValidity(exceedsCapacity ? 'El máximo por visita debe ser igual o menor a la capacidad total.' : '');
    });
  }
});

const reportForm = document.querySelector('form[data-report]');
if (reportForm) {
  const months = {
    'Diciembre de 2026': 'diciembre',
    'Noviembre de 2026': 'noviembre'
  };
  reportForm.addEventListener('submit', () => {
    const fields = new FormData(reportForm);
    const report = normalized(fields.get('reporte'));
    const month = months[fields.get('periodo-de-muestra')];
    const extension = fields.get('formato') === 'PDF' ? 'pdf' : 'xlsx';
    const filename = report + '-' + month + '.' + extension;
    const download = document.createElement('a');
    download.href = '../assets/reportes/' + filename;
    download.download = filename;
    document.body.append(download);
    download.click();
    download.remove();
  });
}

const dashboardPeriod = document.querySelector('#periodo-indicadores');
if (dashboardPeriod) {
  const metrics = Array.from(document.querySelectorAll('.metric-list dd'));
  const december = metrics.map((metric) => metric.textContent);
  const november = ['3', '2', '3', '1'];
  dashboardPeriod.addEventListener('change', () => {
    const numbers = dashboardPeriod.value === 'noviembre' ? november : december;
    metrics.forEach((metric, index) => { metric.textContent = numbers[index]; });
  });
}


document.querySelectorAll('form').forEach((form) => {
  const action = form.elements.namedItem('accion');
  const date = form.elements.namedItem('nueva-fecha');
  const time = form.elements.namedItem('nueva-hora');
  if (!action || !date || !time) return;
  const update = () => {
    const reschedule = ['Reprogramar', 'Actualizar horario'].includes(action.value);
    const fields = form.querySelector('[data-reschedule-fields]');
    if (fields) fields.hidden = !reschedule;
    for (const field of [date, time]) {
      field.disabled = !reschedule;
      field.required = reschedule;
    }
  };
  action.addEventListener('change', update);
  update();
});

const visitManagement = document.querySelector('[data-visit-management]');
if (visitManagement) {
  const list = document.querySelector('#listado-visitas');
  const form = visitManagement.querySelector('form');
  const title = visitManagement.querySelector('h2');
  const summary = visitManagement.querySelector('[data-visit-description]');
  const feedback = form.querySelector('.feedback');
  const action = form.elements.namedItem('accion');
  const submit = form.querySelector('[data-demo-submit]');
  const date = form.elements.namedItem('nueva-fecha');
  const time = form.elements.namedItem('nueva-hora');
  const dateFormat = new Intl.DateTimeFormat('es-CR', {
    day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit'
  });
  let trigger;

  function showVisit() {
    const row = trigger.closest('[data-row]');
    summary.textContent = [row.querySelector('[data-visit-name]').textContent,
      row.querySelector('[data-visit-date]').textContent].join(' · ');
  }

  list.querySelectorAll('[data-manage-visit]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => {
      trigger?.setAttribute('aria-expanded', 'false');
      trigger = button;
      trigger.setAttribute('aria-expanded', 'true');
      form.reset();
      action.disabled = false;
      submit.disabled = false;
      action.dispatchEvent(new Event('change'));
      feedback.hidden = true;
      showVisit();
      visitManagement.hidden = false;
      title.focus();
    });
  });

  visitManagement.querySelector('[data-close-visit]').addEventListener('click', () => {
    trigger.setAttribute('aria-expanded', 'false');
    visitManagement.hidden = true;
    if (trigger.hidden || trigger.closest('[data-row]').hidden) list.querySelector('h2').focus();
    else trigger.focus();
  });

  form.addEventListener('submit', () => {
    const row = trigger.closest('[data-row]');
    if (action.value === 'Reprogramar') {
      row.querySelector('[data-visit-date]').textContent = dateFormat.format(new Date(date.value + 'T' + time.value));
      trigger.setAttribute('aria-label', 'Gestionar visita: ' + row.querySelector('[data-visit-date]').textContent);
      showVisit();
    } else {
      const state = row.querySelector('.state');
      row.dataset.state = 'Cancelada';
      state.dataset.tone = 'neutral';
      state.textContent = 'Cancelada';
      trigger.hidden = true;
      action.disabled = true;
      submit.disabled = true;
    }
    list.dispatchEvent(new Event('change'));
  });
}
