// 다이아몬드 걸즈 리그 PWA Service Worker
// 이 파일은 템플릿이다. 배포할 때 tools/stamp_site.py가 아래 세 값을 채운다.
//
// 지키는 규칙:
// - 앱 셸(index.html·js·wasm·글꼴·아이콘)은 설치할 때 한 번에 받아 해시를 확인하고 버전별 캐시에 넣는다.
//   하나라도 다르면 설치하지 않으므로 캐시 안에서 배포 버전이 섞이지 않는다.
// - 화면을 열 때는 네트워크가 먼저다. 새 배포는 새로고침 한 번으로 반영되고, 끊겼으면 마지막으로 받아 둔 버전이 통째로 열린다.
// - 그림은 폴더별 캐시에서 먼저 찾는다. 폴더 내용이 바뀐 배포에서는 그 폴더만 새로 받는다.

const BUILD = "a00f71bc5001";
/** 앱 셸: [주소, SHA-256] */
const SHELL = [["./index.html", "c7d9ed665eec231a3c54861e5e7983dfdd16610fd21525f9d1f71214b698c48a"], ["./pkg/diamond_girls_league.js?v=a00f71bc5001", "b85d6b76eead3d8d9bddcfeb6b7e29c94f40b8f5126ec11c8e8a2dcbfa66ded9"], ["./pkg/diamond_girls_league_bg.wasm?v=a00f71bc5001", "114f2e8672093d750c36fb49e99b4d6c1f3e544fc592b75b45e406b567196218"], ["./fonts/NotoSansKR-Medium-subset.ttf?v=a00f71bc5001", "093c01d2b36e6e070551aebffcc4bb5c196757b2de41f3748ceb8687abe9db04"], ["./manifest.webmanifest", "280ebc1ae260c30701c20e52bf587dea7f7f698db0d3660df43d8106a642e41b"], ["./icons/icon-192.png", "e4054075bc8ee29295322796a9304fb946f5bd49ad4883e13d66afbdd69ead1f"], ["./icons/icon-512.png", "4b06cda22ce98a3f0eaaaa072c6927083ff9e25ae96a02e772aa1024a58e309c"], ["./icons/apple-touch-icon.png", "b6d034acab4db6ab0ac3eafc1983c923bc58e7bb3eb46671d873fdbcdc6d53f9"]];
/** 그림 폴더: { 폴더: 내용 해시 } */
const ASSETS = {"cards": "c3032ede61c7adcf", "cards_theme": "c72a68854af39d96", "portraits": "1a9b81c521c1f2a1", "cheer": "c95bac0792268200", "staff": "373ba21bc40787be", "facilities": "e32ccb164ca899f5", "themes": "53f2d015240bedfe", "crowd": "35efaf53849595cd"};

const SHELL_PREFIX = "dgl-shell-";
const ASSET_PREFIX = "dgl-assets-";
const SHELL_CACHE = SHELL_PREFIX + BUILD;
/** 네트워크가 느릴 때 받아 둔 화면을 대신 여는 시간 */
const NAVIGATE_TIMEOUT_MS = 4000;

const absolute = (path) => new URL(path, self.registration.scope).href;
const assetCacheName = (folder) => `${ASSET_PREFIX}${folder}-${ASSETS[folder]}`;

function relativePath(url) {
  const scope = new URL(self.registration.scope).pathname;
  return url.pathname.startsWith(scope) ? url.pathname.slice(scope.length) : null;
}

function assetFolder(relPath) {
  const cut = relPath.indexOf("/");
  const folder = cut > 0 ? relPath.slice(0, cut) : "";
  return Object.hasOwn(ASSETS, folder) ? folder : null;
}

async function sha256(buffer) {
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function installShell() {
  const files = await Promise.all(
    SHELL.map(async ([path, hash]) => {
      const response = await fetch(absolute(path), { cache: "no-cache" });
      if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
      if ((await sha256(await response.clone().arrayBuffer())) !== hash) throw new Error(`${path}: 다른 버전의 파일`);
      return [path, response];
    })
  );
  const cache = await caches.open(SHELL_CACHE);
  await Promise.all(files.map(([path, response]) => cache.put(absolute(path), response)));
}

async function removeOldCaches() {
  const keys = await caches.keys();
  // 아직 열려 있는 이전 화면이 이어서 쓰도록 바로 앞 버전의 셸 하나는 남긴다
  const previous = keys.filter((k) => k.startsWith(SHELL_PREFIX) && k !== SHELL_CACHE && k !== "dgl-shell-v1").pop();
  const keep = new Set([SHELL_CACHE, previous, ...Object.keys(ASSETS).map(assetCacheName)]);
  await Promise.all(keys.filter((k) => k.startsWith("dgl-") && !keep.has(k)).map((k) => caches.delete(k)));
}

/** 셸 캐시에서 찾는다. 이 버전을 먼저 보고, 없으면 남겨 둔 앞 버전을 본다. */
async function matchShell(url) {
  const current = await (await caches.open(SHELL_CACHE)).match(url);
  if (current) return current;
  for (const key of await caches.keys()) {
    if (!key.startsWith(SHELL_PREFIX) || key === SHELL_CACHE) continue;
    const hit = await (await caches.open(key)).match(url);
    if (hit) return hit;
  }
  return undefined;
}

async function openPage(request) {
  const saved = await (await caches.open(SHELL_CACHE)).match(absolute("./index.html"));
  const network = fetch(request, { cache: "no-cache" });
  if (!saved) return network;
  const timeout = new Promise((resolve) => setTimeout(resolve, NAVIGATE_TIMEOUT_MS));
  const response = await Promise.race([network.catch(() => undefined), timeout]);
  return response && response.ok ? response : saved;
}

async function serveShell(request, versioned) {
  if (versioned) return (await matchShell(request.url)) || fetch(request);
  try {
    return await fetch(request);
  } catch (err) {
    const saved = await matchShell(request.url);
    if (saved) return saved;
    throw err;
  }
}

async function serveAsset(request, folder) {
  const cache = await caches.open(assetCacheName(folder));
  const saved = await cache.match(request.url);
  if (saved) return saved;
  const response = await fetch(request, { cache: "no-cache" });
  if (response.ok && response.type === "basic") {
    cache.put(request.url, response.clone()).catch(() => {});
  }
  return response;
}

/** 서비스 워커가 자리 잡기 전에 화면이 이미 받은 그림을 캐시에 넣는다 */
async function keepLoaded(urls) {
  for (const href of urls) {
    const url = new URL(href);
    const relPath = url.origin === self.location.origin ? relativePath(url) : null;
    const folder = relPath && assetFolder(relPath);
    if (!folder) continue;
    const cache = await caches.open(assetCacheName(folder));
    if (!(await cache.match(url.href))) await cache.add(new Request(url.href, { cache: "no-cache" })).catch(() => {});
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(installShell().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(removeOldCaches().then(() => self.clients.claim()));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "keep-loaded" && Array.isArray(event.data.urls)) {
    event.waitUntil(keepLoaded(event.data.urls));
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const relPath = relativePath(url);
  // sw.js 자체는 브라우저의 기본 갱신 방식에 맡긴다.
  if (relPath === null || relPath === "sw.js") return;

  if (request.mode === "navigate") {
    if (relPath === "" || relPath === "index.html") event.respondWith(openPage(request));
    return;
  }
  const folder = assetFolder(relPath);
  if (folder) {
    event.respondWith(serveAsset(request, folder));
  } else if (SHELL.some(([path]) => new URL(absolute(path)).pathname === url.pathname)) {
    event.respondWith(serveShell(request, url.searchParams.has("v")));
  }
});
