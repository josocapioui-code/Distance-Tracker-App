const CACHE_NAME = 'distance-monitor-v1';
const CACHE_FILES = [
    './',
    './index.html'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(CACHE_FILES))
    );
});

self.addEventListener('fetch', (e) => {const CACHE_NAME = 'distance-monitor-v1';
const CACHE_FILES = [
    '/',
    '/index.html'
];

self.addEventListener('install', (e) => {
    self.skipWaiting();

    e.waitUntil(
        caches.open(CACHE_NAME)
            .then(async (cache) => {
                for (const file of CACHE_FILES) {
                    try {
                        await cache.add(file);
                    } catch (err) {
                        console.warn('Failed to cache:', file, err);
                    }
                }
            })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request)
            .then(response => {
                return response || fetch(e.request).catch(() => {
                    return caches.match('/index.html');
                });
            })
    );
});

self.addEventListener('activate', (e) => {
    self.clients.claim(); 

    e.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames
                    .filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );
});
    e.respondWith(
        caches.match(e.request)
            .then(response => response || fetch(e.request))
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );
});
