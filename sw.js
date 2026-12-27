// 다이아몬드 걸즈 리그 PWA Service Worker
// 캐시 안전 불변식:
// - 앱 셸(index.html, pkg/*.js, pkg/*.wasm, manifest.webmanifest): Network-First (오프라인 시 캐시 폴백)
// - 폰트(fonts/*.ttf) 및 정적 에셋(cards/, cards_theme/, portraits/, cheer/, staff/, facilities/, themes/, crowd/, icons/): Cache-First (백그라운드 캐시 저장)

const APP_SHELL_CACHE = "dgl-shell-v1";
const ASSET_CACHE = "dgl-assets-v1";
const VALID_CACHES = new Set([APP_SHELL_CACHE, ASSET_CACHE]);

const ASSET_PREFIXES = [
  "cards/",
  "cards_theme/",
  "portraits/",
  "cheer/",
  "staff/",
  "facilities/",
  "themes/",
  "crowd/",
  "icons/",
];

function relativePath(requestUrl) {
  const scopePath = new URL(self.registration.scope).pathname;
  const pathname = requestUrl.pathname;
  if (pathname.startsWith(scopePath)) {
    return pathname.slice(scopePath.length);
  }
  return pathname.replace(/^\/+/, "");
}

function isNetworkFirst(request, relPath) {
  if (request.mode === "navigate") return true;
  if (relPath === "" || relPath === "index.html" || relPath === "manifest.webmanifest") {
    return true;
  }
  if (relPath.startsWith("pkg/") && (relPath.endsWith(".js") || relPath.endsWith(".wasm"))) {
    return true;
  }
  return false;
}

function isCacheFirstAsset(relPath) {
  if (relPath.startsWith("fonts/") && relPath.endsWith(".ttf")) {
    return true;
  }
  return ASSET_PREFIXES.some((prefix) => relPath.startsWith(prefix));
}

async function handleNetworkFirst(request) {
  const cache = await caches.open(APP_SHELL_CACHE);
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  } catch (err) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") {
      const indexFallback =
        (await cache.match(new URL("./index.html", self.registration.scope).href)) ||
        (await cache.match(new URL("./", self.registration.scope).href));
      if (indexFallback) return indexFallback;
    }
    throw err;
  }
}

async function handleCacheFirst(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = await cache.match(request);
  if (cached) {
    return cached;
  }
  const response = await fetch(request);
  if (response && response.ok && response.type === "basic") {
    cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !VALID_CACHES.has(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const relPath = relativePath(url);
  // sw.js 자체는 브라우저의 기본 SW 갱신 메커니즘에 맡긴다.
  if (relPath === "sw.js") return;

  if (isNetworkFirst(request, relPath)) {
    event.respondWith(handleNetworkFirst(request));
  } else if (isCacheFirstAsset(relPath)) {
    event.respondWith(handleCacheFirst(request));
  }
});
