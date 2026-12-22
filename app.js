'use strict';

// Work in integer cents so the displayed items add up exactly.
function cents(value) {
  const match = /^(\d{1,4})(?:\.(\d{1,2}))?$/.exec(String(value));
  if (!match)
    throw new Error('Enter each price from €0 to €9,999.99 with up to two decimal places.');
  return Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
}

function budget(visitors, entry, includeHouses, extra) {
  if (!/^[1-9]\d?$/.test(String(visitors))) {
    throw new Error('Enter a whole number of visitors from 1 to 99.');
  }
  if (entry === '') throw new Error('Enter the price per visitor to see your total.');
  if (includeHouses && extra === '') {
    throw new Error(
      'Enter the extra admission price, or zero if your ticket covers the Terrace Houses.',
    );
  }
  const base = cents(entry);
  const supplement = includeHouses ? cents(extra) : 0;
  const unit = base + supplement;
  return { base, supplement, unit, total: unit * Number(visitors) };
}

function mount() {
  const el = (id) => document.getElementById(id);
  const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
  const format = (amount) => euro.format(amount / 100);

  function count() {
    const checks = [...el('packing').querySelectorAll('input')].filter((box) => !box.disabled);
    const done = checks.filter((box) => box.checked).length;
    el('progress').max = checks.length;
    el('progress').value = done;
    el('ready').textContent = done + ' of ' + checks.length + ' tasks complete';
  }

  function render() {
    const include = el('houses').checked;
    el('extra-row').hidden = !include;
    el('extra').disabled = !include;
    el('extra').required = include;
    el('terrace-task').hidden = !include;
    const task = el('terrace-task').querySelector('input');
    task.disabled = !include;
    if (!include) task.checked = false;
    count();

    const visitors = el('visitors').value;
    try {
      const estimate = budget(visitors, el('entry').value, include, el('extra').value);
      const explanation = include
        ? format(estimate.base) + ' entry + ' + format(estimate.supplement) + ' extra. '
        : '';
      el('cost').textContent = format(estimate.total);
      el('breakdown').textContent =
        explanation + format(estimate.unit) + ' per person × ' + visitors;
    } catch (error) {
      el('cost').textContent = '—';
      el('breakdown').textContent = error.message;
    }
  }
  for (const id of ['visitors', 'entry', 'houses', 'extra'])
    el(id).addEventListener('input', render);
  el('packing').addEventListener('change', count);
  el('clear-fees').addEventListener('click', () => {
    el('visitors').value = '2';
    el('entry').value = '';
    el('extra').value = '';
    el('houses').checked = false;
    render();
  });
  el('reset-checks').addEventListener('click', () => {
    for (const box of el('packing').querySelectorAll('input')) box.checked = false;
    count();
  });
  render();
}

if (typeof module !== 'undefined') module.exports = { budget };
if (typeof document !== 'undefined') mount();

if (typeof document !== 'undefined') {
  document.getElementById('print-plan').addEventListener('click', () => window.print());
}
