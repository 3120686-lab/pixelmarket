const select = document.querySelector('#product');
const form = document.querySelector('form');
const input = document.querySelector('#review');
const submit = form.querySelector('button');
const status = document.querySelector('#status');
const list = document.querySelector('#reviews');

async function api(path, options) {
  const response = await fetch('/api/products' + path, options);
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error?.message || 'Request failed.');
  return payload.data;
}

async function loadReviews(id) {
  const reviews = await api('/' + encodeURIComponent(id) + '/reviews');
  if (select.value !== id) return;
  list.replaceChildren(...reviews.map(({ text }) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}

select.addEventListener('change', async () => {
  list.replaceChildren();
  status.textContent = '';
  try { await loadReviews(select.value); }
  catch { status.textContent = 'Could not load reviews.'; }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = select.value;
  const text = input.value;
  select.disabled = submit.disabled = true;
  try {
    await api('/' + encodeURIComponent(id) + '/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    input.value = '';
    status.textContent = 'Review published.';
    try { await loadReviews(id); }
    catch { status.textContent = 'Review published. Refresh to see it.'; }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    select.disabled = submit.disabled = false;
  }
});

(async () => {
  try {
    const products = await api('');
    select.append(...products.map(({ name, _id }) => new Option(name, _id)));
    if (!products.length) {
      status.textContent = 'Create a product via the API to publish a review.';
      return;
    }
    select.disabled = submit.disabled = false;
    await loadReviews(select.value);
  } catch {
    status.textContent = 'Could not load product data.';
  }
})();
