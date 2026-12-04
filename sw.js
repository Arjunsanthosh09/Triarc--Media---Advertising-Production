const CACHE = 'triarc-shell-v1';
const SHELL = ['./index.html','./css/style.css','./css/pwa.css','./js/bg.js','./js/films.js','./js/bts.js','./js/main.js','./js/films-fx.js','./js/pwa.js','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('triarc-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r = e.request, u = new URL(r.url);
 if (r.method !== 'GET' || u.origin !== self.location.origin || r.headers.has('range') || ['video','audio'].includes(r.destination) || /\.(mp4|webm|mov|m4v|mp3|m3u8|ts)$/i.test(u.pathname)) return;
 if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./index.html'))); return; }
 if (!['script','style','image','font','manifest'].includes(r.destination)) return;
 e.respondWith(fetch(r).then(async response => { if (response.ok && response.status === 200) { try { const c = await caches.open(CACHE); await c.put(r,response.clone()); } catch (_) {} } return response; }).catch(async () => (await caches.match(r)) || Response.error()));
});
