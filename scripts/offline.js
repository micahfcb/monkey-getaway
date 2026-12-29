// Vite supplies the complete release inventory at build time.
const scope = self.registration.scope
const prefix = 'getaway:' + scope
const name = prefix + BUILD
const files = new Set(FILES.map(path => new URL(path, scope).href))
const home = new URL('index.html', scope).href
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(name)
  // Keep network concurrency low on a tablet. A partial release never activates.
  const queue = Array.from(files)
  async function fill() {
    while (queue.length) {
      const url = queue.pop()
      const response = await fetch(url, {cache: 'reload'})
      if (!response.ok || response.redirected) throw Error(url)
      await cache.put(url, response)
    }
  }
  await Promise.all([fill(), fill(), fill()])
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(prefix) && key !== name) await caches.delete(key)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || req.headers.has('range')) return
  const address = new URL(req.url)
  address.search = ''
  const page = req.mode === 'navigate' && (address.href === scope || address.href === home)
  if (!page && !files.has(address.href)) return
  event.respondWith((async () => {
    if (page || (address.search !== new URL(req.url).search && new URL(req.url).searchParams.get('v') !== VERSION)) {
      try {
        const online = await fetch(req)
        if (online.ok) return online
      } catch { /* use the installed game */ }
    }
    const hit = await (await caches.open(name)).match(page ? home : address.href)
    return hit || fetch(req)
  })())
})
