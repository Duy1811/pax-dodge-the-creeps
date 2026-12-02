

const CACHE_NAME = "pax-dodge-creeps-v2";

const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./art/playerGrey_walk1.png", "./art/playerGrey_walk2.png", "./art/playerGrey_up1.png", "./art/playerGrey_up2.png", "./art/enemyFlyingAlt_1.png", "./art/enemyFlyingAlt_2.png", "./art/enemyWalking_1.png", "./art/enemyWalking_2.png", "./art/enemySwimming_1.png", "./art/enemySwimming_2.png", "./art/House In a Forest Loop.ogg", "./art/gameover.wav", "./fonts/Xolonium-Regular.ttf"];

self.addEventListener("install", event => {

  event.waitUntil(

    caches.open(CACHE_NAME)

      .then(cache => cache.addAll(CORE_FILES))

      .then(() => self.skipWaiting())

  );

});

self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys =>

      Promise.all(keys.filter(key => key !== CACHE_NAME)

        .map(key => caches.delete(key)))

    ).then(() => self.clients.claim())

  );

});

self.addEventListener("fetch", event => {

  if (event.request.method !== "GET") return;

  event.respondWith(

    caches.match(event.request).then(cached => {

      if (cached) return cached;

      return fetch(event.request).then(response => {

        if (response && response.status === 200 &&

            new URL(event.request.url).origin === self.location.origin) {

          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache =>

            cache.put(event.request, copy)

          );

        }

        return response;

      }).catch(() => {

        if (event.request.mode === "navigate")

          return caches.match("./index.html");

        return new Response("Tai nguyen chua duoc luu tren may.", {

          status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}

        });

      });

    })

  );

});

