/* Local worksheet only: no storage, requests or analytics. */
(() => {
  const plan = document.getElementById('wohnungscheck');
  if (!plan) return;
  const fields = Array.from(plan.querySelectorAll('textarea'));
  const sync = () => fields.forEach(field => {
    field.nextElementSibling.textContent = field.value;
  });
  fields.forEach(field => field.addEventListener('input', sync));
  window.addEventListener('beforeprint', sync);
  const printButton = document.getElementById('plan-drucken');
  printButton.hidden = false;
  printButton.addEventListener('click', () => { sync(); window.print(); });
})();
