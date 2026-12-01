// Carrega o giscus no fim do post e mantém o tema igual ao do blog.
const ORIGIN = 'https://giscus.app';
const section = document.querySelector('.comments');

// Temas próprios, em public/: os do giscus com o azul do blog.
const theme = () => {
  const mode = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  return new URL(`/giscus-${mode}.css`, location.origin).href;
};

const syncTheme = () => {
  const frame = section.querySelector('iframe.giscus-frame');
  frame?.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, ORIGIN);
};

if (section) {
  const script = document.createElement('script');
  script.src = `${ORIGIN}/client.js`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  Object.assign(script.dataset, section.dataset, {
    mapping: 'pathname',
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'bottom',
    theme: theme(),
    lang: 'en',
    loading: 'lazy',
  });
  section.append(script);

  new MutationObserver(syncTheme).observe(document.documentElement, {
    attributeFilter: ['data-theme'],
  });
  // O tema pode ter mudado enquanto o giscus ainda carregava.
  let synced = false;
  addEventListener('message', (event) => {
    if (event.origin !== ORIGIN || synced) return;
    synced = true;
    syncTheme();
  });
}
