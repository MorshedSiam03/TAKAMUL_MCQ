const CACHE_NAME = 'takamol-mcq-v3'
// Trades people have opened, saved by src/lib/tradeExam.js. Kept when a new version clears old caches.
const TRADE_CACHE = 'takamol-trades-v1'
const APP_SHELL = ['/', '/index.html', '/manifest.webmanifest', '/icon.svg']
const IS_LOCAL_DEV = ['localhost', '127.0.0.1', '[::1]'].includes(self.location.hostname)

// On a local dev server, never cache: clear everything and remove this worker.
if (IS_LOCAL_DEV) {
  self.addEventListener('install', () => self.skipWaiting())
  self.addEventListener('activate', (event) => {
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
        .then(() => self.registration.unregister())
        .then(() => self.clients.matchAll({ type: 'window' }))
        .then((clients) => clients.forEach((client) => client.navigate(client.url))),
    )
  })
}

if (!IS_LOCAL_DEV) self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL)
      // The page loaded its script and styles before this worker existed; save them so one visit is enough for offline use.
      const page = await cache.match('/index.html')
      const assets = (await page.text()).match(/\/assets\/[^"']+/g) || []
      await cache.addAll([...new Set(assets)])
    }),
  )
  self.skipWaiting()
})

if (!IS_LOCAL_DEV) self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME && key !== TRADE_CACHE).map((key) => caches.delete(key))),
    ),
  )
  self.clients.claim()
})

if (!IS_LOCAL_DEV) self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  // The update check must always see the live version.
  if (url.pathname === '/version.json') return

  const isAppNavigation = request.mode === 'navigate'

  if (isAppNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy))
          return response
        })
        .catch(async () => (await caches.match(request)) || (await caches.match('/index.html'))),
    )
    return
  }

  if (url.origin !== self.location.origin && request.destination !== 'image') return

  const fetchAndCache = () =>
    fetch(request).then((response) => {
      // The host answers missing files with index.html; never store that in place of the real file.
      const isHtml = (response.headers.get('content-type') || '').includes('text/html')
      const isTradeFile = url.pathname.startsWith('/trades/')
      if (isTradeFile) return response
      if ((response.ok && !isHtml) || response.type === 'opaque') {
        const copy = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
      }
      return response
    })

  // Files in /assets/ have a content hash in their name, so a saved copy is never out of date.
  if (url.origin === self.location.origin && url.pathname.startsWith('/assets/')) {
    event.respondWith(caches.match(request).then((cached) => cached || fetchAndCache()))
    return
  }

  // Everything else keeps its name when it changes: use the network, and the saved copy only when offline.
  event.respondWith(
    fetchAndCache().catch(async () => (await caches.match(request)) || Response.error()),
  )
})
