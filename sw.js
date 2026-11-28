// =========================================
// TAMAVA Service Worker
// オフライン利用・キャッシュ管理
// =========================================

const CACHE_NAME = "tamava-cache-v1";

const APP_FILES = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./opencv.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png"
];

// =========================================
// アプリのファイルを端末に保存
// =========================================

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
            .then(cache => {

                console.log("TAMAVA: キャッシュを作成");

                return cache.addAll(
                    APP_FILES.map(
                        path => new Request(path, {
                            cache: "reload"
                        })
                    )
                );

            })
            .then(() => self.skipWaiting())

    );

});

// =========================================
// 古いキャッシュを削除
// =========================================

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()
            .then(keys => {

                return Promise.all(

                    keys
                        .filter(key =>
                            key.startsWith("tamava-cache-") &&
                            key !== CACHE_NAME
                        )
                        .map(key => caches.delete(key))

                );

            })
            .then(() => self.clients.claim())

    );

});

// =========================================
// オフライン時のファイル読み込み
// =========================================

self.addEventListener("fetch", event => {

    const request = event.request;

    if (request.method !== "GET") {
        return;
    }

    if (new URL(request.url).origin !== self.location.origin) {
        return;
    }

    if (request.mode === "navigate") {

        event.respondWith(

            caches.open(CACHE_NAME)
                .then(async cache => {

                    try {

                        const response = await fetch(request);

                        if (response.ok) {
                            await cache.put(
                                request,
                                response.clone()
                            );
                        }

                        return response;

                    } catch (error) {

                        return await cache.match(request)
                            || await cache.match("./index.html")
                            || Response.error();

                    }

                })

        );

        return;

    }

    event.respondWith(

        caches.open(CACHE_NAME)
            .then(async cache => {

                const cached = await cache.match(request);

                if (cached) {
                    return cached;
                }

                return fetch(request);

            })

    );

});