// Busca e filtro por tag, feitos no navegador. O estado fica no endereço (?q=…&tag=…).
const box = document.querySelector('.filters');
const input = box.querySelector('input');
const buttons = [...box.querySelectorAll('button[data-tag]')];
const items = [...document.querySelectorAll('.posts > li')];
const empty = document.querySelector('.empty');
const status = box.querySelector('[role="status"]');

// Ignora maiúsculas e acentos.
const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const params = new URLSearchParams(location.search);
let tag = buttons.some((b) => b.dataset.tag === params.get('tag')) ? params.get('tag') : '';
input.value = params.get('q') ?? '';

function apply() {
  const words = normalize(input.value).split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const item of items) {
    const text = normalize(item.dataset.text);
    const show = (!tag || JSON.parse(item.dataset.tags).includes(tag)) && words.every((w) => text.includes(w));
    item.hidden = !show;
    if (show) visible += 1;
  }
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.tag === tag));
  empty.hidden = visible > 0;
  status.textContent = `${visible} ${visible === 1 ? 'post' : 'posts'}`;

  const url = new URL(location.href);
  for (const [key, value] of [['q', input.value.trim()], ['tag', tag]]) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, '', url);
}

input.addEventListener('input', apply);
box.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-tag]');
  if (!button) return;
  tag = button.dataset.tag;
  apply();
});
// Tags dos posts na própria home filtram sem recarregar a página.
document.querySelector('.posts').addEventListener('click', (event) => {
  const link = event.target.closest('a.tag');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  tag = new URL(link.href).searchParams.get('tag');
  apply();
  box.scrollIntoView({ block: 'nearest' });
});
box.hidden = false;
apply();
