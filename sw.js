// IBT Dnevnik – aplikacija se otvara ODMAH iz keša; nova verzija se preuzme u pozadini i koristi pri sljedećem otvaranju
const KES = 'ibt-v5';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KES).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest']).catch(() => {}))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== KES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const oznaka = o => o ? (o.headers.get('etag') || o.headers.get('last-modified') || o.headers.get('content-length') || '') : '';
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (/konfig\.json$/.test(u.pathname)) return;   // adresa servera – uvijek sa interneta
  if (u.origin === location.origin) {
    const nav = r.mode === 'navigate', kljuc = nav ? new URL('index.html', self.registration.scope).href : r.url;   // aplikacija je jedna stranica
    const keš = caches.open(KES).then(c => c.match(kljuc));
    const mreza = fetch(kljuc, { cache: 'no-store' }).then(async o => {
      if (!o || o.status !== 200) return null;
      const st = await keš, c = await caches.open(KES);
      await c.put(kljuc, o.clone());
      if (nav && st && oznaka(st) !== oznaka(o)) { await new Promise(z => setTimeout(z, 2500)); (await self.clients.matchAll({ includeUncontrolled: true })).forEach(k => k.postMessage({ ibtNovaVerzija: true })); }   // sačekaj da se stranica učita
      return o;
    }).catch(() => null);
    e.waitUntil(mreza.then(() => {}));
    e.respondWith(keš.then(x => x || mreza.then(o => o || caches.match('index.html'))));   // keš odmah, internet u pozadini
  } else if (/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(u.host)) {   // PDF i QR moduli: keš, pa internet
    e.respondWith(caches.match(r).then(x => x || fetch(r).then(o => { const k = o.clone(); caches.open(KES).then(c => c.put(r, k)); return o; })));
  }
});
