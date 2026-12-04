// Service worker: เปิดหน้าเว็บได้แม้สัญญาณหลุด (network-first เพื่อให้ได้เวอร์ชันใหม่เสมอเมื่อมีเน็ต)
// ไม่ยุ่งกับคำขอไป Google Apps Script (คนละ origin) จึงไม่เก็บข้อมูลผู้ป่วยในแคช
const V = 'pi-v3';
const ASSETS = ['./', 'index.html', 'assessment.html', 'prevalence.html', 'manifest.webmanifest', 'config.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon.svg', 'icons/logo.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
