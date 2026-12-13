// IBT Dnevnik – rad bez interneta: aplikacija se čuva u kešu, a nova verzija se preuzme čim ima interneta
const KES = 'ibt-v3';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KES).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== KES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {           // sama aplikacija: prvo internet, pa keš
    e.respondWith(fetch(r.mode === 'navigate' ? r.url : r, { cache: 'no-cache' }).then(o => { const k = o.clone(); caches.open(KES).then(c => c.put(r, k)); return o; }).catch(() => caches.match(r).then(x => x || caches.match('index.html'))));
  } else if (/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(u.host)) {   // PDF i OCR moduli: keš, pa internet
    e.respondWith(caches.match(r).then(x => x || fetch(r).then(o => { const k = o.clone(); caches.open(KES).then(c => c.put(r, k)); return o; })));
  }
});
