/*
  指差し会話シート　オフライン対応（サービスワーカー）

  ★ 新しい版を公開するときは、必ず下の VERSION を変えてください。
     （例：'2026-12-03-1' → '2026-12-10-1'。同じ日に2回なら末尾を -2 に）
     VERSION を変えると、タブレットに「新しい版があります。更新してください」と表示されます。
     変えないと、タブレットは古い版を使いつづけます。
*/
const VERSION = '2026-12-05-33';

const CACHE = 'yubisashi-' + VERSION;
const FILES = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './data/phrases.js',
  './manifest.webmanifest',
  './icon.svg'
];

// 新しい版のファイルを、まとめて端末に保存する
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  );
  // ここではすぐに切り替えない（看護師さんが「更新する」を押したときに切り替える）
});

// 切り替わったら、古い版の保存データを消す
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('yubisashi-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 保存したファイルを使う（ネットにつながっていなくても動く）
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(req, { ignoreSearch: true }).then(hit =>
        hit || fetch(req).catch(() => (req.mode === 'navigate' ? cache.match('./index.html') : Response.error()))
      )
    )
  );
});

self.addEventListener('message', event => {
  const d = event.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'GET_VERSION' && event.ports && event.ports[0]) event.ports[0].postMessage(VERSION);
});
