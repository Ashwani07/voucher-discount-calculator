if ('serviceWorker' in navigator) {
  const swUrl = document.currentScript && document.currentScript.src
    ? new URL('../sw.js', document.currentScript.src).href
    : './sw.js';
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(swUrl).catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}
