const CACHE_VERSION = 'vouchwise-v5';

const APP_SHELL_PATHS = [
  './',
  './index.html',
  './compare.html',
  './brands.html',
  './cardCompareDiscover.html',
  './wallet.html',
  './manifest.webmanifest',
  './assets/style.css',
  './assets/favicon.svg',
  './assets/favicon-32x32.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/vouchwise-horizontal.svg',
  './css/cardCompareDiscover.css',
  './js/affiliateConfig.js',
  './js/calculator.js',
  './js/cardCompareBuildData.js',
  './js/cardCompareCalc.js',
  './js/cardCompareData.js',
  './js/cardCompareDiscoverCalc.js',
  './js/cardCompareDiscoverData.js',
  './js/cardCompareDiscoverDom.js',
  './js/cardCompareDiscoverEvents.js',
  './js/cardCompareDiscoverMain.js',
  './js/cardCompareDiscoverState.js',
  './js/cardCompareDom.js',
  './js/cardCompareEvents.js',
  './js/cardCompareGeneratedData.js',
  './js/cardCompareMain.js',
  './js/cardCompareState.js',
  './js/cardRules.js',
  './js/cardRules.json',
  './js/customCalc.js',
  './js/data.js',
  './js/dom.js',
  './js/events.js',
  './js/flags.js',
  './js/main.js',
  './js/modals.js',
  './js/networkPerks.js',
  './js/pwa.js',
  './js/results.js',
  './js/scrapedDiscounts.json',
  './js/search.js',
  './js/walletCheatSheetCalc.js',
  './js/walletCheatSheetMain.js',
  './js/state.js',
  './js/utils.js',
  './js/wallet.js'
];

self.addEventListener('install', (event) => {
  const urls = APP_SHELL_PATHS.map((p) => new URL(p, self.registration.scope).href);
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(urls))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

function isNetworkFirstRequest(request, url) {
  if (request.mode === 'navigate') return true;
  if (url.pathname.endsWith('.html')) return true;
  if (url.pathname.endsWith('.json')) return true;
  if (url.pathname.endsWith('/js/data.js') ||
      url.pathname.endsWith('/js/cardCompareData.js') ||
      url.pathname.endsWith('/js/cardCompareGeneratedData.js') ||
      url.pathname.endsWith('/js/walletCheatSheetCalc.js')) return true;
  return false;
}

async function networkFirst(request) {
  const cache = await caches.open(CACHE_VERSION);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return cache.match(new URL('./index.html', self.registration.scope).href);
    }
    throw err;
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_VERSION);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (response && response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  return cached || (await networkPromise);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isNetworkFirstRequest(request, url)) {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(staleWhileRevalidate(request));
  }
});
