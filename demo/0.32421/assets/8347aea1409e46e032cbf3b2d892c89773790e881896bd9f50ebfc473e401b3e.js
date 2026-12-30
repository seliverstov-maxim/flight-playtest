self.addEventListener('install', e => e.waitUntil(self.skipWaiting()))
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
    if (!e.request.url.startsWith(self.registration.scope)) return
    e.respondWith(fetch(e.request).then(r => {
        if (!r.ok) return r
        const headers = new Headers(r.headers)
        headers.set('Cross-Origin-Opener-Policy', 'same-origin')
        headers.set('Cross-Origin-Embedder-Policy', 'require-corp')
        return new Response(r.body, {status:r.status, statusText:r.statusText, headers})
    }))
})