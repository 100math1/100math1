/* 백수학 앱 서비스워커 v2 (12-24 비서): 화면 파일(html·js·json)은 늘 서버에서 새로 받음 — 폰이 옛 파일을 들고 있어 고친 게 안 보이던 것 근본 해결 */
/* 백수학 앱 서비스워커 v1 (12-22 본부) — 알림 받기만. 화면 저장(캐시) 안 함 → 학생폰 새 판이 바로 보임 */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: '백수학', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '백수학', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || undefined, data: { url: d.url || './?app=1' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './?app=1';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.navigate && c.navigate(url); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  let u; try { u = new URL(r.url); } catch (_) { return; }
  if (u.origin !== self.location.origin) return;
  if (!(r.mode === 'navigate' || /\.(html|js|json)$/.test(u.pathname) || u.pathname.endsWith('/'))) return;
  e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => fetch(r)));
});
