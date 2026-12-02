/* 对话 - 离线缓存与系统通知 Service Worker */
const SHELL_CACHE = 'duihua-shell-v115';
const RUNTIME_CACHE = 'duihua-runtime-v1';
const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];
const DEFAULT_CONFIG = { notify: false, keepAlive: false, proactiveMin: 0, lastProactiveAt: 0 };

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key !== SHELL_CACHE && key !== RUNTIME_CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html').then(cached => cached || new Response('离线不可用', { status: 503 })))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(SHELL_CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    }))
  );
});

async function readConfig() {
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    const response = await cache.match('config');
    return response ? Object.assign({}, DEFAULT_CONFIG, await response.json()) : Object.assign({}, DEFAULT_CONFIG);
  } catch (error) {
    return Object.assign({}, DEFAULT_CONFIG);
  }
}

async function writeConfig(config) {
  try {
    const cache = await caches.open(RUNTIME_CACHE);
    await cache.put('config', new Response(JSON.stringify(config), {
      headers: { 'Content-Type': 'application/json' }
    }));
  } catch (error) {
    /* ignore */
  }
}

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'config') {
    writeConfig({
      notify: !!data.notify,
      keepAlive: !!data.keepAlive,
      proactiveMin: Number(data.proactiveMin) || 0,
      lastProactiveAt: Number(data.lastProactiveAt) || 0
    });
  } else if (data.type === 'proactive-done') {
    readConfig().then(config => {
      config.lastProactiveAt = Date.now();
      return writeConfig(config);
    });
  }
});

self.addEventListener('periodicsync', event => {
  if (event.tag !== 'proactive-tick') return;
  event.waitUntil((async () => {
    const config = await readConfig();
    if (!config.keepAlive || !config.notify || config.proactiveMin <= 0) return;
    if (Date.now() - (config.lastProactiveAt || 0) < config.proactiveMin * 60000) return;

    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (clients.length) {
      clients.forEach(client => client.postMessage({ type: 'proactive-tick' }));
      return;
    }

    config.lastProactiveAt = Date.now();
    await writeConfig(config);
    await self.registration.showNotification('F·Y', {
      body: '有新消息，打开查看',
      icon: './icon-192.png',
      tag: 'duihua-proactive',
      data: { url: './index.html' }
    });
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(url);
    })
  );
});
